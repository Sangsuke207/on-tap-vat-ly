window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly12-de-01"] = {
  id: "ly12-de-01",
  grade: 12,
  title: "Đề 01 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 6 Đề PDF – Đề số 3",
  durationMinutes: 45,
  constantsNote:
    "Hằng số khí lí tưởng $R = 8,31\\text{ J/(mol}\\cdot\\text{K)}$; hằng số Boltzmann $k = 1,38\\cdot 10^{-23}\\text{ J/K}$; quy đổi nhiệt độ $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt:
        "Quần áo khô sau khi phơi dưới ánh nắng Mặt Trời. Hiện tượng này thể hiện quá trình nào của nước?",
      options: [
        { key: "A", text: "Sự bay hơi của nước." },
        { key: "B", text: "Sự đông đặc của nước." },
        { key: "C", text: "Sự ngưng tụ của nước." },
        { key: "D", text: "Sự nóng chảy của nước." }
      ],
      answer: "A",
      explanation: {
        summary:
          "Nước lỏng thấm trong quần áo chuyển dần sang thể hơi ở mặt thoáng khi phơi nắng.",
        steps:
          "Quá trình chuyển từ thể lỏng sang thể khí (hơi) xảy ra ở bề mặt chất lỏng tại mọi nhiệt độ gọi là sự bay hơi.",
        analysis:
          "Chọn A. Không nhầm với sự sôi (xảy ra ở nhiệt độ xác định cả trong lòng chất lỏng) hay sự ngưng tụ (hơi sang lỏng)."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Đơn vị của độ biến thiên nội năng $\\Delta U$ là:",
      options: [
        { key: "A", text: "$^\\circ\\text{C}$." },
        { key: "B", text: "$\\text{K}$." },
        { key: "C", text: "$\\text{J}$." },
        { key: "D", text: "$\\text{Pa}$." }
      ],
      answer: "C",
      explanation: {
        summary:
          "Nội năng là một dạng năng lượng (tổng động năng và thế năng tương tác của các phân tử).",
        steps:
          "Trong hệ SI, đơn vị của năng lượng, công, nhiệt lượng và độ biến thiên nội năng $\\Delta U$ đều là Jun ($\\text{J}$).",
        analysis:
          "Chọn C. $^\\circ\\text{C}$ và $\\text{K}$ là đơn vị nhiệt độ; $\\text{Pa}$ là đơn vị áp suất."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt:
        "Người ta cung cấp nhiệt lượng $25\\text{ J}$ cho một lượng khí trong xi-lanh đặt nằm ngang. Lượng khí nở ra đẩy pit-tông chuyển động trong xi-lanh được $10\\text{ cm}$. Tính độ biến thiên nội năng của lượng khí biết lực ma sát giữa pit-tông và xi-lanh có độ lớn $20\\text{ N}$ và coi chuyển động của pit-tông trong xi-lanh là đều.",
      options: [
        { key: "A", text: "$20\\text{ J}$." },
        { key: "B", text: "$27\\text{ J}$." },
        { key: "C", text: "$23\\text{ J}$." },
        { key: "D", text: "$25\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary:
          "Khí nhận nhiệt lượng $Q = +25\\text{ J}$, dãn nở đẩy pit-tông chuyển động đều một đoạn $s = 10\\text{ cm} = 0,1\\text{ m}$ chống lại lực ma sát $F_{\\text{ms}} = 20\\text{ N}$.",
        steps:
          "Vì pit-tông chuyển động đều nên lực đẩy của khí cân bằng với lực ma sát: $F = F_{\\text{ms}} = 20\\text{ N}$.<br/>Công mà khối khí thực hiện: $A' = F \\cdot s = 20 \\cdot 0,1 = 2\\text{ J}$.<br/>Theo quy ước dấu định luật I nhiệt động lực học, khí thực hiện công nên $A = -2\\text{ J}$.<br/>Độ biến thiên nội năng: $\\Delta U = Q + A = 25 + (-2) = 23\\text{ J}$.",
        analysis:
          "Chọn C. Bẫy thường gặp: quên đổi $10\\text{ cm} = 0,1\\text{ m}$ hoặc lấy nhầm dấu $A = +2\\text{ J}$ dẫn đến $27\\text{ J}$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Nhiệt kế là thiết bị dùng để đo?",
      options: [
        { key: "A", text: "Chiều dài." },
        { key: "B", text: "Thể tích vật rắn." },
        { key: "C", text: "Nhiệt độ." },
        { key: "D", text: "Diện tích." }
      ],
      answer: "C",
      explanation: {
        summary: "Nhiệt kế là dụng cụ đo nhiệt độ dựa trên một tính chất vật lí phụ thuộc nhiệt độ.",
        steps: "Các loại nhiệt kế (thủy ngân, rượu, điện tử, hồng ngoại) đều dùng để đo nhiệt độ của vật.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt:
        "Đồ thị nào sau đây biểu diễn sự thay đổi nhiệt độ theo thời gian của viên nước đá ở $0^\\circ\\text{C}$ khi được đun trong bình nhiệt lượng kế:",
      svg:
        '<svg viewBox="0 0 640 180" width="100%" style="max-width:640px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><marker id="arr-d1-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs>' +
          '<!-- Graph (1) -->' +
          '<g transform="translate(10,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<line x1="25" y1="130" x2="140" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<polyline points="25,130 85,130 128,45" fill="none" stroke="#2563eb" stroke-width="2.6"/>' +
            '<text x="12" y="14" font-size="12" fill="#0f172a">t(°C)</text>' +
            '<text x="125" y="122" font-size="12" fill="#0f172a">τ(s)</text>' +
            '<text x="12" y="142" font-size="12" fill="#0f172a">O</text>' +
            '<text x="76" y="156" font-size="13" font-weight="600" fill="#0f172a">(1)</text>' +
          '</g>' +
          '<!-- Graph (2) -->' +
          '<g transform="translate(168,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<line x1="25" y1="130" x2="140" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<polyline points="25,130 58,52 128,52" fill="none" stroke="#2563eb" stroke-width="2.6"/>' +
            '<text x="12" y="14" font-size="12" fill="#0f172a">t(°C)</text>' +
            '<text x="125" y="122" font-size="12" fill="#0f172a">τ(s)</text>' +
            '<text x="12" y="142" font-size="12" fill="#0f172a">O</text>' +
            '<text x="76" y="156" font-size="13" font-weight="600" fill="#0f172a">(2)</text>' +
          '</g>' +
          '<!-- Graph (3) -->' +
          '<g transform="translate(326,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<line x1="25" y1="130" x2="140" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<polyline points="25,52 95,52 128,118" fill="none" stroke="#2563eb" stroke-width="2.6"/>' +
            '<text x="12" y="14" font-size="12" fill="#0f172a">t(°C)</text>' +
            '<text x="125" y="122" font-size="12" fill="#0f172a">τ(s)</text>' +
            '<text x="12" y="142" font-size="12" fill="#0f172a">O</text>' +
            '<text x="76" y="156" font-size="13" font-weight="600" fill="#0f172a">(3)</text>' +
          '</g>' +
          '<!-- Graph (4) -->' +
          '<g transform="translate(484,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<line x1="25" y1="130" x2="140" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-5)"/>' +
            '<polyline points="25,130 68,66 128,66" fill="none" stroke="#2563eb" stroke-width="2.6"/>' +
            '<text x="12" y="14" font-size="12" fill="#0f172a">t(°C)</text>' +
            '<text x="125" y="122" font-size="12" fill="#0f172a">τ(s)</text>' +
            '<text x="12" y="142" font-size="12" fill="#0f172a">O</text>' +
            '<text x="76" y="156" font-size="13" font-weight="600" fill="#0f172a">(4)</text>' +
          '</g>' +
        '</svg>',
      options: [
        { key: "A", text: "Đồ thị (1)." },
        { key: "B", text: "Đồ thị (2)." },
        { key: "C", text: "Đồ thị (3)." },
        { key: "D", text: "Đồ thị (4)." }
      ],
      answer: "A",
      explanation: {
        summary:
          "Viên nước đá ban đầu đã ở đúng nhiệt độ nóng chảy $0^\\circ\\text{C}$.",
        steps:
          "Giai đoạn 1 (nóng chảy): Khi bắt đầu đun, nhiệt lượng cung cấp dùng để phá vỡ mạng tinh thể nước đá nên nhiệt độ giữ không đổi ở $0^\\circ\\text{C}$ (đoạn nằm ngang trên trục $O\\tau$).<br/>Giai đoạn 2 (tăng nhiệt độ nước lỏng): Sau khi nước đá tan hoàn toàn thành nước lỏng, nhiệt độ mới bắt đầu tăng dần theo thời gian (đoạn thẳng đi lên).",
        analysis:
          "Chọn A. Đồ thị (2) và (4) mô tả nước ở $0^\\circ\\text{C}$ được đun nóng rồi sôi; đồ thị (3) mô tả quá trình làm lạnh."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt:
        "Chuyển động của các hạt phấn hoa trong thí nghiệm của Brown là chuyển động gì?",
      options: [
        { key: "A", text: "Chuyển động đều." },
        { key: "B", text: "Chuyển động định hướng." },
        { key: "C", text: "Chuyển động tròn." },
        { key: "D", text: "Chuyển động hỗn độn." }
      ],
      answer: "D",
      explanation: {
        summary:
          "Các phân tử nước chuyển động nhiệt hỗn loạn va chạm không cân bằng từ mọi phía vào hạt phấn hoa.",
        steps:
          "Kết quả là hạt phấn hoa chuyển động hỗn độn, không ngừng theo quỹ đạo gấp khúc bất kì.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Theo thuyết động học phân tử chất khí, các phân tử khí",
      options: [
        { key: "A", text: "chuyển động càng nhanh thì nhiệt độ chất khí càng cao." },
        { key: "B", text: "chuyển động càng nhanh thì nhiệt độ chất khí càng thấp." },
        { key: "C", text: "có kích thước đáng kể so với khoảng cách giữa chúng." },
        { key: "D", text: "luôn dao động quanh vị trí cân bằng cố định." }
      ],
      answer: "A",
      explanation: {
        summary:
          "Nhiệt độ tuyệt đối tỉ lệ thuận với động năng tịnh tiến trung bình của phân tử khí.",
        steps:
          "Từ $\\overline{E_\\text{đ}} = \\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}kT$, khi các phân tử khí chuyển động càng nhanh thì nhiệt độ của chất khí càng cao.",
        analysis:
          "Chọn A. C sai vì kích thước phân tử khí rất nhỏ so với khoảng cách giữa chúng; D là đặc điểm của chất rắn."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt:
        "Khi nói về nội dung của định luật Boyle, phát biểu nào sau đây là đúng?",
      options: [
        { key: "A", text: "Áp suất của một khối lượng khí xác định tỉ lệ thuận với thể tích của nó." },
        { key: "B", text: "Áp suất của một khối lượng khí xác định luôn tăng." },
        { key: "C", text: "Áp suất của một khối lượng khí xác định tỉ lệ nghịch với thể tích của nó." },
        { key: "D", text: "Thể tích khối khí tăng thì áp suất tăng." }
      ],
      answer: "C",
      explanation: {
        summary:
          "Định luật Boyle áp dụng cho quá trình đẳng nhiệt ($T = \\text{const}$) của một khối lượng khí xác định.",
        steps:
          "Biểu thức: $pV = \\text{hằng số} \\Rightarrow p \\sim \\frac{1}{V}$ (áp suất tỉ lệ nghịch với thể tích).",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt:
        "Cho ba thông số trạng thái của khối khí lí tưởng xác định: thể tích $V$, áp suất $p$ và nhiệt độ tuyệt đối $T$. Hệ thức nào sau đây diễn tả đúng định luật Charles?",
      options: [
        { key: "A", text: "$\\dfrac{V_1}{T_1} = \\dfrac{T_2}{V_2}$." },
        { key: "B", text: "$T_1 V_1 = T_2 V_2$." },
        { key: "C", text: "$p_1 V_1 = p_2 V_2$." },
        { key: "D", text: "$\\dfrac{V}{T} = \\text{hằng số}$." }
      ],
      answer: "D",
      explanation: {
        summary:
          "Định luật Charles mô tả quá trình đẳng áp ($p = \\text{const}$) của một lượng khí lí tưởng xác định.",
        steps:
          "Trong quá trình đẳng áp, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối: $\\dfrac{V}{T} = \\text{hằng số}$ hay $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$.",
        analysis:
          "Chọn D. Lưu ý A viết nghịch đảo vế phải, B sai dạng, C là định luật Boyle."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt:
        "Đường biểu diễn quá trình đẳng áp của một lượng khí xác định nào sau đây là <strong>sai</strong>?",
      svg:
        '<svg viewBox="0 0 640 175" width="100%" style="max-width:640px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><marker id="arr-d1-10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs>' +
          '<!-- A: p-T through O (isochoric -> WRONG for isobaric) -->' +
          '<g transform="translate(10,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="130" x2="135" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="130" x2="55" y2="100" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            '<line x1="55" y1="100" x2="112" y2="43" stroke="#ea580c" stroke-width="2.6"/>' +
            '<text x="12" y="20" font-size="13" font-style="italic" fill="#0f172a">p</text>' +
            '<text x="126" y="122" font-size="13" font-style="italic" fill="#0f172a">T</text>' +
            '<text x="11" y="143" font-size="12" fill="#0f172a">O</text>' +
            '<text x="72" y="156" font-size="13" font-weight="700" fill="#0f172a">A</text>' +
          '</g>' +
          '<!-- B: V-p vertical -->' +
          '<g transform="translate(168,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="130" x2="135" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="88" y1="130" x2="88" y2="102" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            '<line x1="88" y1="102" x2="88" y2="30" stroke="#ea580c" stroke-width="2.6"/>' +
            '<text x="12" y="20" font-size="13" font-style="italic" fill="#0f172a">V</text>' +
            '<text x="126" y="122" font-size="13" font-style="italic" fill="#0f172a">p</text>' +
            '<text x="11" y="143" font-size="12" fill="#0f172a">O</text>' +
            '<text x="72" y="156" font-size="13" font-weight="700" fill="#0f172a">B</text>' +
          '</g>' +
          '<!-- C: V-T through O -->' +
          '<g transform="translate(326,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="130" x2="135" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="130" x2="55" y2="95" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            '<line x1="55" y1="95" x2="108" y2="33" stroke="#ea580c" stroke-width="2.6"/>' +
            '<text x="12" y="20" font-size="13" font-style="italic" fill="#0f172a">V</text>' +
            '<text x="126" y="122" font-size="13" font-style="italic" fill="#0f172a">T</text>' +
            '<text x="11" y="143" font-size="12" fill="#0f172a">O</text>' +
            '<text x="72" y="156" font-size="13" font-weight="700" fill="#0f172a">C</text>' +
          '</g>' +
          '<!-- D: p-T horizontal -->' +
          '<g transform="translate(484,10)">' +
            '<line x1="25" y1="130" x2="25" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="130" x2="135" y2="130" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-d1-10)"/>' +
            '<line x1="25" y1="68" x2="55" y2="68" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            '<line x1="55" y1="68" x2="118" y2="68" stroke="#ea580c" stroke-width="2.6"/>' +
            '<text x="12" y="20" font-size="13" font-style="italic" fill="#0f172a">p</text>' +
            '<text x="126" y="122" font-size="13" font-style="italic" fill="#0f172a">T</text>' +
            '<text x="11" y="143" font-size="12" fill="#0f172a">O</text>' +
            '<text x="72" y="156" font-size="13" font-weight="700" fill="#0f172a">D</text>' +
          '</g>' +
        '</svg>',
      options: [
        { key: "A", text: "Đồ thị A." },
        { key: "B", text: "Đồ thị B." },
        { key: "C", text: "Đồ thị C." },
        { key: "D", text: "Đồ thị D." }
      ],
      answer: "A",
      explanation: {
        summary:
          "Trong quá trình đẳng áp, áp suất $p = \\text{const}$ và thể tích $V$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$.",
        steps:
          "- Hình B: $(V, p)$ vuông góc trục $Op$ $\\Rightarrow p = \\text{const}$ (đúng).<br/>- Hình C: $(V, T)$ đường thẳng kéo dài qua gốc $O$ $\\Rightarrow V/T = \\text{const}$ (đúng).<br/>- Hình D: $(p, T)$ vuông góc trục $Op$ $\\Rightarrow p = \\text{const}$ (đúng).<br/>- Hình A: $(p, T)$ đường thẳng kéo dài qua gốc $O$ $\\Rightarrow p/T = \\text{const}$, đây là quá trình <strong>đẳng tích</strong>, không phải đẳng áp!",
        analysis:
          "Chọn A. Đọc kỹ đề hỏi đồ thị <strong>sai</strong> và kiểm tra kỹ tên hai trục tọa độ ở mỗi hình."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt:
        "Phương trình trạng thái khí lí tưởng cho biết mối liên hệ giữa các đại lượng nào sau đây:",
      options: [
        { key: "A", text: "Nhiệt độ và áp suất." },
        { key: "B", text: "Nhiệt độ và thể tích." },
        { key: "C", text: "Thể tích và áp suất." },
        { key: "D", text: "Nhiệt độ, thể tích và áp suất." }
      ],
      answer: "D",
      explanation: {
        summary:
          "Phương trình trạng thái khí lí tưởng liên hệ đồng thời cả ba thông số trạng thái của khối khí.",
        steps:
          "$\\dfrac{pV}{T} = nR$ (hay $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$), biểu thị mối liên hệ giữa áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt:
        "Một bình chứa khí Oxygen có dung tích $10\\text{ lít}$ ở áp suất $250\\text{ kPa}$ và nhiệt độ là $27^\\circ\\text{C}$. Biết hằng số khí lí tưởng là $R = 8,31\\text{ J/(mol}\\cdot\\text{K)}$ và khối lượng mol của nguyên tử oxygen là $16\\text{ g/mol}$. Khối lượng khí oxi trong bình là:",
      options: [
        { key: "A", text: "$32,09\\text{ g}$." },
        { key: "B", text: "$16,04\\text{ g}$." },
        { key: "C", text: "$0,03\\text{ g}$." },
        { key: "D", text: "$356,55\\text{ g}$." }
      ],
      answer: "A",
      explanation: {
        summary:
          "$V = 10\\text{ lít} = 10^{-2}\\text{ m}^3$; $p = 250\\text{ kPa} = 2,5\\cdot 10^5\\text{ Pa}$; $T = 27 + 273 = 300\\text{ K}$. Khí Oxygen là phân tử $\\text{O}_2$ nên $M = 2 \\times 16 = 32\\text{ g/mol}$.",
        steps:
          "Áp dụng phương trình Clapeyron $pV = nRT = \\dfrac{m}{M}RT$:<br/>$$m = \\frac{pVM}{RT} = \\frac{2,5\\cdot 10^5 \\cdot 10^{-2} \\cdot 32}{8,31 \\cdot 300} = \\frac{80000}{2493} \\approx 32,09\\text{ g}.$$",
        analysis:
          "Chọn A. Bẫy rất hay gặp: đề cho khối lượng mol <em>nguyên tử</em> oxygen là $16\\text{ g/mol}$, nếu quên nhân đôi thành phân tử $\\text{O}_2$ ($32\\text{ g/mol}$) sẽ chọn nhầm B ($16,04\\text{ g}$)."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt:
        "Một xi-lanh chứa $150\\text{ cm}^3$ khí ở áp suất $2\\cdot 10^5\\text{ Pa}$. Pit-tông nén khí trong xi-lanh xuống còn $100\\text{ cm}^3$. Coi nhiệt độ không đổi.",
      statements: [
        {
          key: "a",
          text: "Quá trình biến đổi trạng thái của khí là quá trình đẳng nhiệt.",
          answer: true,
          explanation: "Đúng vì đề bài cho nhiệt độ của khối khí không đổi."
        },
        {
          key: "b",
          text: "Đường đẳng nhiệt trong hệ tọa độ $(V, T)$ là một đoạn thẳng song song với trục $OT$.",
          answer: false,
          explanation: "Sai. Vì $T = \\text{const}$ nên đường đẳng nhiệt trong hệ $(V, T)$ phải <strong>vuông góc</strong> với trục $OT$."
        },
        {
          key: "c",
          text: "Áp suất của khối khí ở trạng thái (1) lớn hơn áp suất của khối khí ở trạng thái (2).",
          answer: false,
          explanation: "Sai. Khi nén đẳng nhiệt, thể tích giảm ($V_2 < V_1$) nên áp suất tăng ($p_2 > p_1$)."
        },
        {
          key: "d",
          text: "Áp suất khí trong xi-lanh tăng $3\\cdot 10^5\\text{ Pa}$.",
          answer: false,
          explanation: "Sai. Áp suất sau khi nén là $p_2 = 3\\cdot 10^5\\text{ Pa}$, nên áp suất tăng <em>thêm</em> $\\Delta p = p_2 - p_1 = 10^5\\text{ Pa}$ (không phải tăng thêm $3\\cdot 10^5\\text{ Pa}$)."
        }
      ],
      explanation: {
        summary:
          "Quá trình nén đẳng nhiệt: $V_1 = 150\\text{ cm}^3$, $p_1 = 2\\cdot 10^5\\text{ Pa}$, $V_2 = 100\\text{ cm}^3$.",
        steps:
          "Áp dụng định luật Boyle: $p_1 V_1 = p_2 V_2 \\Rightarrow p_2 = p_1\\dfrac{V_1}{V_2} = 2\\cdot 10^5 \\cdot \\dfrac{150}{100} = 3\\cdot 10^5\\text{ Pa}$.<br/>Độ tăng áp suất: $\\Delta p = p_2 - p_1 = 3\\cdot 10^5 - 2\\cdot 10^5 = 10^5\\text{ Pa}$.",
        analysis:
          "Ý d) là bẫy ngôn từ kinh điển: phân biệt 'tăng đến $3\\cdot 10^5\\text{ Pa}$' với 'tăng (thêm) $3\\cdot 10^5\\text{ Pa}$'."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt:
        "Một thùng chứa có thể tích $1,65\\text{ lít}$ ban đầu được hút chân không, sau đó đổ đầy $21\\text{ g}$ khí $\\text{N}_2$. Biết $\\text{N}_2$ có khối lượng mol là $28\\text{ g/mol}$. Giả sử áp suất của chất khí đủ thấp để tuân theo định luật khí lí tưởng. Tốc độ căn quân phương của phân tử là $192\\text{ m/s}$.",
      statements: [
        {
          key: "a",
          text: "Các phân tử khí $\\text{N}_2$ không có vị trí cân bằng xác định nên chúng luôn chuyển động hỗn loạn không ngừng.",
          answer: true,
          explanation: "Đúng theo mô hình động học phân tử chất khí."
        },
        {
          key: "b",
          text: "Các phân tử chuyển động càng nhanh thì nhiệt độ càng thấp.",
          answer: false,
          explanation: "Sai. Các phân tử chuyển động càng nhanh thì động năng trung bình càng lớn, nhiệt độ chất khí càng cao."
        },
        {
          key: "c",
          text: "Số mol của lượng khí $\\text{N}_2$ có trong thùng chứa là $0,75\\text{ mol}$.",
          answer: true,
          explanation: "Đúng: $n = \\dfrac{m}{M} = \\dfrac{21}{28} = 0,75\\text{ mol}$."
        },
        {
          key: "d",
          text: "Áp suất của khí lên thành bình là $1,4\\cdot 10^5\\text{ Pa}$.",
          answer: false,
          explanation: "Sai: $p = \\dfrac{1}{3}\\dfrac{m}{V}v_{\\text{rms}}^2 = \\dfrac{1}{3}\\cdot\\dfrac{0,021}{1,65\\cdot 10^{-3}}\\cdot 192^2 \\approx 1,56\\cdot 10^5\\text{ Pa}$."
        }
      ],
      explanation: {
        summary:
          "$V = 1,65\\text{ lít} = 1,65\\cdot 10^{-3}\\text{ m}^3$; $m = 21\\text{ g} = 0,021\\text{ kg}$; $M = 28\\text{ g/mol}$; $v_{\\text{rms}} = \\sqrt{\\overline{v^2}} = 192\\text{ m/s}$.",
        steps:
          "- Số mol: $n = \\dfrac{21}{28} = 0,75\\text{ mol}$.<br/>- Áp suất khí theo mô hình động học phân tử:<br/>$$p = \\frac{1}{3}\\rho\\overline{v^2} = \\frac{1}{3}\\frac{m}{V}v_{\\text{rms}}^2 = \\frac{1}{3}\\cdot\\frac{0,021}{1,65\\cdot 10^{-3}}\\cdot 192^2 \\approx 1,56\\cdot 10^5\\text{ Pa}.$$",
        analysis:
          "Luôn đổi $m$ sang $\\text{kg}$ và $V$ sang $\\text{m}^3$ khi tính áp suất theo công thức $p = \\dfrac{1}{3}\\dfrac{m}{V}\\overline{v^2}$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt:
        "Nhiệt độ trung bình của nước ở thang nhiệt độ Celsius là $27^\\circ\\text{C}$. Ứng với thang nhiệt độ Kelvin, nhiệt độ của nước là bao nhiêu? (Làm tròn kết quả đến phần nguyên).",
      answer: 300,
      tolerance: 0.5,
      displayAnswer: "300",
      unit: "K",
      explanation: {
        summary: "Đổi nhiệt độ từ thang Celsius sang thang Kelvin với $t = 27^\\circ\\text{C}$.",
        steps: "$T(\\text{K}) = t(^\\circ\\text{C}) + 273 = 27 + 273 = 300\\text{ K}$ (hoặc $27 + 273,15 = 300,15 \\approx 300\\text{ K}$).",
        analysis: "Đáp số: 300."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt:
        "Cần cung cấp nhiệt lượng bao nhiêu $\\text{kJ}$ cho cục nước đá khối lượng $0,2\\text{ kg}$ ở $-20^\\circ\\text{C}$ chuyển hoàn toàn thành hơi nước ở $100^\\circ\\text{C}$? Cho biết nước đá có nhiệt nóng chảy riêng là $3,4\\cdot 10^5\\text{ J/kg}$ và nhiệt dung riêng là $2,09\\cdot 10^3\\text{ J/(kg}\\cdot\\text{K)}$; nước có nhiệt dung riêng là $4,18\\cdot 10^3\\text{ J/(kg}\\cdot\\text{K)}$ và nhiệt hoá hơi riêng là $2,3\\cdot 10^6\\text{ J/kg}$. (Làm tròn kết quả đến phần nguyên).",
      answer: 620,
      tolerance: 1,
      displayAnswer: "620",
      unit: "kJ",
      explanation: {
        summary:
          "Quá trình gồm 4 giai đoạn nối tiếp: tăng nhiệt độ đá ($-20^\\circ\\text{C} \\to 0^\\circ\\text{C}$), nóng chảy ở $0^\\circ\\text{C}$, tăng nhiệt độ nước ($0^\\circ\\text{C} \\to 100^\\circ\\text{C}$), hóa hơi hoàn toàn ở $100^\\circ\\text{C}$.",
        steps:
          "- $Q_1 = m c_{\\text{đá}}\\Delta t_1 = 0,2 \\cdot 2090 \\cdot [0 - (-20)] = 8360\\text{ J}$.<br/>- $Q_2 = m\\lambda = 0,2 \\cdot 3,4\\cdot 10^5 = 68000\\text{ J}$.<br/>- $Q_3 = m c_{\\text{nước}}\\Delta t_2 = 0,2 \\cdot 4180 \\cdot (100 - 0) = 83600\\text{ J}$.<br/>- $Q_4 = mL = 0,2 \\cdot 2,3\\cdot 10^6 = 460000\\text{ J}$.<br/>Tổng nhiệt lượng: $Q = Q_1 + Q_2 + Q_3 + Q_4 = 619960\\text{ J} = 619,96\\text{ kJ} \\approx 620\\text{ kJ}$.",
        analysis:
          "Đáp số: 620. Đừng bỏ sót giai đoạn làm nóng chảy ở $0^\\circ\\text{C}$ và nhớ đổi đơn vị từ $\\text{J}$ sang $\\text{kJ}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt:
        "Một khối khí có thể tích $10\\text{ lít}$ ở $27^\\circ\\text{C}$. Giữ cho áp suất của khối khí không thay đổi, phải tăng nhiệt độ của khối khí lên bao nhiêu độ C nữa để thể tích của nó là $12\\text{ lít}$?",
      answer: 60,
      tolerance: 0.2,
      displayAnswer: "60",
      unit: "°C",
      explanation: {
        summary:
          "Quá trình đẳng áp: $V_1 = 10\\text{ lít}$, $T_1 = 27 + 273 = 300\\text{ K}$, $V_2 = 12\\text{ lít}$.",
        steps:
          "Theo định luật Charles: $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\Rightarrow T_2 = 300 \\cdot \\dfrac{12}{10} = 360\\text{ K}$.<br/>Độ tăng nhiệt độ: $\\Delta t = \\Delta T = T_2 - T_1 = 360 - 300 = 60^\\circ\\text{C}$.",
        analysis:
          "Đáp số: 60. Bẫy thường gặp: điền $T_2 = 360$ hoặc $t_2 = 87^\\circ\\text{C}$ thay vì độ tăng nhiệt độ $\\Delta t$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt:
        "Khí oxygen đựng trong bình chứa và có nhiệt độ $77^\\circ\\text{C}$. Động năng trung bình của phân tử khí Oxygen bằng $x\\cdot 10^{-21}\\text{ J}$. Hãy tìm giá trị của $x$. (Làm tròn kết quả đến hàng phần chục). Biết hằng số Boltzmann là $k = 1,38\\cdot 10^{-23}\\text{ J/K}$.",
      answer: 7.2,
      tolerance: 0.06,
      displayAnswer: "7,2",
      unit: "",
      explanation: {
        summary:
          "Nhiệt độ tuyệt đối $T = 77 + 273 = 350\\text{ K}$; $k = 1,38\\cdot 10^{-23}\\text{ J/K}$.",
        steps:
          "Động năng tịnh tiến trung bình của một phân tử khí:<br/>$$\\overline{E_\\text{đ}} = \\frac{3}{2}kT = 1,5 \\cdot 1,38\\cdot 10^{-23} \\cdot 350 = 7,245\\cdot 10^{-21}\\text{ J}.$$<br/>Suy ra $x = 7,245 \\approx 7,2$.",
        analysis:
          "Đáp số: 7,2. Nhớ đổi nhiệt độ từ $^\\circ\\text{C}$ sang $\\text{K}$ trước khi thay vào công thức."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt:
        "Tính nhiệt lượng cần thiết để tăng nhiệt độ của một miếng nhôm có khối lượng $810\\text{ g}$ từ $20^\\circ\\text{C}$ đến $75^\\circ\\text{C}$. Biết nhiệt dung riêng của nhôm là $880\\text{ J/(kg}\\cdot\\text{K)}$.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Nhiệt lượng cần thiết $Q$",
          points: 1.0,
          isBonus: false,
          answer: 39204,
          tolerance: 10,
          displayAnswer: "39204",
          unit: "J"
        }
      ],
      explanation: {
        summary:
          "Tóm tắt: $m = 810\\text{ g} = 0,81\\text{ kg}$; $t_1 = 20^\\circ\\text{C}$; $t_2 = 75^\\circ\\text{C}$; $c = 880\\text{ J/(kg}\\cdot\\text{K)}$.",
        steps:
          "Nhiệt lượng cần cung cấp để làm nóng miếng nhôm:<br/>$$Q = m c (t_2 - t_1) = 0,81 \\cdot 880 \\cdot (75 - 20) = 0,81 \\cdot 880 \\cdot 55 = 39204\\text{ J}.$$",
        analysis:
          "Lưu ý đổi khối lượng $810\\text{ g} = 0,81\\text{ kg}$ cho đồng bộ với đơn vị của nhiệt dung riêng."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt:
        "Thể tích của một mẫu khí Helium tăng từ $50\\text{ lít}$ đến $125\\text{ lít}$ và nhiệt độ của nó giảm từ $800\\text{ K}$ đến $450\\text{ K}$. Nếu áp suất ban đầu là $2280\\text{ mmHg}$ thì áp suất cuối cùng của mẫu khí đó là bao nhiêu $\\text{mmHg}$?",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "Áp suất cuối cùng $p_2$",
          points: 1.0,
          isBonus: false,
          answer: 513,
          tolerance: 1,
          displayAnswer: "513",
          unit: "mmHg"
        }
      ],
      explanation: {
        summary:
          "Trạng thái 1: $p_1 = 2280\\text{ mmHg}$, $V_1 = 50\\text{ lít}$, $T_1 = 800\\text{ K}$. Trạng thái 2: $V_2 = 125\\text{ lít}$, $T_2 = 450\\text{ K}$.",
        steps:
          "Áp dụng phương trình trạng thái khí lí tưởng $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$:<br/>$$p_2 = p_1 \\cdot \\frac{V_1}{V_2} \\cdot \\frac{T_2}{T_1} = 2280 \\cdot \\frac{50}{125} \\cdot \\frac{450}{800} = 2280 \\cdot 0,4 \\cdot 0,5625 = 513\\text{ mmHg}.$$",
        analysis:
          "Vì phương trình trạng thái ở dạng tỉ số nên có thể giữ nguyên đơn vị lít cho $V$ và $\\text{mmHg}$ cho $p$, chỉ bắt buộc nhiệt độ phải ở đơn vị Kelvin."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt:
        "Một mol khí lí tưởng thực hiện chu trình $1 - 2 - 3 - 4$ như hình vẽ. Cho biết: $T_1 = T_2 = 360\\text{ K}$, $T_3 = T_4 = 180\\text{ K}$, $V_1 = 36\\text{ dm}^3$, $V_3 = 9\\text{ dm}^3$. Cho hằng số khí lí tưởng $R = 8,31\\text{ J/(mol}\\cdot\\text{K)}$. Tìm áp suất $p$ (tính theo đơn vị $\\text{kPa}$) ở các trạng thái $1, 2, 3$ và $4$.",
      svg:
        '<svg viewBox="0 0 360 250" width="100%" style="max-width:360px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><marker id="arr-d1-p4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs>' +
          '<line x1="55" y1="210" x2="55" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d1-p4)"/>' +
          '<line x1="55" y1="210" x2="325" y2="210" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d1-p4)"/>' +
          '<!-- Dashed extensions from O -->' +
          '<line x1="55" y1="210" x2="155" y2="130" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>' +
          '<line x1="55" y1="210" x2="155" y2="170" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>' +
          '<!-- Coordinate dashed lines -->' +
          '<line x1="55" y1="50" x2="255" y2="50" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<line x1="55" y1="170" x2="155" y2="170" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<line x1="155" y1="170" x2="155" y2="210" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<line x1="255" y1="130" x2="255" y2="210" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<!-- Cycle 1-2-3-4 -->' +
          '<polygon points="255,50 255,130 155,170 155,130" fill="rgba(234,88,12,0.08)" stroke="#ea580c" stroke-width="2.4"/>' +
          '<circle cx="255" cy="50" r="3.5" fill="#ea580c"/>' +
          '<circle cx="255" cy="130" r="3.5" fill="#ea580c"/>' +
          '<circle cx="155" cy="170" r="3.5" fill="#ea580c"/>' +
          '<circle cx="155" cy="130" r="3.5" fill="#ea580c"/>' +
          '<!-- Labels -->' +
          '<text x="30" y="20" font-size="13" font-weight="600" fill="#0f172a">V(dm³)</text>' +
          '<text x="300" y="200" font-size="13" font-weight="600" fill="#0f172a">T(K)</text>' +
          '<text x="38" y="226" font-size="13" fill="#0f172a">O</text>' +
          '<text x="30" y="55" font-size="13" fill="#0f172a">36</text>' +
          '<text x="38" y="175" font-size="13" fill="#0f172a">9</text>' +
          '<text x="142" y="228" font-size="13" fill="#0f172a">180</text>' +
          '<text x="242" y="228" font-size="13" fill="#0f172a">360</text>' +
          '<text x="252" y="40" font-size="13" font-weight="700" fill="#c2410c">(1)</text>' +
          '<text x="263" y="135" font-size="13" font-weight="700" fill="#c2410c">(2)</text>' +
          '<text x="160" y="185" font-size="13" font-weight="700" fill="#c2410c">(3)</text>' +
          '<text x="138" y="120" font-size="13" font-weight="700" fill="#c2410c">(4)</text>' +
        '</svg>',
      subQuestions: [
        {
          id: "p4-3-a",
          label: "Áp suất ở trạng thái 1 ($p_1$)",
          points: 0.25,
          isBonus: false,
          answer: 83.1,
          tolerance: 0.2,
          displayAnswer: "83,1",
          unit: "kPa"
        },
        {
          id: "p4-3-b",
          label: "Áp suất ở trạng thái 2 ($p_2$)",
          points: 0.25,
          isBonus: false,
          answer: 166.2,
          tolerance: 0.3,
          displayAnswer: "166,2",
          unit: "kPa"
        },
        {
          id: "p4-3-c",
          label: "Áp suất ở trạng thái 3 ($p_3$)",
          points: 0.25,
          isBonus: false,
          answer: 166.2,
          tolerance: 0.3,
          displayAnswer: "166,2",
          unit: "kPa"
        },
        {
          id: "p4-3-d",
          label: "Áp suất ở trạng thái 4 ($p_4$)",
          points: 0.25,
          isBonus: false,
          answer: 83.1,
          tolerance: 0.2,
          displayAnswer: "83,1",
          unit: "kPa"
        }
      ],
      explanation: {
        summary:
          "$n = 1\\text{ mol}$; $V_1 = 36\\text{ dm}^3 = 36\\cdot 10^{-3}\\text{ m}^3$; $V_3 = 9\\text{ dm}^3 = 9\\cdot 10^{-3}\\text{ m}^3$; $T_1 = T_2 = 360\\text{ K}$; $T_3 = T_4 = 180\\text{ K}$.",
        steps:
          "Từ đồ thị $(V, T)$ ta nhận diện các đẳng quá trình:<br/>- Đoạn $(4) - (1)$ và $(2) - (3)$ đều là đường thẳng kéo dài đi qua gốc tọa độ $O$ nên là các quá trình <strong>đẳng áp</strong>: $p_4 = p_1$ và $p_2 = p_3$.<br/>- Tại trạng thái (1): $p_1 = \\dfrac{nRT_1}{V_1} = \\dfrac{1 \\cdot 8,31 \\cdot 360}{36\\cdot 10^{-3}} = 83100\\text{ Pa} = 83,1\\text{ kPa} \\Rightarrow p_4 = p_1 = 83,1\\text{ kPa}$.<br/>- Tại trạng thái (3): $p_3 = \\dfrac{nRT_3}{V_3} = \\dfrac{1 \\cdot 8,31 \\cdot 180}{9\\cdot 10^{-3}} = 166200\\text{ Pa} = 166,2\\text{ kPa} \\Rightarrow p_2 = p_3 = 166,2\\text{ kPa}$.",
        analysis:
          "Nhớ đổi $1\\text{ dm}^3 = 1\\text{ lít} = 10^{-3}\\text{ m}^3$ và $1\\text{ kPa} = 10^3\\text{ Pa}$. Đường đẳng áp trên đồ thị $(V, T)$ có độ dốc càng nhỏ thì áp suất càng lớn ($p_2 = p_3 > p_1 = p_4$)."
      }
    }
  ]
};
