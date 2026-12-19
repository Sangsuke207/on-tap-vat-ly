/**
 * app.js
 * Điều hướng giữa các màn hình (Landing / Học sinh / Giáo viên) và thông báo Toast.
 */
window.App = (function () {
  let toastTimer = null;

  function showView(viewId) {
    if (viewId === "viewTeacher" && !window.TeacherModule.isAuthenticated()) {
      window.TeacherModule.requireAuthAndOpen();
      return;
    }

    document.querySelectorAll(".view").forEach(function (v) {
      v.classList.toggle("active", v.id === viewId);
    });

    document.getElementById("navHome").classList.toggle("active-nav", viewId === "viewLanding");
    document.getElementById("navStudent").classList.toggle(
      "active-nav",
      viewId === "viewStudentList" || viewId === "viewExamTake" || viewId === "viewExamResult"
    );
    document.getElementById("navTeacher").classList.toggle("active-nav", viewId === "viewTeacher");

    if (viewId !== "viewExamTake") {
      window.StudentModule.stopTimer();
    }
    if (viewId === "viewStudentList") {
      window.StudentModule.renderExamList();
    }
    if (viewId === "viewTeacher") {
      window.TeacherModule.renderDashboard();
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 3000);
  }

  function init() {
    document.getElementById("btnHomeLogo").addEventListener("click", function () { showView("viewLanding"); });
    document.getElementById("navHome").addEventListener("click", function () { showView("viewLanding"); });
    document.getElementById("navStudent").addEventListener("click", function () { showView("viewStudentList"); });
    document.getElementById("navTeacher").addEventListener("click", function () { window.TeacherModule.requireAuthAndOpen(); });

    const goStudent = function () { showView("viewStudentList"); };
    const goTeacher = function () { window.TeacherModule.requireAuthAndOpen(); };

    document.getElementById("cardGoStudent").addEventListener("click", goStudent);
    document.getElementById("cardGoStudent").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") goStudent();
    });
    document.getElementById("cardGoTeacher").addEventListener("click", goTeacher);
    document.getElementById("cardGoTeacher").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") goTeacher();
    });

    window.StudentModule.init();
    window.TeacherModule.init();
    showView("viewLanding");
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    showView: showView,
    showToast: showToast
  };
})();
