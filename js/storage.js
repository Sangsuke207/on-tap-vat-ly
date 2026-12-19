/**
 * storage.js
 * Quản lý lưu trữ kết quả làm bài bằng localStorage.
 * Thiết kế dạng Adapter sạch sẽ để dễ dàng nối thêm Google Sheets (Apps Script Webhook)
 * hoặc Firebase Firestore sau này mà không cần sửa code giao diện.
 */
window.StorageService = (function () {
  const STORAGE_KEY = "vatly_thpt_results_v1";
  const LAST_NAME_KEY = "vatly_thpt_last_student_name";

  // Tuỳ chọn: điền URL Web App Google Apps Script nếu muốn đồng bộ lên Google Sheets
  const REMOTE_WEBHOOK_URL = "";

  function loadAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Không thể đọc dữ liệu localStorage:", e);
      return [];
    }
  }

  function saveAll(records) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (e) {
      console.error("Không thể lưu dữ liệu localStorage:", e);
    }
  }

  function saveAttempt(attemptRecord) {
    const list = loadAll();
    list.unshift(attemptRecord);
    saveAll(list);

    // Hook mở rộng gửi lên Google Sheets / Firebase nếu đã cấu hình
    if (REMOTE_WEBHOOK_URL) {
      fetch(REMOTE_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(attemptRecord)
      }).catch(function (err) {
        console.warn("Đồng bộ từ xa thất bại (đã lưu cục bộ):", err);
      });
    }
    return attemptRecord;
  }

  function deleteAttempt(attemptId) {
    const list = loadAll().filter(function (item) {
      return item.id !== attemptId;
    });
    saveAll(list);
  }

  function clearAll() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function getBestScoreForExam(examId) {
    const list = loadAll().filter(function (r) {
      return r.examId === examId;
    });
    if (!list.length) return null;
    return Math.max.apply(null, list.map(function (r) { return r.totalScore; }));
  }

  function getLastStudentName() {
    return localStorage.getItem(LAST_NAME_KEY) || "";
  }

  function setLastStudentName(name) {
    if (name && name.trim()) {
      localStorage.setItem(LAST_NAME_KEY, name.trim());
    }
  }

  function exportToCsv(records) {
    const headers = [
      "STT",
      "Họ và tên",
      "Khối lớp",
      "Mã đề",
      "Tên đề",
      "Điểm tổng (/10)",
      "Phần I (/3)",
      "Phần II (/2)",
      "Phần III (/2)",
      "Phần IV (/3)",
      "Luyện thêm (đúng/tổng)",
      "Thời gian làm (giây)",
      "Ngày giờ nộp"
    ];

    const escapeCsv = function (val) {
      const s = String(val == null ? "" : val);
      return '"' + s.replace(/"/g, '""') + '"';
    };

    const rows = records.map(function (r, idx) {
      return [
        idx + 1,
        r.studentName,
        "Lớp " + r.grade,
        r.examId,
        r.examTitle,
        r.totalScore.toFixed(2).replace(".", ","),
        r.partScores.part1.toFixed(2).replace(".", ","),
        r.partScores.part2.toFixed(2).replace(".", ","),
        r.partScores.part3.toFixed(2).replace(".", ","),
        r.partScores.part4.toFixed(2).replace(".", ","),
        r.bonusTotal ? r.bonusCorrect + "/" + r.bonusTotal : "-",
        r.elapsedSeconds,
        new Date(r.submittedAt).toLocaleString("vi-VN")
      ].map(escapeCsv).join(",");
    });

    // Thêm UTF-8 BOM để Excel trên Windows hiển thị tiếng Việt có dấu chuẩn xác
    const csvContent = "\uFEFF" + headers.map(escapeCsv).join(",") + "\r\n" + rows.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const dateTag = new Date().toISOString().slice(0, 10);
    a.download = "ket-qua-on-tap-vat-ly-" + dateTag + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return {
    loadAll: loadAll,
    saveAttempt: saveAttempt,
    deleteAttempt: deleteAttempt,
    clearAll: clearAll,
    getBestScoreForExam: getBestScoreForExam,
    getLastStudentName: getLastStudentName,
    setLastStudentName: setLastStudentName,
    exportToCsv: exportToCsv
  };
})();
