/**
 * data/exams-index.js
 * Danh mục toàn bộ ngân hàng đề ôn tập Vật lý 10 & 12, đã được đánh giá và sắp xếp
 * theo thứ tự TĂNG DẦN MỨC ĐỘ KHÓ trong từng khối lớp.
 *
 * HƯỚNG DẪN THÊM ĐỀ MỚI SAU NÀY:
 * 1. Tạo tệp dữ liệu đề mới trong data/ly10/ hoặc data/ly12/ (đăng ký vào window.EXAM_BANK[id]).
 * 2. Chèn metadata của đề mới vào mảng window.EXAM_INDEX bên dưới tại đúng vị trí độ khó.
 * 3. Thêm thẻ <script src="data/ly10/..."></script> tương ứng trong index.html.
 */
window.EXAM_INDEX = [
  // ==================== VẬT LÝ 10 (14 ĐỀ – TỪ DỄ ĐẾN KHÓ) ====================
  {
    id: "ly10-de-01",
    grade: 10,
    order: 1,
    title: "Đề 01 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Dễ – Đề số 1",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Phù hợp ôn lại công thức gốc động học, rơi tự do, tổng hợp lực vuông góc và ma sát trượt trên sàn ngang.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-02",
    grade: 10,
    order: 2,
    title: "Đề 02 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Dễ – Đề số 3",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Bám sát kiến thức nền, luyện đọc đồ thị $d-t$, $v-t$ và lưu ý bẫy nhẹ về lực ma sát nghỉ.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-03",
    grade: 10,
    order: 3,
    title: "Đề 03 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Dễ – Đề số 2",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Củng cố định luật Newton, bẫy vận tốc trung bình khứ hồi bằng 0 và bài toán ngắt động cơ 2 giai đoạn.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-04",
    grade: 10,
    order: 4,
    title: "Đề 04 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Dễ – Đề số 4",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Có câu 3 lực $120^\\circ$, bẫy phân biệt độ dịch chuyển tổng hợp với tầm xa ném ngang và 2 vật rơi lệch thời gian.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-05",
    grade: 10,
    order: 5,
    title: "Đề 05 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 6 Đề TSA – Đề số 4",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Phần I–II chuẩn ma trận, Tự luận bắt đầu xuất hiện bài toán kéo lực xiên góc $60^\\circ$ trên sàn có ma sát.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-06",
    grade: 10,
    order: 6,
    title: "Đề 06 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 6 Đề TSA – Đề số 6",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Kết hợp bảng số liệu thực nghiệm, phân tích lực xiên ở Phần II và kéo xiên $30^\\circ$ tìm thời gian ở Tự luận.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-07",
    grade: 10,
    order: 7,
    title: "Đề 07 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 6 Đề TSA – Đề số 3",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Luyện hợp lực góc $60^\\circ$, bài toán ném ngang tìm vận tốc chạm đất và mặt phẳng nghiêng nhẵn.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-08",
    grade: 10,
    order: 8,
    title: "Đề 08 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 6 Đề TSA – Đề số 2",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có bảng số liệu hãm phanh, tổng hợp lực góc $60^\\circ/90^\\circ$, treo vật góc $30^\\circ$ và kéo xiên có ma sát.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-09",
    grade: 10,
    order: 9,
    title: "Đề 09 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Vừa – Đề số 3",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Nhiều câu bẫy hay: lực kéo nhỏ hơn ma sát nghỉ cực đại ($a=0$), góc chạm sàn ném ngang và rơi tự do ngược.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-10",
    grade: 10,
    order: 10,
    title: "Đề 10 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Vừa – Đề số 2",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có hệ quy chiếu trực thăng thả phao, treo biển 2 dây vuông góc ($30^\\circ, 60^\\circ$) và rơi nửa độ cao cuối.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-11",
    grade: 10,
    order: 11,
    title: "Đề 11 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Vừa – Đề số 1",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Đồ thị $d-t$ hai xe gặp nhau, thời gian rơi $35\\text{ m}$ cuối và kéo xiên góc $30^\\circ$ có ma sát tính đa bước.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-12",
    grade: 10,
    order: 12,
    title: "Đề 12 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 6 Đề TSA – Đề số 1",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Nổi bật với bài toán trượt xuống mặt phẳng nghiêng có ma sát ($\\alpha = 30^\\circ, \\mu = 0{,}2$) và đồ thị $v-t$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-13",
    grade: 10,
    order: 13,
    title: "Đề 13 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 6 Đề TSA – Đề số 5",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Tự luận kéo vật đi lên mặt phẳng nghiêng có ma sát — rất dễ sai dấu giữa $P\\sin\\alpha$ và $F_{ms}$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },
  {
    id: "ly10-de-14",
    grade: 10,
    order: 14,
    title: "Đề 14 – Ôn tập CKI Vật lý 10",
    sourceLabel: "Bộ 4 Đề Vừa – Đề số 4",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Khó nhất khối 10: bài toán điều kiện biên bóng chuyền qua lưới, thuyền xuôi/ngược dòng và kéo xiên $37^\\circ$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 2, bonus: 0 }
  },

  // ==================== VẬT LÝ 12 (19 ĐỀ – TỪ DỄ ĐẾN KHÓ) ====================
  {
    id: "ly12-de-01",
    grade: 12,
    order: 1,
    title: "Đề 01 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 6 Đề PDF – Đề số 3",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Phù hợp ôn nền tảng: nhận diện đồ thị chuyển thể, các đẳng quá trình và chu trình $V-T$ ngắn gọn.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-02",
    grade: 12,
    order: 2,
    title: "Đề 02 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 6 Đề PDF – Đề số 6",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Câu hỏi rõ ràng, trực quan; luyện đọc đồ thị $p-T$ và lưới ô vuông $p-V$, ít bẫy biến đổi toán học.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-03",
    grade: 12,
    order: 3,
    title: "Đề 03 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 6 Đề PDF – Đề số 5",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Bám sát công thức cơ bản Vật lý nhiệt và Khí lí tưởng, bài tập biến đổi 1–2 bước nhẹ nhàng.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-04",
    grade: 12,
    order: 4,
    title: "Đề 04 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 6 Đề PDF – Đề số 1",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Đủ dạng chuẩn CKI, có thêm câu rút khí khỏi bình và bài toán đo nhiệt độ lò nung kinh điển.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-05",
    grade: 12,
    order: 5,
    title: "Đề 05 – Ôn tập CKI Vật lý 12",
    sourceLabel: "THPT Quang Trung – Đề Tham Khảo 01",
    difficulty: "easy",
    difficultyLabel: "🟢 Dễ / Cơ bản",
    summary: "Mạch lạc, có bẫy lực giữ pit-tông (áp suất khí quyển) và tìm nhiệt độ trung điểm trên chu trình $p-V$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 4 }
  },
  {
    id: "ly12-de-06",
    grade: 12,
    order: 6,
    title: "Đề 06 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 6 Đề PDF – Đề số 2",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có hệ phương trình định luật Boyle (tăng áp suất 2 lần), câu đếm phát biểu đúng và chu trình $p-V$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-07",
    grade: 12,
    order: 7,
    title: "Đề 07 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 6 Đề PDF – Đề số 4",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Luyện lực giữ pit-tông kéo dãn, đồ thị đẳng nhiệt và bài toán thay khí $\\text{H}_2$ bằng khí X tìm khối lượng mol.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-08",
    grade: 12,
    order: 8,
    title: "Đề 08 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 1",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có tốc độ căn quân phương $v_{\\text{rms}}$, bài toán bơm bóng 40 lần kèm đổi nhiệt độ và chu trình 4 trạng thái.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-09",
    grade: 12,
    order: 9,
    title: "Đề 09 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 2",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Khai thác bảng số liệu thực nghiệm Boyle, cân bằng nhiệt nước đá và rút khí có thay đổi nhiệt độ.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-10",
    grade: 12,
    order: 10,
    title: "Đề 10 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 3",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Kết hợp lực pit-tông, tính nhiệt độ từ $v_{\\text{rms}}$, chuyển thể 4 giai đoạn và bóng thám không.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-11",
    grade: 12,
    order: 11,
    title: "Đề 11 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 6",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có đồ thị $p - 1/V$, bình hở miệng thoát khí theo phần trăm và chuyển đổi hệ trục đồ thị.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-12",
    grade: 12,
    order: 12,
    title: "Đề 12 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 7",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có viên đạn chuyển hóa động năng thành nội năng, nối thông 2 bình và điều kiện nổ bóng bay.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-13",
    grade: 12,
    order: 13,
    title: "Đề 13 – Ôn tập CKI Vật lý 12",
    sourceLabel: "THPT Quang Trung – Đề Tham Khảo 02",
    difficulty: "medium",
    difficultyLabel: "🟡 Trung bình / Khá",
    summary: "Có giọt thủy ngân trong ống ngang, thang Fahrenheit và bài toán áp kế đo áp suất dư tìm $p_0$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 4 }
  },
  {
    id: "ly12-de-14",
    grade: 12,
    order: 14,
    title: "Đề 14 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 4",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Có bài toán không khí thoát khỏi phòng khi cả $p$ và $T$ cùng đổi, chu trình $p-V$ có nhánh đẳng nhiệt.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-15",
    grade: 12,
    order: 15,
    title: "Đề 15 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 5",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Gồm 2 đường đẳng nhiệt $T_1, T_2$, hỗn hợp $\\text{H}_2 - \\text{O}_2$, nhiệt lượng kế 3 vật và bơm tối đa bóng bay khác $T$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-16",
    grade: 12,
    order: 16,
    title: "Đề 16 – Ôn tập CKI Vật lý 12",
    sourceLabel: "Bộ 8 Đề CKI – Đề số 8",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Nổi bật với ống thủy tinh chứa cột thủy ngân lật ngược/nằm ngang (rất dễ nhầm dấu) và thoát khí phòng.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 0 }
  },
  {
    id: "ly12-de-17",
    grade: 12,
    order: 17,
    title: "Đề 17 – Ôn tập CKI Vật lý 12",
    sourceLabel: "THPT Quang Trung – Đề Tham Khảo 04",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Có nhiệt kế sai lệch ($2^\\circ\\text{C} - 102^\\circ\\text{C}$), nén khí 2 lần liên tiếp và chu trình nhánh đẳng nhiệt.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 4 }
  },
  {
    id: "ly12-de-18",
    grade: 12,
    order: 18,
    title: "Đề 18 – Ôn tập CKI Vật lý 12",
    sourceLabel: "THPT Quang Trung – Đề Tham Khảo 05",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Có nhiệt kế tự chế, bài toán bơm tối đa bóng từ bình nén, áp suất dư và điểm $M$ trên đồ thị $V-T$.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 4 }
  },
  {
    id: "ly12-de-19",
    grade: 12,
    order: 19,
    title: "Đề 19 – Ôn tập CKI Vật lý 12",
    sourceLabel: "THPT Quang Trung – Đề Tham Khảo 03",
    difficulty: "hard",
    difficultyLabel: "🔴 Khó / Nâng cao",
    summary: "Khó nhất khối 12: hỗn hợp khí $\\text{He} + \\text{Ne}$, bọt khí dưới nước và nối thông 2 bình khác mật độ – nhiệt độ.",
    durationMinutes: 45,
    counts: { part1: 12, part2: 2, part3: 4, part4: 3, bonus: 4 }
  }
];
