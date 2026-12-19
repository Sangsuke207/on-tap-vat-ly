/**
 * teacher.js
 * Bảng quản trị dành cho Giáo viên (có bảo vệ mật khẩu):
 *  - Yêu cầu mật khẩu trước khi truy cập khu vực Giáo viên (lưu phiên đăng nhập bằng sessionStorage)
 *  - Xem tổng hợp kết quả, thống kê nhanh, lọc theo khối / đề / tên học sinh
 *  - Xem chi tiết từng lượt làm bài, xóa từng lượt hoặc xóa toàn bộ
 *  - Xuất file CSV/Excel (UTF-8 BOM) và sao chép nhanh vào clipboard
 */
window.TeacherModule = (function () {
  const SESSION_AUTH_KEY = "vatly_thpt_teacher_auth_v1";
  // Băm kiểm tra mật khẩu (hoạt động ổn định cả trên https:// và mở trực tiếp file://)
  const EXPECTED_HASH = "2341478429";

  function computeHash(str) {
    let h = 2166136261;
    const salted = "VL_THPT_GV::" + String(str || "");
    for (let i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return String(h >>> 0);
  }

  function isAuthenticated() {
    try {
      return sessionStorage.getItem(SESSION_AUTH_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function setAuthenticated(val) {
    try {
      if (val) sessionStorage.setItem(SESSION_AUTH_KEY, "1");
      else sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch (e) {
      // ignore
    }
  }

  function openLoginModal() {
    const modal = document.getElementById("teacherLoginModal");
    const inp = document.getElementById("teacherPasswordInput");
    const err = document.getElementById("teacherLoginError");
    if (inp) {
      inp.value = "";
      inp.type = "password";
    }
    const toggleBtn = document.getElementById("btnToggleTeacherPwd");
    if (toggleBtn) toggleBtn.textContent = "Hiện";
    if (err) err.style.display = "none";
    if (modal) modal.classList.add("open");
    setTimeout(function () { if (inp) inp.focus(); }, 60);
  }

  function closeLoginModal() {
    const modal = document.getElementById("teacherLoginModal");
    if (modal) modal.classList.remove("open");
  }

  function requireAuthAndOpen() {
    if (isAuthenticated()) {
      window.App.showView("viewTeacher");
    } else {
      openLoginModal();
    }
  }
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatScore(n) {
    return Number(n || 0).toFixed(2).replace(".", ",");
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + "p " + String(r).padStart(2, "0") + "s";
  }

  function populateExamDropdown() {
    const gradeVal = document.getElementById("teacherFilterGrade").value;
    const examSel = document.getElementById("teacherFilterExam");
    const prev = examSel.value;
    const exams = (window.EXAM_INDEX || []).filter(function (e) {
      return gradeVal === "all" || String(e.grade) === gradeVal;
    });

    examSel.innerHTML = '<option value="all">Tất cả đề thi (' + exams.length + " đề)</option>" +
      exams.map(function (e) {
        return '<option value="' + e.id + '">[Lớp ' + e.grade + "] " + escapeHtml(e.title) + "</option>";
      }).join("");

    if (exams.some(function (e) { return e.id === prev; })) {
      examSel.value = prev;
    }
  }

  function getFilteredRecords() {
    const all = window.StorageService.loadAll();
    const gradeVal = document.getElementById("teacherFilterGrade").value;
    const examVal = document.getElementById("teacherFilterExam").value;
    const q = document.getElementById("teacherSearchStudent").value.trim().toLowerCase();

    return all.filter(function (r) {
      if (gradeVal !== "all" && String(r.grade) !== gradeVal) return false;
      if (examVal !== "all" && r.examId !== examVal) return false;
      if (q && r.studentName.toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function renderDashboard() {
    const records = getFilteredRecords();

    // Stats
    const totalAttempts = records.length;
    const uniqueStudents = new Set(records.map(function (r) { return r.studentName.trim().toLowerCase(); })).size;
    const avgScore = totalAttempts
      ? records.reduce(function (s, r) { return s + r.totalScore; }, 0) / totalAttempts
      : 0;
    const maxScore = totalAttempts
      ? Math.max.apply(null, records.map(function (r) { return r.totalScore; }))
      : 0;

    document.getElementById("teacherStatsGrid").innerHTML =
      '<div class="stat-card"><small>Tổng lượt nộp bài</small><strong>' + totalAttempts + "</strong></div>" +
      '<div class="stat-card"><small>Số học sinh</small><strong>' + uniqueStudents + "</strong></div>" +
      '<div class="stat-card"><small>Điểm trung bình</small><strong>' + formatScore(avgScore) + " / 10</strong></div>" +
      '<div class="stat-card"><small>Điểm cao nhất</small><strong>' + formatScore(maxScore) + " / 10</strong></div>";

    const tbody = document.getElementById("teacherTableBody");
    const emptyEl = document.getElementById("teacherEmptyState");

    if (!records.length) {
      tbody.innerHTML = "";
      emptyEl.style.display = "block";
      return;
    }

    emptyEl.style.display = "none";
    tbody.innerHTML = records.map(function (r, idx) {
      const scoreCls = r.totalScore >= 8 ? "pill-correct" : (r.totalScore >= 5 ? "pill-partial" : "pill-wrong");
      const ps = r.partScores || { part1: 0, part2: 0, part3: 0, part4: 0 };
      const dateStr = new Date(r.submittedAt).toLocaleString("vi-VN");
      return (
        "<tr>" +
          "<td>" + (idx + 1) + "</td>" +
          "<td><strong>" + escapeHtml(r.studentName) + "</strong></td>" +
          "<td>Lớp " + r.grade + "</td>" +
          "<td>" + escapeHtml(r.examTitle) + "</td>" +
          '<td><span class="status-pill ' + scoreCls + '">' + formatScore(r.totalScore) + "</span></td>" +
          '<td style="font-size:0.8rem;color:var(--text-muted);">I: ' + formatScore(ps.part1) + " | II: " + formatScore(ps.part2) + " | III: " + formatScore(ps.part3) + " | IV: " + formatScore(ps.part4) + "</td>" +
          "<td>" + formatDuration(r.elapsedSeconds) + "</td>" +
          "<td>" + escapeHtml(dateStr) + "</td>" +
          "<td>" +
            '<button type="button" class="btn-link btn-view-att" data-id="' + r.id + '">Chi tiết</button> · ' +
            '<button type="button" class="btn-link btn-del-att" data-id="' + r.id + '" style="color:var(--danger);">Xóa</button>' +
          "</td>" +
        "</tr>"
      );
    }).join("");

    tbody.querySelectorAll(".btn-view-att").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const rec = records.find(function (x) { return x.id === btn.getAttribute("data-id"); });
        if (rec) openDetailModal(rec);
      });
    });

    tbody.querySelectorAll(".btn-del-att").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (confirm("Xóa lượt làm bài này khỏi danh sách?")) {
          window.StorageService.deleteAttempt(btn.getAttribute("data-id"));
          renderDashboard();
          window.App.showToast("Đã xóa lượt làm bài.");
        }
      });
    });
  }

  function openDetailModal(rec) {
    const ps = rec.partScores || { part1: 0, part2: 0, part3: 0, part4: 0 };
    document.getElementById("detailModalTitle").textContent = rec.studentName + " – " + rec.examTitle;
    document.getElementById("detailModalBody").innerHTML =
      '<div class="modal-info-row">' +
        "<span>Khối " + rec.grade + "</span>" +
        "<span>Điểm tổng: " + formatScore(rec.totalScore) + "/10</span>" +
        "<span>Thời gian: " + formatDuration(rec.elapsedSeconds) + "</span>" +
        "<span>Nộp lúc: " + escapeHtml(new Date(rec.submittedAt).toLocaleString("vi-VN")) + "</span>" +
      "</div>" +
      '<table class="q-table">' +
        "<thead><tr><th>Phần thi</th><th>Điểm đạt được</th><th>Điểm tối đa</th></tr></thead>" +
        "<tbody>" +
          "<tr><td>Phần I – Trắc nghiệm nhiều lựa chọn</td><td><strong>" + formatScore(ps.part1) + "</strong></td><td>3,00</td></tr>" +
          "<tr><td>Phần II – Trắc nghiệm Đúng / Sai</td><td><strong>" + formatScore(ps.part2) + "</strong></td><td>2,00</td></tr>" +
          "<tr><td>Phần III – Trắc nghiệm trả lời ngắn</td><td><strong>" + formatScore(ps.part3) + "</strong></td><td>2,00</td></tr>" +
          "<tr><td>Phần IV – Tự luận (điền đáp số)</td><td><strong>" + formatScore(ps.part4) + "</strong></td><td>3,00</td></tr>" +
          (rec.bonusTotal ? "<tr><td>Ý [Luyện thêm] (không tính điểm)</td><td colspan='2'><strong>" + rec.bonusCorrect + "/" + rec.bonusTotal + " ý đúng</strong></td></tr>" : "") +
        "</tbody>" +
      "</table>";

    document.getElementById("attemptDetailModal").classList.add("open");
  }

  function init() {
    populateExamDropdown();

    document.getElementById("teacherFilterGrade").addEventListener("change", function () {
      populateExamDropdown();
      renderDashboard();
    });
    document.getElementById("teacherFilterExam").addEventListener("change", renderDashboard);
    document.getElementById("teacherSearchStudent").addEventListener("input", renderDashboard);

    document.getElementById("btnExportCsv").addEventListener("click", function () {
      const records = getFilteredRecords();
      if (!records.length) {
        window.App.showToast("Chưa có dữ liệu kết quả để xuất!");
        return;
      }
      window.StorageService.exportToCsv(records);
      window.App.showToast("Đã xuất file CSV (" + records.length + " dòng).");
    });

    document.getElementById("btnCopySummary").addEventListener("click", function () {
      const records = getFilteredRecords();
      if (!records.length) {
        window.App.showToast("Chưa có dữ liệu để sao chép!");
        return;
      }
      const lines = ["Họ và tên\tKhối\tĐề thi\tĐiểm (/10)\tP1\tP2\tP3\tP4\tThời gian (s)\tNgày nộp"];
      records.forEach(function (r) {
        const ps = r.partScores || {};
        lines.push([
          r.studentName,
          "Lớp " + r.grade,
          r.examTitle,
          formatScore(r.totalScore),
          formatScore(ps.part1),
          formatScore(ps.part2),
          formatScore(ps.part3),
          formatScore(ps.part4),
          r.elapsedSeconds,
          new Date(r.submittedAt).toLocaleString("vi-VN")
        ].join("\t"));
      });
      navigator.clipboard.writeText(lines.join("\n")).then(function () {
        window.App.showToast("Đã sao chép bảng kết quả (có thể dán thẳng vào Excel/Google Sheets)!");
      }).catch(function () {
        window.App.showToast("Trình duyệt không cho phép sao chép tự động, hãy dùng nút Xuất CSV.");
      });
    });

    document.getElementById("btnClearResults").addEventListener("click", function () {
      if (confirm("Xóa toàn bộ dữ liệu kết quả học sinh lưu trên trình duyệt này? Hành động không thể hoàn tác.")) {
        window.StorageService.clearAll();
        renderDashboard();
        window.App.showToast("Đã xóa toàn bộ kết quả.");
      }
    });

    document.getElementById("btnTeacherLogout").addEventListener("click", function () {
      setAuthenticated(false);
      window.App.showView("viewLanding");
      window.App.showToast("Đã đăng xuất khỏi khu vực Giáo viên.");
    });

    // Teacher login modal events
    document.getElementById("btnCloseTeacherLogin").addEventListener("click", closeLoginModal);
    document.getElementById("btnCancelTeacherLogin").addEventListener("click", closeLoginModal);
    document.getElementById("teacherLoginModal").addEventListener("click", function (e) {
      if (e.target.id === "teacherLoginModal") closeLoginModal();
    });
    document.getElementById("btnToggleTeacherPwd").addEventListener("click", function () {
      const inp = document.getElementById("teacherPasswordInput");
      const btn = document.getElementById("btnToggleTeacherPwd");
      if (inp.type === "password") {
        inp.type = "text";
        btn.textContent = "Ẩn";
      } else {
        inp.type = "password";
        btn.textContent = "Hiện";
      }
    });
    document.getElementById("teacherLoginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const inp = document.getElementById("teacherPasswordInput");
      const err = document.getElementById("teacherLoginError");
      if (computeHash(inp.value) === EXPECTED_HASH) {
        setAuthenticated(true);
        closeLoginModal();
        window.App.showView("viewTeacher");
        window.App.showToast("Đăng nhập Giáo viên thành công!");
      } else {
        err.style.display = "block";
        inp.focus();
        inp.select();
      }
    });

    document.getElementById("btnCloseDetailModal").addEventListener("click", function () {
      document.getElementById("attemptDetailModal").classList.remove("open");
    });
    document.getElementById("attemptDetailModal").addEventListener("click", function (e) {
      if (e.target.id === "attemptDetailModal") {
        document.getElementById("attemptDetailModal").classList.remove("open");
      }
    });
  }

  return {
    init: init,
    renderDashboard: renderDashboard,
    isAuthenticated: isAuthenticated,
    requireAuthAndOpen: requireAuthAndOpen
  };
})();
