/**
 * student.js
 * Toàn bộ luồng Học sinh:
 *  - Chọn khối lớp (10 / 12), lọc theo mức độ khó, tìm kiếm
 *  - Nhập họ tên -> Bắt đầu làm bài (đồng hồ đếm ngược, thanh tiến độ, bảng câu hỏi & đánh dấu)
 *  - Nộp bài -> Chấm điểm chi tiết 4 phần + Giải thích từng bước
 */
window.StudentModule = (function () {
  let activeGrade = 10;
  let activeDiff = "all";
  let searchQuery = "";

  let pendingExamMeta = null;
  let currentExam = null;
  let currentExamMeta = null;
  let currentStudentName = "";
  let userAnswers = null;
  let flaggedSet = new Set();
  let timerInterval = null;
  let remainingSeconds = 0;
  let startedAtMs = 0;
  let lastGradeResult = null;
  let resultFilter = "all";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath(el) {
    if (window.renderMathInElement && el) {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    }
  }

  function diffBadgeHtml(diff, label) {
    const cls = diff === "easy" ? "diff-easy" : (diff === "medium" ? "diff-medium" : "diff-hard");
    return '<span class="diff-badge ' + cls + '">' + escapeHtml(label) + "</span>";
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function formatScore(num) {
    return Number(num || 0).toFixed(2).replace(".", ",");
  }

  // ==================== EXAM LIST ====================
  function renderExamList() {
    const index = window.EXAM_INDEX || [];
    const c10 = index.filter(function (e) { return e.grade === 10; }).length;
    const c12 = index.filter(function (e) { return e.grade === 12; }).length;

    const elC10 = document.getElementById("countGrade10");
    const elC12 = document.getElementById("countGrade12");
    const elLanding = document.getElementById("landingExamCounts");
    if (elC10) elC10.textContent = c10;
    if (elC12) elC12.textContent = c12;
    if (elLanding) elLanding.textContent = c10 + " đề Vật lý 10 • " + c12 + " đề Vật lý 12";

    const filtered = index
      .filter(function (e) { return e.grade === activeGrade; })
      .filter(function (e) { return activeDiff === "all" || e.difficulty === activeDiff; })
      .filter(function (e) {
        if (!searchQuery) return true;
        const hay = (e.title + " " + e.sourceLabel + " " + e.summary).toLowerCase();
        return hay.indexOf(searchQuery.toLowerCase()) !== -1;
      })
      .sort(function (a, b) { return a.order - b.order; });

    const grid = document.getElementById("examListGrid");
    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">Không tìm thấy đề phù hợp với bộ lọc hiện tại.</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (meta) {
      const best = window.StorageService.getBestScoreForExam(meta.id);
      const loaded = Boolean(window.EXAM_BANK && window.EXAM_BANK[meta.id]);
      const counts = meta.counts || {};
      const bonusHtml = counts.bonus ? "<span>+" + counts.bonus + " ý luyện thêm</span>" : "";

      return (
        '<article class="exam-card">' +
          '<div class="exam-card-top">' +
            '<span class="exam-order">Lộ trình #' + meta.order + "</span>" +
            diffBadgeHtml(meta.difficulty, meta.difficultyLabel) +
          "</div>" +
          "<div>" +
            "<h3>" + escapeHtml(meta.title) + "</h3>" +
            '<div class="exam-source">' + escapeHtml(meta.sourceLabel) + " • " + meta.durationMinutes + " phút</div>" +
          "</div>" +
          '<div class="exam-reason">' + meta.summary + "</div>" +
          '<div class="exam-counts">' +
            "<span>I: " + (counts.part1 || 12) + " TN</span>" +
            "<span>II: " + (counts.part2 || 2) + " Đ/S</span>" +
            "<span>III: " + (counts.part3 || 4) + " TLN</span>" +
            "<span>IV: " + (counts.part4 || 2) + " Tự luận</span>" +
            bonusHtml +
          "</div>" +
          '<div class="exam-card-foot">' +
            (best !== null
              ? '<span class="best-score">★ Cao nhất: ' + formatScore(best) + "/10</span>"
              : '<span class="muted" style="font-size:0.8rem;">Chưa làm</span>') +
            '<button type="button" class="btn btn-primary btn-sm btn-open-exam" data-exam-id="' + meta.id + '"' +
              (loaded ? "" : " disabled") + ">" +
              (loaded ? "Làm bài →" : "Đang cập nhật") +
            "</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    renderMath(grid);

    grid.querySelectorAll(".btn-open-exam").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openStartModal(btn.getAttribute("data-exam-id"));
      });
    });
  }

  function openStartModal(examId) {
    const meta = (window.EXAM_INDEX || []).find(function (e) { return e.id === examId; });
    if (!meta || !window.EXAM_BANK[examId]) return;
    pendingExamMeta = meta;

    document.getElementById("modalExamDiff").innerHTML = diffBadgeHtml(meta.difficulty, meta.difficultyLabel);
    document.getElementById("modalExamTitle").textContent = meta.title;
    document.getElementById("modalExamDesc").innerHTML = meta.summary;
    const c = meta.counts || {};
    document.getElementById("modalExamMeta").innerHTML =
      "<span>Khối " + meta.grade + "</span>" +
      "<span>⏱ " + meta.durationMinutes + " phút</span>" +
      "<span>Phần I: " + (c.part1 || 12) + "</span>" +
      "<span>Phần II: " + (c.part2 || 2) + "</span>" +
      "<span>Phần III: " + (c.part3 || 4) + "</span>" +
      "<span>Phần IV: " + (c.part4 || 2) + "</span>";

    const nameInput = document.getElementById("studentNameInput");
    nameInput.value = window.StorageService.getLastStudentName();
    document.getElementById("startExamModal").classList.add("open");
    renderMath(document.getElementById("startExamModal"));
    setTimeout(function () { nameInput.focus(); }, 60);
  }

  function closeStartModal() {
    document.getElementById("startExamModal").classList.remove("open");
    pendingExamMeta = null;
  }

  // ==================== EXAM TAKING ====================
  function startExam(examId, studentName) {
    const exam = window.EXAM_BANK[examId];
    const meta = (window.EXAM_INDEX || []).find(function (e) { return e.id === examId; });
    if (!exam || !meta) return;

    currentExam = exam;
    currentExamMeta = meta;
    currentStudentName = studentName.trim();
    window.StorageService.setLastStudentName(currentStudentName);

    userAnswers = { part1: {}, part2: {}, part3: {}, part4: {} };
    flaggedSet = new Set();
    remainingSeconds = (exam.durationMinutes || 45) * 60;
    startedAtMs = Date.now();

    document.getElementById("takeExamTitle").textContent = exam.title;
    document.getElementById("takeStudentBadge").textContent = "👤 " + currentStudentName;

    renderExamQuestions();
    renderQuestionNav();
    updateProgress();
    startTimer();

    window.App.showView("viewExamTake");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    const display = document.getElementById("timerDisplay");
    const box = document.getElementById("timerBox");
    box.classList.remove("timer-warn");
    display.textContent = formatTime(remainingSeconds);

    timerInterval = setInterval(function () {
      remainingSeconds--;
      display.textContent = formatTime(remainingSeconds);
      if (remainingSeconds <= 300) {
        box.classList.add("timer-warn");
      }
      if (remainingSeconds <= 0) {
        stopTimer();
        window.App.showToast("Hết thời gian làm bài! Hệ thống tự động nộp bài.");
        submitCurrentExam(true);
      }
    }, 1000);
  }

  function renderMediaHtml(q) {
    let html = "";
    if (q.image) {
      html += '<div class="q-media"><img src="' + escapeHtml(q.image) + '" alt="Hình minh họa câu hỏi" loading="lazy" /></div>';
    }
    if (q.svg) {
      html += '<div class="q-media">' + q.svg + "</div>";
    }
    if (q.tableHtml) {
      html += '<div class="table-responsive">' + q.tableHtml + "</div>";
    }
    return html;
  }

  function renderExamQuestions() {
    const container = document.getElementById("examQuestionsContainer");
    let html = "";

    if (currentExam.constantsNote) {
      html += '<div class="constants-banner"><strong>Dữ kiện / Hằng số chung:</strong> ' + currentExam.constantsNote + "</div>";
    }

    // PART 1
    html +=
      '<div class="part-header">' +
        "<h3>PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (3,0 điểm)</h3>" +
        "<p>Mỗi câu hỏi chỉ chọn một phương án đúng nhất (0,25 điểm/câu).</p>" +
      "</div>";

    currentExam.part1.forEach(function (q) {
      html +=
        '<div class="q-card" id="card-' + q.id + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + ' <span class="q-pts">0,25đ</span></span>' +
            '<button type="button" class="flag-btn" data-flag="' + q.id + '">⚑ Đánh dấu</button>' +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="options-grid">' +
            q.options.map(function (opt) {
              return (
                '<label class="option-item" data-p1-q="' + q.id + '" data-opt="' + opt.key + '">' +
                  '<input type="radio" name="p1-' + q.id + '" value="' + opt.key + '" />' +
                  '<span class="option-key">' + opt.key + ".</span>" +
                  "<span>" + opt.text + "</span>" +
                "</label>"
              );
            }).join("") +
          "</div>" +
        "</div>";
    });

    // PART 2
    html +=
      '<div class="part-header">' +
        "<h3>PHẦN II. TRẮC NGHIỆM ĐÚNG – SAI (2,0 điểm)</h3>" +
        "<p>Trong mỗi ý a), b), c), d) chọn Đúng hoặc Sai. (Đúng 1 ý: 0,1đ • 2 ý: 0,25đ • 3 ý: 0,5đ • 4 ý: 1,0đ)</p>" +
      "</div>";

    currentExam.part2.forEach(function (q) {
      html +=
        '<div class="q-card" id="card-' + q.id + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + ' <span class="q-pts">1,0đ</span></span>' +
            '<button type="button" class="flag-btn" data-flag="' + q.id + '">⚑ Đánh dấu</button>' +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="tf-list">' +
            q.statements.map(function (st) {
              return (
                '<div class="tf-row">' +
                  '<div class="tf-text"><strong>' + st.key + ")</strong> " + st.text + "</div>" +
                  '<div class="tf-controls">' +
                    '<button type="button" class="tf-btn" data-p2-q="' + q.id + '" data-stmt="' + st.key + '" data-val="true">Đúng</button>' +
                    '<button type="button" class="tf-btn" data-p2-q="' + q.id + '" data-stmt="' + st.key + '" data-val="false">Sai</button>' +
                  "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
        "</div>";
    });

    // PART 3
    html +=
      '<div class="part-header">' +
        "<h3>PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN (2,0 điểm)</h3>" +
        "<p>Nhập đáp án số cuối cùng (dùng dấu phẩy hoặc dấu chấm đều được, ví dụ: 2,5 hoặc 2.5).</p>" +
      "</div>";

    currentExam.part3.forEach(function (q) {
      html +=
        '<div class="q-card" id="card-' + q.id + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + ' <span class="q-pts">0,5đ</span></span>' +
            '<button type="button" class="flag-btn" data-flag="' + q.id + '">⚑ Đánh dấu</button>' +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="short-input-row">' +
            '<input type="text" class="short-input" data-p3-q="' + q.id + '" placeholder="Nhập đáp số..." autocomplete="off" />' +
            (q.unit ? '<span class="unit-label">' + q.unit + "</span>" : "") +
          "</div>" +
        "</div>";
    });

    // PART 4
    html +=
      '<div class="part-header">' +
        "<h3>PHẦN IV. TỰ LUẬN – ĐIỀN ĐÁP ÁN TỰ ĐỘNG CHẤM (3,0 điểm)</h3>" +
        "<p>Giải ra giấy nháp rồi điền kết quả cuối cùng vào từng ô tương ứng. Hệ thống tự động đối chiếu đáp án và mở lời giải chi tiết sau khi nộp.</p>" +
      "</div>";

    currentExam.part4.forEach(function (q) {
      const mainPts = q.subQuestions
        .filter(function (s) { return !s.isBonus; })
        .reduce(function (acc, s) { return acc + (s.points || 0); }, 0);

      html +=
        '<div class="q-card" id="card-' + q.id + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + ' <span class="q-pts">' + formatScore(mainPts) + "đ</span></span>" +
            '<button type="button" class="flag-btn" data-flag="' + q.id + '">⚑ Đánh dấu</button>' +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="subq-list">' +
            q.subQuestions.map(function (sq) {
              return (
                '<div class="subq-item' + (sq.isBonus ? " subq-bonus" : "") + '">' +
                  '<div class="subq-label">' +
                    "<span>" + sq.label + "</span>" +
                    (sq.isBonus
                      ? '<span class="bonus-tag">Luyện thêm (0đ)</span>'
                      : '<span class="q-pts">' + formatScore(sq.points) + "đ</span>") +
                  "</div>" +
                  '<div class="short-input-row">' +
                    '<input type="text" class="short-input" data-p4-sq="' + sq.id + '" data-p4-parent="' + q.id + '" placeholder="Nhập kết quả..." autocomplete="off" />' +
                    (sq.unit ? '<span class="unit-label">' + sq.unit + "</span>" : "") +
                  "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
        "</div>";
    });

    container.innerHTML = html;
    renderMath(container);
    bindQuestionEvents(container);
  }

  function bindQuestionEvents(container) {
    // Part 1 radio
    container.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        const label = radio.closest(".option-item");
        const qId = label.getAttribute("data-p1-q");
        const optKey = label.getAttribute("data-opt");
        userAnswers.part1[qId] = optKey;
        const card = document.getElementById("card-" + qId);
        card.querySelectorAll(".option-item").forEach(function (el) {
          el.classList.toggle("selected", el.getAttribute("data-opt") === optKey);
        });
        updateNavButton(qId);
        updateProgress();
      });
    });

    // Part 2 True/False buttons
    container.querySelectorAll(".tf-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const qId = btn.getAttribute("data-p2-q");
        const stmt = btn.getAttribute("data-stmt");
        const val = btn.getAttribute("data-val") === "true";
        if (!userAnswers.part2[qId]) userAnswers.part2[qId] = {};
        userAnswers.part2[qId][stmt] = val;

        const controls = btn.closest(".tf-controls");
        controls.querySelectorAll(".tf-btn").forEach(function (b) {
          b.classList.remove("active-true", "active-false");
        });
        btn.classList.add(val ? "active-true" : "active-false");
        updateNavButton(qId);
        updateProgress();
      });
    });

    // Part 3 inputs
    container.querySelectorAll("[data-p3-q]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        const qId = inp.getAttribute("data-p3-q");
        userAnswers.part3[qId] = inp.value;
        updateNavButton(qId);
        updateProgress();
      });
    });

    // Part 4 inputs
    container.querySelectorAll("[data-p4-sq]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        const sqId = inp.getAttribute("data-p4-sq");
        const parentId = inp.getAttribute("data-p4-parent");
        userAnswers.part4[sqId] = inp.value;
        updateNavButton(parentId);
        updateProgress();
      });
    });

    // Flag buttons
    container.querySelectorAll(".flag-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const qId = btn.getAttribute("data-flag");
        const card = document.getElementById("card-" + qId);
        if (flaggedSet.has(qId)) {
          flaggedSet.delete(qId);
          btn.classList.remove("active");
          btn.textContent = "⚑ Đánh dấu";
          card.classList.remove("q-flagged");
        } else {
          flaggedSet.add(qId);
          btn.classList.add("active");
          btn.textContent = "⚑ Đã đánh dấu";
          card.classList.add("q-flagged");
        }
        updateNavButton(qId);
      });
    });
  }

  function isQuestionAnswered(qId) {
    if (qId.startsWith("p1-")) {
      return Boolean(userAnswers.part1[qId]);
    }
    if (qId.startsWith("p2-")) {
      const m = userAnswers.part2[qId] || {};
      return Object.keys(m).length === 4;
    }
    if (qId.startsWith("p3-")) {
      return Boolean((userAnswers.part3[qId] || "").trim());
    }
    if (qId.startsWith("p4-")) {
      const q = currentExam.part4.find(function (x) { return x.id === qId; });
      if (!q) return false;
      const mainSubs = q.subQuestions.filter(function (s) { return !s.isBonus; });
      return mainSubs.every(function (s) { return Boolean((userAnswers.part4[s.id] || "").trim()); });
    }
    return false;
  }

  function renderQuestionNav() {
    const nav = document.getElementById("questionNavGrid");
    const sections = [
      { title: "Phần I (TNKQ)", items: currentExam.part1 },
      { title: "Phần II (Đúng/Sai)", items: currentExam.part2 },
      { title: "Phần III (Trả lời ngắn)", items: currentExam.part3 },
      { title: "Phần IV (Tự luận)", items: currentExam.part4 }
    ];

    nav.innerHTML = sections.map(function (sec) {
      return (
        '<div class="q-nav-section-title">' + sec.title + "</div>" +
        '<div class="q-nav-grid">' +
          sec.items.map(function (q, idx) {
            return '<button type="button" class="q-nav-btn" data-nav-id="' + q.id + '">' + (idx + 1) + "</button>";
          }).join("") +
        "</div>"
      );
    }).join("");

    nav.querySelectorAll(".q-nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = document.getElementById("card-" + btn.getAttribute("data-nav-id"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function updateNavButton(qId) {
    const btn = document.querySelector('.q-nav-btn[data-nav-id="' + qId + '"]');
    if (!btn) return;
    btn.classList.toggle("answered", isQuestionAnswered(qId));
    btn.classList.toggle("flagged", flaggedSet.has(qId));
  }

  function updateProgress() {
    const allIds = []
      .concat(currentExam.part1.map(function (q) { return q.id; }))
      .concat(currentExam.part2.map(function (q) { return q.id; }))
      .concat(currentExam.part3.map(function (q) { return q.id; }))
      .concat(currentExam.part4.map(function (q) { return q.id; }));

    const done = allIds.filter(isQuestionAnswered).length;
    const total = allIds.length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("progressCount").textContent = done + "/" + total;
    document.getElementById("progressBarFill").style.width = pct + "%";
  }

  // ==================== SUBMIT & REVIEW ====================
  function submitCurrentExam(forceAuto) {
    if (!currentExam) return;

    if (!forceAuto) {
      const allIds = []
        .concat(currentExam.part1.map(function (q) { return q.id; }))
        .concat(currentExam.part2.map(function (q) { return q.id; }))
        .concat(currentExam.part3.map(function (q) { return q.id; }))
        .concat(currentExam.part4.map(function (q) { return q.id; }));
      const unanswered = allIds.length - allIds.filter(isQuestionAnswered).length;
      const msg = unanswered > 0
        ? "Bạn còn " + unanswered + " câu chưa hoàn thành đủ. Bạn có chắc chắn muốn nộp bài không?"
        : "Xác nhận nộp bài và xem điểm + lời giải chi tiết?";
      if (!confirm(msg)) return;
    }

    stopTimer();
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
    const gradeRes = window.GradingService.gradeExam(currentExam, userAnswers);
    lastGradeResult = gradeRes;

    const record = {
      id: "att-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      studentName: currentStudentName,
      grade: currentExam.grade,
      examId: currentExam.id,
      examTitle: currentExam.title,
      difficultyLabel: currentExamMeta ? currentExamMeta.difficultyLabel : "",
      totalScore: gradeRes.totalScore,
      partScores: gradeRes.partScores,
      bonusCorrect: gradeRes.bonusCorrect,
      bonusTotal: gradeRes.bonusTotal,
      elapsedSeconds: elapsedSeconds,
      submittedAt: new Date().toISOString()
    };

    window.StorageService.saveAttempt(record);
    resultFilter = "all";
    document.querySelectorAll("[data-rfilter]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-rfilter") === "all");
    });

    renderResultView(record, gradeRes);
    window.App.showView("viewExamResult");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExplanationHtml(exp, openByDefault) {
    if (!exp) return "";
    return (
      '<details class="exp-details"' + (openByDefault ? " open" : "") + ">" +
        "<summary>💡 Xem giải thích chi tiết bản chất vật lý</summary>" +
        '<div class="exp-body">' +
          '<div class="exp-block"><strong>1. Tóm tắt dữ kiện &amp; bản chất vật lý</strong><div>' + (exp.summary || "") + "</div></div>" +
          '<div class="exp-block"><strong>2. Công thức gốc &amp; biến đổi từng bước</strong><div>' + (exp.steps || "") + "</div></div>" +
          '<div class="exp-block"><strong>3. Kết luận &amp; lưu ý bẫy thường gặp</strong><div>' + (exp.analysis || "") + "</div></div>" +
        "</div>" +
      "</details>"
    );
  }

  function renderResultView(record, gradeRes) {
    const banner = document.getElementById("resultBanner");
    const bonusBox = gradeRes.bonusTotal > 0
      ? '<div class="breakdown-box"><small>Ý [Luyện thêm]</small><strong>' + gradeRes.bonusCorrect + "/" + gradeRes.bonusTotal + " đúng</strong></div>"
      : "";

    banner.innerHTML =
      '<div class="result-top">' +
        "<div>" +
          '<div style="opacity:0.85;font-size:0.85rem;margin-bottom:0.25rem;">KẾT QUẢ BÀI LÀM • ' + escapeHtml(record.examTitle) + "</div>" +
          '<h2 style="margin:0 0 0.3rem;font-size:1.45rem;">' + escapeHtml(record.studentName) + "</h2>" +
          '<div style="opacity:0.9;font-size:0.88rem;">Thời gian hoàn thành: <strong>' + formatTime(record.elapsedSeconds) + "</strong> • Đã lưu vào bảng kết quả Giáo viên</div>" +
        "</div>" +
        '<div class="score-circle">' +
          "<strong>" + formatScore(gradeRes.totalScore) + "</strong>" +
          "<span>trên 10 điểm</span>" +
        "</div>" +
      "</div>" +
      '<div class="result-breakdown">' +
        '<div class="breakdown-box"><small>Phần I (TNKQ)</small><strong>' + formatScore(gradeRes.partScores.part1) + " / 3,0đ</strong></div>" +
        '<div class="breakdown-box"><small>Phần II (Đúng/Sai)</small><strong>' + formatScore(gradeRes.partScores.part2) + " / 2,0đ</strong></div>" +
        '<div class="breakdown-box"><small>Phần III (Trả lời ngắn)</small><strong>' + formatScore(gradeRes.partScores.part3) + " / 2,0đ</strong></div>" +
        '<div class="breakdown-box"><small>Phần IV (Tự luận)</small><strong>' + formatScore(gradeRes.partScores.part4) + " / 3,0đ</strong></div>" +
        bonusBox +
      "</div>";

    renderReviewCards();
  }

  function renderReviewCards() {
    if (!currentExam || !lastGradeResult) return;
    const container = document.getElementById("resultReviewContainer");
    let html = "";

    const matchesFilter = function (status) {
      if (resultFilter === "all") return true;
      if (resultFilter === "correct") return status === "correct";
      if (resultFilter === "wrong") return status !== "correct";
      return true;
    };

    // Part 1 review
    let p1Html = "";
    currentExam.part1.forEach(function (q, idx) {
      const d = lastGradeResult.details.part1[idx];
      const st = d.isCorrect ? "correct" : "wrong";
      if (!matchesFilter(st)) return;

      p1Html +=
        '<div class="q-card review-card status-' + st + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + "</span>" +
            '<span class="status-pill pill-' + st + '">' + (d.isCorrect ? "✓ Đúng (+0,25đ)" : "✗ Sai (0đ)") + "</span>" +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="options-grid">' +
            q.options.map(function (opt) {
              let cls = "option-item";
              if (opt.key === q.answer) cls += " is-correct";
              else if (opt.key === d.chosen && !d.isCorrect) cls += " is-wrong";
              return (
                '<div class="' + cls + '">' +
                  '<span class="option-key">' + opt.key + ".</span>" +
                  "<span>" + opt.text + "</span>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          '<div class="answer-compare">' +
            "<span>Bạn chọn: <strong>" + (d.chosen || "Bỏ trống") + "</strong></span>" +
            '<span>Đáp án đúng: <strong style="color:var(--success);">' + q.answer + "</strong></span>" +
          "</div>" +
          renderExplanationHtml(q.explanation, !d.isCorrect) +
        "</div>";
    });
    if (p1Html) html += '<div class="part-header"><h3>PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN</h3></div>' + p1Html;

    // Part 2 review
    let p2Html = "";
    currentExam.part2.forEach(function (q, idx) {
      const d = lastGradeResult.details.part2[idx];
      if (!matchesFilter(d.status)) return;

      p2Html +=
        '<div class="q-card review-card status-' + d.status + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + "</span>" +
            '<span class="status-pill pill-' + d.status + '">Đúng ' + d.correctCount + "/4 ý (+" + formatScore(d.earned) + "đ)</span>" +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="tf-list">' +
            q.statements.map(function (stObj, si) {
              const sr = d.stmtResults[si];
              const chosenTxt = sr.chosen === null ? "Chưa chọn" : (sr.chosen ? "Đúng" : "Sai");
              const correctTxt = sr.correct ? "Đúng" : "Sai";
              return (
                '<div class="tf-row" style="border-color:' + (sr.isCorrect ? "#86efac" : "#fca5a5") + ";background:" + (sr.isCorrect ? "#f0fdf4" : "#fef2f2") + ';">' +
                  '<div class="tf-text"><strong>' + stObj.key + ")</strong> " + stObj.text +
                    (stObj.explanation ? '<div class="muted" style="font-size:0.84rem;margin-top:0.25rem;">→ ' + stObj.explanation + "</div>" : "") +
                  "</div>" +
                  '<div style="font-size:0.83rem;text-align:right;min-width:130px;">' +
                    "<div>Bạn chọn: <strong>" + chosenTxt + "</strong></div>" +
                    "<div>Đáp án: <strong>" + correctTxt + "</strong></div>" +
                  "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          renderExplanationHtml(q.explanation, d.status !== "correct") +
        "</div>";
    });
    if (p2Html) html += '<div class="part-header"><h3>PHẦN II. TRẮC NGHIỆM ĐÚNG – SAI</h3></div>' + p2Html;

    // Part 3 review
    let p3Html = "";
    currentExam.part3.forEach(function (q, idx) {
      const d = lastGradeResult.details.part3[idx];
      const st = d.isCorrect ? "correct" : "wrong";
      if (!matchesFilter(st)) return;

      p3Html +=
        '<div class="q-card review-card status-' + st + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + "</span>" +
            '<span class="status-pill pill-' + st + '">' + (d.isCorrect ? "✓ Đúng (+0,5đ)" : "✗ Sai (0đ)") + "</span>" +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="answer-compare">' +
            "<span>Bạn điền: <strong>" + escapeHtml(d.userValue || "Bỏ trống") + "</strong> " + (q.unit || "") + "</span>" +
            '<span>Đáp án chuẩn: <strong style="color:var(--success);">' + escapeHtml(q.displayAnswer || String(q.answer)) + "</strong> " + (q.unit || "") + "</span>" +
          "</div>" +
          renderExplanationHtml(q.explanation, true) +
        "</div>";
    });
    if (p3Html) html += '<div class="part-header"><h3>PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN</h3></div>' + p3Html;

    // Part 4 review
    let p4Html = "";
    currentExam.part4.forEach(function (q, idx) {
      const d = lastGradeResult.details.part4[idx];
      if (!matchesFilter(d.status)) return;

      p4Html +=
        '<div class="q-card review-card status-' + d.status + '">' +
          '<div class="q-card-head">' +
            '<span class="q-badge">' + escapeHtml(q.label) + "</span>" +
            '<span class="status-pill pill-' + d.status + '">+' + formatScore(d.earned) + " / " + formatScore(d.max) + "đ</span>" +
          "</div>" +
          '<div class="q-prompt">' + q.prompt + "</div>" +
          renderMediaHtml(q) +
          '<div class="subq-list">' +
            q.subQuestions.map(function (sq, si) {
              const sr = d.subResults[si];
              const bg = sr.isCorrect ? "#f0fdf4" : "#fef2f2";
              const bd = sr.isCorrect ? "#86efac" : "#fca5a5";
              return (
                '<div class="subq-item" style="background:' + bg + ";border-color:" + bd + ';">' +
                  '<div class="subq-label">' +
                    "<span>" + sq.label + "</span>" +
                    '<span class="status-pill ' + (sr.isCorrect ? "pill-correct" : "pill-wrong") + '">' +
                      (sr.isCorrect ? "✓ Đúng" : "✗ Sai") +
                      (sq.isBonus ? " (Luyện thêm)" : " (+" + formatScore(sr.earned) + "/" + formatScore(sr.max) + "đ)") +
                    "</span>" +
                  "</div>" +
                  '<div class="answer-compare">' +
                    "<span>Bạn điền: <strong>" + escapeHtml(sr.userValue || "Bỏ trống") + "</strong> " + (sq.unit || "") + "</span>" +
                    '<span>Đáp án chuẩn: <strong style="color:var(--success);">' + escapeHtml(sq.displayAnswer || String(sq.answer)) + "</strong> " + (sq.unit || "") + "</span>" +
                  "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          renderExplanationHtml(q.explanation, true) +
        "</div>";
    });
    if (p4Html) html += '<div class="part-header"><h3>PHẦN IV. TỰ LUẬN (ĐIỀN ĐÁP ÁN TỰ ĐỘNG CHẤM)</h3></div>' + p4Html;

    container.innerHTML = html || '<div class="empty-state">Không có câu hỏi nào thuộc bộ lọc này.</div>';
    renderMath(container);
  }

  // ==================== INIT EVENTS ====================
  function init() {
    // Grade tabs
    document.querySelectorAll(".grade-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeGrade = parseInt(tab.getAttribute("data-grade"), 10);
        document.querySelectorAll(".grade-tab").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        renderExamList();
      });
    });

    // Difficulty filter chips
    document.querySelectorAll(".diff-filters .filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeDiff = chip.getAttribute("data-diff");
        document.querySelectorAll(".diff-filters .filter-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderExamList();
      });
    });

    // Search
    document.getElementById("examSearchInput").addEventListener("input", function (e) {
      searchQuery = e.target.value.trim();
      renderExamList();
    });

    // Start modal events
    document.getElementById("btnCloseStartModal").addEventListener("click", closeStartModal);
    document.getElementById("btnCancelStart").addEventListener("click", closeStartModal);
    document.getElementById("startExamModal").addEventListener("click", function (e) {
      if (e.target.id === "startExamModal") closeStartModal();
    });

    document.getElementById("startExamForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("studentNameInput").value.trim();
      if (!name) {
        window.App.showToast("Vui lòng nhập Họ và tên học sinh trước khi làm bài!");
        return;
      }
      const examId = pendingExamMeta ? pendingExamMeta.id : null;
      closeStartModal();
      if (examId) startExam(examId, name);
    });

    // Exam taking buttons
    document.getElementById("btnBackToList").addEventListener("click", function () {
      if (confirm("Thoát bài làm hiện tại? Tiến trình chưa nộp sẽ không được lưu.")) {
        stopTimer();
        renderExamList();
        window.App.showView("viewStudentList");
      }
    });

    document.getElementById("btnSubmitTop").addEventListener("click", function () { submitCurrentExam(false); });
    document.getElementById("btnSubmitSide").addEventListener("click", function () { submitCurrentExam(false); });

    document.getElementById("btnToggleMobileNav").addEventListener("click", function () {
      document.getElementById("questionNavGrid").classList.toggle("collapsed");
    });

    // Result actions
    document.getElementById("btnExpandAllExp").addEventListener("click", function () {
      document.querySelectorAll("#resultReviewContainer details.exp-details").forEach(function (d) { d.open = true; });
    });
    document.getElementById("btnCollapseAllExp").addEventListener("click", function () {
      document.querySelectorAll("#resultReviewContainer details.exp-details").forEach(function (d) { d.open = false; });
    });
    document.getElementById("btnRetryExam").addEventListener("click", function () {
      if (currentExam) startExam(currentExam.id, currentStudentName);
    });
    document.getElementById("btnResultToList").addEventListener("click", function () {
      renderExamList();
      window.App.showView("viewStudentList");
    });

    document.querySelectorAll("[data-rfilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        resultFilter = btn.getAttribute("data-rfilter");
        document.querySelectorAll("[data-rfilter]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderReviewCards();
      });
    });

    renderExamList();
  }

  return {
    init: init,
    renderExamList: renderExamList,
    stopTimer: stopTimer
  };
})();
