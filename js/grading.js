/**
 * grading.js
 * Chấm điểm tự động chuẩn cấu trúc 4 phần (thang 10 điểm):
 *  - Phần I (12 câu TNKQ): 0.25đ / câu -> 3.0đ
 *  - Phần II (2 câu Đúng/Sai x 4 ý): 1 ý = 0.1đ, 2 ý = 0.25đ, 3 ý = 0.5đ, 4 ý = 1.0đ -> 2.0đ
 *  - Phần III (4 câu TLN): 0.5đ / câu -> 2.0đ
 *  - Phần IV (Tự luận điền đáp số): cộng điểm các ý chính -> 3.0đ; các ý [Luyện thêm] chấm riêng (0đ)
 */
window.GradingService = (function () {
  const TF_SCORE_TABLE = [0, 0.1, 0.25, 0.5, 1.0];

  function parseNumericValue(raw) {
    if (raw === null || raw === undefined) return NaN;
    let s = String(raw).trim();
    if (!s) return NaN;

    // Chuẩn hóa dấu trừ Unicode và dấu phẩy thập phân tiếng Việt
    s = s.replace(/[−–—]/g, "-").replace(/\s+/g, "");

    // Hỗ trợ nhập phân số dạng a/b (ví dụ 4/3 hoặc 200/3)
    const fracMatch = s.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/);
    if (fracMatch) {
      const num = parseFloat(fracMatch[1].replace(",", "."));
      const den = parseFloat(fracMatch[2].replace(",", "."));
      if (den !== 0) return num / den;
    }

    // Trích phần số đầu tiên (bỏ qua đơn vị nếu học sinh lỡ gõ kèm như "25 m/s")
    const numMatch = s.match(/^-?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?/i);
    if (!numMatch) return NaN;
    return parseFloat(numMatch[0].replace(",", "."));
  }

  function normalizeText(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/[−–—]/g, "-")
      .replace(/\s+/g, " ");
  }

  function checkShortAnswer(userRaw, item) {
    const str = String(userRaw || "").trim();
    if (!str) return false;

    // Nếu câu hỏi chấp nhận danh sách đáp án văn bản/số (accepted)
    if (Array.isArray(item.accepted) && item.accepted.length > 0) {
      const normUser = normalizeText(str);
      for (let i = 0; i < item.accepted.length; i++) {
        if (normalizeText(item.accepted[i]) === normUser) return true;
      }
    }

    // Nếu đáp án là số
    if (typeof item.answer === "number") {
      const userNum = parseNumericValue(str);
      if (isNaN(userNum)) return false;
      const tol = typeof item.tolerance === "number"
        ? item.tolerance
        : Math.max(0.02, Math.abs(item.answer) * 0.015);
      return Math.abs(userNum - item.answer) <= tol + 1e-9;
    }

    // So khớp chuỗi chuẩn hóa
    return normalizeText(str) === normalizeText(item.answer);
  }

  function gradeExam(exam, userAnswers) {
    const p1Details = [];
    let p1Score = 0;
    const p1PointsEach = exam.part1.length > 0 ? 3.0 / exam.part1.length : 0;

    exam.part1.forEach(function (q) {
      const chosen = userAnswers.part1[q.id] || null;
      const isCorrect = chosen === q.answer;
      const earned = isCorrect ? p1PointsEach : 0;
      p1Score += earned;
      p1Details.push({
        id: q.id,
        label: q.label,
        chosen: chosen,
        correct: q.answer,
        isCorrect: isCorrect,
        earned: earned,
        max: p1PointsEach
      });
    });

    const p2Details = [];
    let p2Score = 0;
    exam.part2.forEach(function (q) {
      const userMap = userAnswers.part2[q.id] || {};
      let correctCount = 0;
      const stmtResults = q.statements.map(function (st) {
        const chosen = typeof userMap[st.key] === "boolean" ? userMap[st.key] : null;
        const ok = chosen === st.answer;
        if (ok) correctCount++;
        return {
          key: st.key,
          chosen: chosen,
          correct: st.answer,
          isCorrect: ok
        };
      });
      const earned = TF_SCORE_TABLE[correctCount] || 0;
      p2Score += earned;
      p2Details.push({
        id: q.id,
        label: q.label,
        correctCount: correctCount,
        stmtResults: stmtResults,
        earned: earned,
        max: 1.0,
        status: correctCount === 4 ? "correct" : (correctCount > 0 ? "partial" : "wrong")
      });
    });

    const p3Details = [];
    let p3Score = 0;
    const p3PointsEach = exam.part3.length > 0 ? 2.0 / exam.part3.length : 0;
    exam.part3.forEach(function (q) {
      const raw = userAnswers.part3[q.id] || "";
      const ok = checkShortAnswer(raw, q);
      const earned = ok ? p3PointsEach : 0;
      p3Score += earned;
      p3Details.push({
        id: q.id,
        label: q.label,
        userValue: raw,
        isCorrect: ok,
        earned: earned,
        max: p3PointsEach
      });
    });

    const p4Details = [];
    let p4Score = 0;
    let bonusCorrect = 0;
    let bonusTotal = 0;

    exam.part4.forEach(function (q) {
      let qEarned = 0;
      let qMax = 0;
      let allMainCorrect = true;
      let anyMainCorrect = false;

      const subResults = q.subQuestions.map(function (sq) {
        const raw = userAnswers.part4[sq.id] || "";
        const ok = checkShortAnswer(raw, sq);
        if (sq.isBonus) {
          bonusTotal++;
          if (ok) bonusCorrect++;
          return {
            id: sq.id,
            label: sq.label,
            isBonus: true,
            userValue: raw,
            isCorrect: ok,
            earned: 0,
            max: 0
          };
        } else {
          const pts = sq.points || 0;
          qMax += pts;
          const earned = ok ? pts : 0;
          qEarned += earned;
          if (ok) anyMainCorrect = true;
          else allMainCorrect = false;
          return {
            id: sq.id,
            label: sq.label,
            isBonus: false,
            userValue: raw,
            isCorrect: ok,
            earned: earned,
            max: pts
          };
        }
      });

      p4Score += qEarned;
      p4Details.push({
        id: q.id,
        label: q.label,
        subResults: subResults,
        earned: qEarned,
        max: qMax,
        status: allMainCorrect && qMax > 0 ? "correct" : (anyMainCorrect ? "partial" : "wrong")
      });
    });

    const round2 = function (n) { return Math.round(n * 100) / 100; };
    const totalScore = round2(p1Score + p2Score + p3Score + p4Score);

    return {
      totalScore: totalScore,
      partScores: {
        part1: round2(p1Score),
        part2: round2(p2Score),
        part3: round2(p3Score),
        part4: round2(p4Score)
      },
      bonusCorrect: bonusCorrect,
      bonusTotal: bonusTotal,
      details: {
        part1: p1Details,
        part2: p2Details,
        part3: p3Details,
        part4: p4Details
      }
    };
  }

  return {
    gradeExam: gradeExam,
    checkShortAnswer: checkShortAnswer,
    parseNumericValue: parseNumericValue
  };
})();
