window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-03"] = {
  id: "ly12-de-03",
  grade: 12,
  title: "Đề 03 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 6 Đề PDF – Đề số 5",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $1\\text{ atm} \\approx 1{,}013\\cdot 10^5\\text{ Pa}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Kết luận nào dưới đây là <strong>không</strong> đúng với thể rắn?",
      options: [
        { key: "A", text: "Khoảng cách giữa các phân tử rất gần nhau (cỡ kích thước phân tử)." },
        { key: "B", text: "Các phân tử sắp xếp có trật tự." },
        { key: "C", text: "Các phân tử dao động quanh vị trí cân bằng cố định." },
        { key: "D", text: "Các phân tử dao động quanh vị trí cân bằng luôn thay đổi." }
      ],
      answer: "D",
      explanation: {
        summary: "Ở thể rắn, các phân tử ở rất gần nhau, lực liên kết mạnh, sắp xếp có trật tự và chỉ dao động quanh các vị trí cân bằng <em>cố định</em>.",
        steps: "Thể rắn: vị trí cân bằng cố định (A, B, C đúng).<br/>Thể lỏng: các phân tử dao động quanh vị trí cân bằng <em>luôn thay đổi</em> (nên chất lỏng chảy được) – đây là đặc điểm của thể lỏng, không phải thể rắn.",
        analysis: "Chọn <strong>D</strong>. Bẫy: đọc lướt dễ nhầm C và D vì chỉ khác nhau ở cụm \"cố định\" / \"luôn thay đổi\"."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Tìm phát biểu <strong>sai</strong>.",
      options: [
        { key: "A", text: "Nội năng là một dạng năng lượng nên có thể chuyển hóa thành các dạng năng lượng khác." },
        { key: "B", text: "Nội năng của một vật phụ thuộc vào nhiệt độ và thể tích của vật." },
        { key: "C", text: "Nội năng chính là nhiệt lượng của vật." },
        { key: "D", text: "Nội năng của vật có thể tăng hoặc giảm." }
      ],
      answer: "C",
      explanation: {
        summary: "Nội năng $U$ là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật – một hàm của trạng thái (phụ thuộc $T$ và $V$). Nhiệt lượng $Q$ chỉ là phần nội năng được <em>truyền</em> trong quá trình truyền nhiệt.",
        steps: "Động năng phân tử phụ thuộc nhiệt độ, thế năng tương tác phụ thuộc khoảng cách phân tử (thể tích) ⇒ B đúng.<br/>Nội năng thay đổi được bằng thực hiện công hoặc truyền nhiệt: $\\Delta U = A + Q$ ⇒ A, D đúng.<br/>Một vật không \"chứa\" nhiệt lượng; nhiệt lượng chỉ xuất hiện khi có quá trình truyền nhiệt ⇒ C sai.",
        analysis: "Chọn <strong>C</strong>. Cần phân biệt: nội năng là đại lượng trạng thái, còn nhiệt lượng và công là đại lượng quá trình."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Người ta cung cấp nhiệt lượng $25\\text{ J}$ cho một lượng khí trong xilanh đặt nằm ngang. Lượng khí nở ra đẩy pit-tông chuyển động trong xilanh được $10\\text{ cm}$. Tính độ biến thiên nội năng của lượng khí biết lực ma sát giữa pit-tông và xilanh có độ lớn $20\\text{ N}$ và coi chuyển động của pit-tông trong xilanh là đều.",
      options: [
        { key: "A", text: "$20\\text{ J}$." },
        { key: "B", text: "$27\\text{ J}$." },
        { key: "C", text: "$23\\text{ J}$." },
        { key: "D", text: "$25\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Pit-tông chuyển động đều nên lực đẩy của khí cân bằng với lực ma sát: $F = F_{ms} = 20\\text{ N}$. Khí nhận nhiệt ($Q = +25\\text{ J}$) và thực hiện công ($A < 0$).",
        steps: "Công khí thực hiện: $A' = F \\cdot s = 20 \\cdot 0{,}1 = 2\\text{ J}$ ⇒ công khí nhận: $A = -2\\text{ J}$.<br/>Định luật I nhiệt động lực học: $\\Delta U = Q + A = 25 - 2 = 23\\text{ J}$.",
        analysis: "Chọn <strong>C</strong>. Bẫy: quên đổi $10\\text{ cm} = 0{,}1\\text{ m}$; quên công của khí (chọn D $= 25\\text{ J}$); hoặc sai dấu, cộng thêm công (chọn B $= 27\\text{ J}$)."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Thang nhiệt độ Celsius dùng điểm nào làm mốc?",
      options: [
        { key: "A", text: "Chỉ lấy điểm đóng băng của nước." },
        { key: "B", text: "Chỉ lấy điểm sôi của nước." },
        { key: "C", text: "Điểm đóng băng của nước và điểm sôi của nước." },
        { key: "D", text: "Điểm không tuyệt đối của Kelvin." }
      ],
      answer: "C",
      explanation: {
        summary: "Thang Celsius dùng hai mốc cố định ở áp suất tiêu chuẩn: nhiệt độ nước đá đang tan ($0^\\circ\\text{C}$) và nhiệt độ nước đang sôi ($100^\\circ\\text{C}$); khoảng giữa chia thành $100$ phần.",
        steps: "Mốc dưới: $0^\\circ\\text{C}$ (điểm đóng băng). Mốc trên: $100^\\circ\\text{C}$ (điểm sôi). Mỗi độ chia $1^\\circ\\text{C}$ bằng $\\frac{1}{100}$ khoảng này.",
        analysis: "Chọn <strong>C</strong>. Điểm không tuyệt đối ($0\\text{ K}$) là mốc của thang Kelvin, không phải Celsius."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một khối chì có khối lượng $5\\text{ kg}$, nhiệt dung riêng là $130\\text{ J/kg.K}$. Sau khi nhận thêm $37{,}7\\text{ kJ}$ thì nhiệt độ của nó là $90^\\circ\\text{C}$. Hỏi nhiệt độ ban đầu của khối chì là bao nhiêu?",
      options: [
        { key: "A", text: "$32^\\circ\\text{C}$." },
        { key: "B", text: "$30^\\circ\\text{C}$." },
        { key: "C", text: "$45^\\circ\\text{C}$." },
        { key: "D", text: "$50^\\circ\\text{C}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Khối chì nhận nhiệt và nóng lên (không chuyển thể): $Q = mc\\Delta t$ với $Q = 37\\,700\\text{ J}$.",
        steps: "$\\Delta t = \\frac{Q}{mc} = \\frac{37\\,700}{5 \\cdot 130} = \\frac{37\\,700}{650} = 58^\\circ\\text{C}$.<br/>Nhiệt độ ban đầu: $t_1 = t_2 - \\Delta t = 90 - 58 = 32^\\circ\\text{C}$.",
        analysis: "Chọn <strong>A</strong>. Lưu ý đổi $37{,}7\\text{ kJ} = 37\\,700\\text{ J}$ và nhớ trừ $\\Delta t$ khỏi nhiệt độ cuối (không lấy $\\Delta t = 58$ làm đáp số)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Khi nhiệt độ trong một bình tăng cao, áp suất của khối khí trong bình cũng tăng lên vì",
      options: [
        { key: "A", text: "phân tử va chạm với nhau nhiều hơn." },
        { key: "B", text: "số lượng phân tử tăng." },
        { key: "C", text: "phân tử khí chuyển động nhanh hơn." },
        { key: "D", text: "khoảng cách giữa các phân tử tăng." }
      ],
      answer: "C",
      explanation: {
        summary: "Áp suất khí do các phân tử va chạm vào thành bình. Nhiệt độ càng cao, phân tử chuyển động càng nhanh nên va chạm vào thành bình mạnh hơn và thường xuyên hơn.",
        steps: "$p = \\frac{2}{3}\\mu \\overline{E}_\\text{đ}$, với $\\overline{E}_\\text{đ} = \\frac{3}{2}kT$ ⇒ $p = \\mu k T$. Bình kín: $\\mu$ không đổi, $T$ tăng ⇒ $p$ tăng.",
        analysis: "Chọn <strong>C</strong>. Số phân tử (B) và khoảng cách phân tử (D) không đổi trong bình kín; va chạm giữa các phân tử với nhau (A) không tạo ra áp suất lên thành bình."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Phát biểu nào sau đây là đúng khi nói về chất khí?",
      options: [
        { key: "A", text: "Lực tương tác giữa các nguyên tử, phân tử là rất yếu." },
        { key: "B", text: "Chất khí luôn chiếm toàn bộ thể tích bình chứa và dễ nén." },
        { key: "C", text: "Chất khí không có hình dạng và thể tích riêng." },
        { key: "D", text: "Các phát biểu A, B, C đều đúng." }
      ],
      answer: "D",
      explanation: {
        summary: "Ở thể khí, khoảng cách giữa các phân tử rất lớn so với kích thước của chúng nên lực tương tác rất yếu; các phân tử chuyển động hỗn loạn tự do.",
        steps: "Lực tương tác yếu ⇒ A đúng.<br/>Phân tử chuyển động tự do về mọi phía ⇒ khí chiếm toàn bộ bình chứa; khoảng cách lớn ⇒ dễ nén ⇒ B đúng.<br/>Do đó khí không có hình dạng và thể tích riêng ⇒ C đúng.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong hệ tọa độ $(p, V)$, đường biểu diễn nào sau đây là đường đẳng nhiệt?",
      options: [
        { key: "A", text: "Đường hypebol." },
        { key: "B", text: "Đường thẳng kéo dài qua gốc tọa độ." },
        { key: "C", text: "Đường thẳng không đi qua gốc tọa độ." },
        { key: "D", text: "Đường thẳng cắt trục $p$ tại điểm $p = p_0$." }
      ],
      answer: "A",
      explanation: {
        summary: "Định luật Boyle: $pV = \\text{const}$ ⇒ $p = \\frac{\\text{const}}{V}$, đây là hàm tỉ lệ nghịch.",
        steps: "Đồ thị $p = \\frac{C}{V}$ trong hệ $(p, V)$ là một nhánh hypebol.",
        analysis: "Chọn <strong>A</strong>. Đường thẳng kéo dài qua gốc tọa độ là đường đẳng tích trong hệ $(p, T)$ hoặc đẳng áp trong hệ $(V, T)$."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Quá trình biến đổi trạng thái trong đó áp suất được giữ không đổi gọi là quá trình",
      options: [
        { key: "A", text: "đẳng nhiệt." },
        { key: "B", text: "đẳng tích." },
        { key: "C", text: "đẳng áp." },
        { key: "D", text: "đoạn nhiệt." }
      ],
      answer: "C",
      explanation: {
        summary: "Tên gọi các đẳng quá trình theo thông số được giữ không đổi: đẳng nhiệt ($T$), đẳng tích ($V$), đẳng áp ($p$).",
        steps: "$p = \\text{const}$ ⇒ quá trình đẳng áp, tuân theo định luật Charles $\\frac{V}{T} = \\text{const}$.",
        analysis: "Chọn <strong>C</strong>. Quá trình đoạn nhiệt là quá trình không trao đổi nhiệt với bên ngoài ($Q = 0$)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Khi tăng nhiệt độ của một lượng khí xác định từ $32^\\circ\\text{C}$ lên $117^\\circ\\text{C}$ và giữ áp suất không đổi thì thể tích tăng thêm $1{,}7\\text{ lít}$. Thể tích ban đầu của lượng khí bằng",
      options: [
        { key: "A", text: "$6{,}1\\text{ lít}$." },
        { key: "B", text: "$7{,}8\\text{ lít}$." },
        { key: "C", text: "$3{,}4\\text{ lít}$." },
        { key: "D", text: "$5{,}2\\text{ lít}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Quá trình đẳng áp: $\\frac{V}{T} = \\text{const}$, phải dùng nhiệt độ tuyệt đối $T_1 = 32 + 273 = 305\\text{ K}$, $T_2 = 117 + 273 = 390\\text{ K}$.",
        steps: "Từ $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ suy ra $\\frac{\\Delta V}{V_1} = \\frac{\\Delta T}{T_1}$.<br/>$V_1 = \\Delta V \\cdot \\frac{T_1}{\\Delta T} = 1{,}7 \\cdot \\frac{305}{390 - 305} = 1{,}7 \\cdot \\frac{305}{85} = 6{,}1\\text{ lít}$.<br/>Kiểm tra: $V_2 = 6{,}1 + 1{,}7 = 7{,}8\\text{ lít}$ và $\\frac{7{,}8}{6{,}1} = \\frac{390}{305} \\approx 1{,}279$ ✓.",
        analysis: "Chọn <strong>A</strong>. Bẫy: B ($7{,}8\\text{ lít}$) là thể tích <em>sau</em> khi nung; dùng nhiệt độ Celsius thay cho Kelvin sẽ cho kết quả sai hoàn toàn."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Đại lượng nào sau đây <strong>không</strong> phải là thông số trạng thái của lượng khí?",
      options: [
        { key: "A", text: "thể tích." },
        { key: "B", text: "áp suất." },
        { key: "C", text: "nhiệt độ." },
        { key: "D", text: "khối lượng." }
      ],
      answer: "D",
      explanation: {
        summary: "Trạng thái của một lượng khí xác định được mô tả bởi ba thông số trạng thái: áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$.",
        steps: "Khối lượng $m$ (hay số mol $n$) xác định \"lượng khí\" đang xét, không phải thông số trạng thái.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một cái bơm chứa $100\\text{ cm}^3$ không khí ở nhiệt độ $27^\\circ\\text{C}$ và áp suất $10^5\\text{ Pa}$. Khi không khí bị nén xuống còn $20\\text{ cm}^3$ và nhiệt độ tăng lên tới $327^\\circ\\text{C}$ thì áp suất của không khí trong bơm bằng",
      options: [
        { key: "A", text: "$7\\cdot 10^5\\text{ Pa}$." },
        { key: "B", text: "$8\\cdot 10^5\\text{ Pa}$." },
        { key: "C", text: "$9\\cdot 10^5\\text{ Pa}$." },
        { key: "D", text: "$10\\cdot 10^5\\text{ Pa}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Lượng khí xác định thay đổi cả ba thông số ⇒ dùng phương trình trạng thái $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ với $T_1 = 300\\text{ K}$, $T_2 = 600\\text{ K}$.",
        steps: "$p_2 = p_1 \\cdot \\frac{V_1}{V_2} \\cdot \\frac{T_2}{T_1} = 10^5 \\cdot \\frac{100}{20} \\cdot \\frac{600}{300} = 10^5 \\cdot 5 \\cdot 2 = 10\\cdot 10^5\\text{ Pa}$.",
        analysis: "Chọn <strong>D</strong>. Bẫy: chỉ tính nén đẳng nhiệt ($5\\cdot 10^5\\text{ Pa}$) mà quên ảnh hưởng của nhiệt độ, hoặc dùng tỉ số $\\frac{327}{27}$ theo độ C. Thể tích chỉ cần cùng đơn vị nên không phải đổi $\\text{cm}^3$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một khối khí khi đặt ở điều kiện tiêu chuẩn (trạng thái A). Nén khí và giữ nhiệt độ không đổi đến trạng thái B. Đồ thị áp suất theo thể tích được biểu diễn như hình vẽ:",
      svg: '<svg viewBox="0 0 360 240" width="360" height="240" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-l12d3-ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-l12d3-cv" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker></defs><line x1="60" y1="200" x2="335" y2="200" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-l12d3-ax1)"/><line x1="60" y1="200" x2="60" y2="30" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-l12d3-ax1)"/><text x="66" y="28" fill="#0f172a" font-weight="600">p (atm)</text><text x="318" y="220" fill="#0f172a" font-weight="600">V (l)</text><text x="48" y="216" fill="#334155">O</text><line x1="60" y1="80" x2="172" y2="80" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="140" x2="284" y2="140" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="172" y1="80" x2="172" y2="200" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="284" y1="140" x2="284" y2="200" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="8" y="84" fill="#0f172a">p₁ = 2</text><text x="8" y="144" fill="#0f172a">p₀ = 1</text><text x="160" y="216" fill="#0f172a">V₁</text><text x="272" y="216" fill="#0f172a">V₀</text><text x="155" y="232" fill="#334155">1,12</text><text x="267" y="232" fill="#334155">2,24</text><polyline points="284,140 270,136 250,129.3 230,120.9 210,110.4 190,96.6 172,80" fill="none" stroke="#1d4ed8" stroke-width="2.4"/><line x1="232" y1="121.8" x2="226" y2="119" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-l12d3-cv)"/><circle cx="284" cy="140" r="4" fill="#1e3a8a"/><circle cx="172" cy="80" r="4" fill="#1e3a8a"/><text x="292" y="136" fill="#0f172a" font-weight="700">A</text><text x="178" y="72" fill="#0f172a" font-weight="700">B</text></svg>',
      statements: [
        {
          key: "a",
          text: "Đường biểu diễn quá trình nén đẳng nhiệt là một cung hypebol AB.",
          answer: true,
          explanation: "Quá trình đẳng nhiệt: $pV = \\text{const}$ ⇒ đồ thị trong hệ $(p, V)$ là một cung hypebol nối A và B."
        },
        {
          key: "b",
          text: "Số mol của khối khí ở điều kiện tiêu chuẩn là $0{,}1\\text{ mol}$.",
          answer: true,
          explanation: "Ở đktc, $1\\text{ mol}$ khí chiếm $22{,}4\\text{ lít}$ ⇒ $n = \\frac{V_0}{22{,}4} = \\frac{2{,}24}{22{,}4} = 0{,}1\\text{ mol}$."
        },
        {
          key: "c",
          text: "Thể tích khí ở trạng thái B là $1{,}12\\text{ lít}$.",
          answer: true,
          explanation: "Theo Boyle: $V_1 = \\frac{p_0V_0}{p_1} = \\frac{1 \\cdot 2{,}24}{2} = 1{,}12\\text{ lít}$ (khớp với đồ thị)."
        },
        {
          key: "d",
          text: "Khi thể tích của khối khí là $1{,}4\\text{ lít}$ thì áp suất là $1{,}5\\text{ atm}$.",
          answer: false,
          explanation: "$p = \\frac{p_0V_0}{V} = \\frac{1 \\cdot 2{,}24}{1{,}4} = 1{,}6\\text{ atm} \\neq 1{,}5\\text{ atm}$."
        }
      ],
      explanation: {
        summary: "Trạng thái A ở đktc: $p_0 = 1\\text{ atm}$, $V_0 = 2{,}24\\text{ lít}$, $T_0 = 273\\text{ K}$. Nén đẳng nhiệt đến B: $p_1 = 2\\text{ atm}$. Mọi điểm trên cung AB thỏa $pV = p_0V_0 = 2{,}24\\text{ atm.lít}$.",
        steps: "1. Số mol: $n = \\frac{2{,}24}{22{,}4} = 0{,}1\\text{ mol}$.<br/>2. Trạng thái B: $V_1 = \\frac{2{,}24}{2} = 1{,}12\\text{ lít}$.<br/>3. Tại $V = 1{,}4\\text{ lít}$: $p = \\frac{2{,}24}{1{,}4} = 1{,}6\\text{ atm}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Đúng – d) Sai</strong>. Bẫy ở ý d): nội suy tuyến tính giữa A và B (coi đồ thị là đoạn thẳng) sẽ ra giá trị sai; phải dùng $pV = \\text{const}$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Áp suất của khí lí tưởng là $2{,}00\\text{ MPa}$, số phân tử khí trong $1{,}00\\text{ cm}^3$ là $4{,}84\\cdot 10^{20}$.",
      statements: [
        {
          key: "a",
          text: "Nhiệt độ của khí là $299\\text{ K}$.",
          answer: true,
          explanation: "$T = \\frac{p}{\\mu k} = \\frac{2\\cdot 10^6}{4{,}84\\cdot 10^{26} \\cdot 1{,}38\\cdot 10^{-23}} = \\frac{2\\cdot 10^6}{6\\,679{,}2} \\approx 299\\text{ K}$."
        },
        {
          key: "b",
          text: "Nếu nhiệt độ tăng gấp đôi thì tốc độ của các phân tử khí cũng tăng gấp đôi.",
          answer: false,
          explanation: "$\\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}kT$ ⇒ $v_{rms} = \\sqrt{\\frac{3kT}{m}} \\propto \\sqrt{T}$. $T$ tăng gấp đôi thì tốc độ chỉ tăng $\\sqrt{2} \\approx 1{,}41$ lần."
        },
        {
          key: "c",
          text: "Mật độ phân tử của khí lí tưởng là $4{,}84\\cdot 10^{26}$ phân tử/$\\text{m}^3$.",
          answer: true,
          explanation: "$1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$ ⇒ $\\mu = \\frac{4{,}84\\cdot 10^{20}}{10^{-6}} = 4{,}84\\cdot 10^{26}\\text{ m}^{-3}$."
        },
        {
          key: "d",
          text: "Động năng trung bình của phân tử khí là $8{,}26\\cdot 10^{-21}\\text{ J}$.",
          answer: false,
          explanation: "$p = \\frac{2}{3}\\mu\\overline{E}_\\text{đ}$ ⇒ $\\overline{E}_\\text{đ} = \\frac{3p}{2\\mu} = \\frac{3 \\cdot 2\\cdot 10^6}{2 \\cdot 4{,}84\\cdot 10^{26}} \\approx 6{,}20\\cdot 10^{-21}\\text{ J} \\neq 8{,}26\\cdot 10^{-21}\\text{ J}$."
        }
      ],
      explanation: {
        summary: "Dùng các hệ thức của thuyết động học phân tử: $p = \\mu k T$, $p = \\frac{2}{3}\\mu\\overline{E}_\\text{đ}$, $\\overline{E}_\\text{đ} = \\frac{3}{2}kT$, trong đó mật độ phân tử $\\mu$ phải tính theo $\\text{m}^{-3}$.",
        steps: "1. Đổi đơn vị: $\\mu = 4{,}84\\cdot 10^{20} / 10^{-6} = 4{,}84\\cdot 10^{26}\\text{ m}^{-3}$.<br/>2. Nhiệt độ: $T = \\frac{p}{\\mu k} = \\frac{2\\cdot 10^6}{4{,}84\\cdot 10^{26}\\cdot 1{,}38\\cdot 10^{-23}} \\approx 299{,}4\\text{ K}$.<br/>3. Động năng trung bình: $\\overline{E}_\\text{đ} = \\frac{3}{2}kT = \\frac{3p}{2\\mu} \\approx 6{,}20\\cdot 10^{-21}\\text{ J}$.<br/>4. Tốc độ căn quân phương $v_{rms} \\propto \\sqrt{T}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Sai – c) Đúng – d) Sai</strong>. Bẫy ở ý d): giá trị $8{,}26\\cdot 10^{-21}\\text{ J} = \\frac{2p}{\\mu}$ là do nhầm hệ số $\\frac{2}{3}$ thành $\\frac{1}{2}$. Ở ý b) nhớ tốc độ tỉ lệ với căn bậc hai của $T$, động năng mới tỉ lệ với $T$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một vật được làm lạnh từ $100^\\circ\\text{C}$ xuống $12^\\circ\\text{C}$. Hỏi nhiệt độ của vật theo thang Kelvin giảm đi bao nhiêu độ?",
      answer: 88,
      tolerance: 0,
      displayAnswer: "88",
      unit: "K",
      explanation: {
        summary: "Một độ chia trên thang Celsius bằng một độ chia trên thang Kelvin nên độ biến thiên nhiệt độ như nhau ở hai thang.",
        steps: "$\\Delta T = \\Delta t = 100 - 12 = 88\\text{ K}$.<br/>(Kiểm tra: $T_1 = 373\\text{ K}$, $T_2 = 285\\text{ K}$, $373 - 285 = 88\\text{ K}$.)",
        analysis: "Đáp số: <strong>88</strong>. Không cộng $273$ vào hiệu nhiệt độ."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Nhiệt lượng cần cung cấp để làm hoá hơi $200\\text{ g}$ nước ở $100^\\circ\\text{C}$ là bao nhiêu $\\text{kJ}$? Cho biết nhiệt hoá hơi riêng của nước là $2{,}45\\cdot 10^6\\text{ J/kg}$.",
      answer: 490,
      tolerance: 0,
      displayAnswer: "490",
      unit: "kJ",
      explanation: {
        summary: "Nước đã ở nhiệt độ sôi $100^\\circ\\text{C}$ nên chỉ cần cung cấp nhiệt hóa hơi: $Q = mL$.",
        steps: "$Q = mL = 0{,}2 \\cdot 2{,}45\\cdot 10^6 = 490\\,000\\text{ J} = 490\\text{ kJ}$.",
        analysis: "Đáp số: <strong>490</strong>. Đổi $200\\text{ g} = 0{,}2\\text{ kg}$; không cần tính nhiệt lượng làm nóng vì nước đã ở $100^\\circ\\text{C}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một mol khí ở điều kiện tiêu chuẩn (nhiệt độ $0^\\circ\\text{C}$ và áp suất $1\\text{ atm}$) có thể tích bằng $22{,}4\\text{ lít}$. Thể tích của một mol khí đó ở nhiệt độ $25^\\circ\\text{C}$ và áp suất $1\\text{ atm}$ bằng bao nhiêu lít? (làm tròn lấy 01 chữ số sau dấu phẩy)",
      answer: 24.5,
      tolerance: 0.05,
      displayAnswer: "24,5",
      unit: "lít",
      explanation: {
        summary: "Áp suất không đổi ($1\\text{ atm}$) ⇒ quá trình đẳng áp, áp dụng định luật Charles với $T_1 = 273\\text{ K}$, $T_2 = 25 + 273 = 298\\text{ K}$.",
        steps: "$V_2 = V_1 \\cdot \\frac{T_2}{T_1} = 22{,}4 \\cdot \\frac{298}{273} \\approx 24{,}45\\text{ lít} \\approx 24{,}5\\text{ lít}$.",
        analysis: "Đáp số: <strong>24,5</strong>. Bẫy: dùng tỉ số độ C ($\\frac{25}{0}$ vô nghĩa) hoặc làm tròn sớm."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình đựng $2\\text{ g}$ khí hêli có thể tích $5\\text{ lít}$ và nhiệt độ ở $27^\\circ\\text{C}$. Áp suất khí trong bình là $x\\cdot 10^5\\text{ (N/m}^2\\text{)}$. Giá trị của $x$ bằng bao nhiêu? (làm tròn đến hàng phần trăm)",
      answer: 2.49,
      tolerance: 0.02,
      displayAnswer: "2,49",
      unit: "",
      explanation: {
        summary: "Phương trình Clapeyron $pV = \\frac{m}{M}RT$ với $m = 2\\text{ g}$, $M_{He} = 4\\text{ g/mol}$, $V = 5\\cdot 10^{-3}\\text{ m}^3$, $T = 300\\text{ K}$.",
        steps: "Số mol: $n = \\frac{2}{4} = 0{,}5\\text{ mol}$.<br/>$p = \\frac{nRT}{V} = \\frac{0{,}5 \\cdot 8{,}31 \\cdot 300}{5\\cdot 10^{-3}} = \\frac{1\\,246{,}5}{5\\cdot 10^{-3}} = 249\\,300\\text{ Pa} \\approx 2{,}49\\cdot 10^5\\text{ Pa}$.",
        analysis: "Đáp số: <strong>2,49</strong>. Bẫy: quên đổi $5\\text{ lít} = 5\\cdot 10^{-3}\\text{ m}^3$, dùng $t = 27$ thay vì $T = 300\\text{ K}$, hoặc lấy $M = 2\\text{ g/mol}$ (hêli là khí đơn nguyên tử, $M = 4\\text{ g/mol}$)."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Tính nhiệt lượng (theo đơn vị $\\text{kJ}$) cần cung cấp để làm nóng chảy hoàn toàn $1500\\text{ g}$ nước đá. Biết nhiệt nóng chảy riêng của nước đá là $3{,}34\\cdot 10^5\\text{ J/kg}$.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Nhiệt lượng cần cung cấp $Q$",
          answer: 501,
          tolerance: 0,
          displayAnswer: "501",
          unit: "kJ",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Nước đá (coi ở $0^\\circ\\text{C}$) chỉ cần nhận nhiệt nóng chảy: $Q = m\\lambda$ với $m = 1{,}5\\text{ kg}$, $\\lambda = 3{,}34\\cdot 10^5\\text{ J/kg}$.",
        steps: "$Q = m\\lambda = 1{,}5 \\cdot 3{,}34\\cdot 10^5 = 501\\,000\\text{ J} = 501\\text{ kJ}$.",
        analysis: "Đáp số: <strong>501 kJ</strong>. Nhớ đổi $1500\\text{ g} = 1{,}5\\text{ kg}$ và chia $1\\,000$ để ra $\\text{kJ}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí ở áp suất $2\\text{ atm}$, nhiệt độ $27^\\circ\\text{C}$ chiếm thể tích là $8\\text{ lít}$. Biến đổi đẳng tích lượng khí đến nhiệt độ $177^\\circ\\text{C}$. Sau đó tiếp tục biến đổi đẳng áp lượng khí trên từ nhiệt độ $177^\\circ\\text{C}$ để tăng thêm $150^\\circ\\text{C}$. Tính áp suất $p_2$ và thể tích $V_3$?",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "a) Tính áp suất $p_2$.",
          answer: 3,
          tolerance: 0,
          displayAnswer: "3",
          unit: "atm",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2-b",
          label: "b) Tính thể tích $V_3$ (nhập phân số hoặc làm tròn đến 2 chữ số thập phân).",
          answer: 10.6667,
          tolerance: 0.05,
          displayAnswer: "32/3 ≈ 10,67",
          accepted: ["32/3", "10.67", "10,67", "10.7", "10,7"],
          unit: "lít",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Trạng thái (1): $p_1 = 2\\text{ atm}$, $V_1 = 8\\text{ lít}$, $T_1 = 300\\text{ K}$. (1)→(2) đẳng tích đến $T_2 = 177 + 273 = 450\\text{ K}$. (2)→(3) đẳng áp, nhiệt độ <em>tăng thêm</em> $150^\\circ\\text{C}$ ⇒ $T_3 = 450 + 150 = 600\\text{ K}$.",
        steps: "<strong>a)</strong> Đẳng tích: $\\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\Rightarrow p_2 = p_1 \\cdot \\frac{T_2}{T_1} = 2 \\cdot \\frac{450}{300} = 3\\text{ atm}$.<br/><strong>b)</strong> Đẳng áp ($p_3 = p_2 = 3\\text{ atm}$, $V_2 = V_1 = 8\\text{ lít}$): $\\frac{V_2}{T_2} = \\frac{V_3}{T_3} \\Rightarrow V_3 = 8 \\cdot \\frac{600}{450} = \\frac{32}{3} \\approx 10{,}67\\text{ lít}$.",
        analysis: "Bẫy ở ý b): \"tăng thêm $150^\\circ\\text{C}$\" nghĩa là $\\Delta T = 150\\text{ K}$, nên $T_3 = 600\\text{ K}$ chứ không phải $T_3 = 150 + 273 = 423\\text{ K}$. Đồng thời nhớ $V_2 = V_1$ vì (1)→(2) là đẳng tích."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí thực hiện chu trình biến đổi như đồ thị của hình bên. Cho biết $t_1 = 27^\\circ\\text{C}$; $V_1 = 5\\text{ lít}$, $t_3 = 127^\\circ\\text{C}$, $V_3 = 6\\text{ lít}$. Ở điều kiện chuẩn, khí có $V_0 = 8{,}19\\text{ lít}$ và áp suất $p_0 = 1\\text{ atm}$ và nhiệt độ $T_0 = 273\\text{ K}$. Tính áp suất ở trạng thái (1) và (3)?",
      svg: '<svg viewBox="0 0 430 260" width="430" height="260" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-l12d3-ax3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-l12d3-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/></marker></defs><line x1="50" y1="220" x2="410" y2="220" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-l12d3-ax3)"/><line x1="50" y1="220" x2="50" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-l12d3-ax3)"/><text x="58" y="22" fill="#0f172a" font-weight="600">V (lít)</text><text x="400" y="242" fill="#0f172a" font-weight="600">T (K)</text><text x="36" y="236" fill="#334155">O</text><line x1="50" y1="220" x2="290" y2="80" stroke="#f59e0b" stroke-dasharray="4,4"/><line x1="50" y1="220" x2="317" y2="80" stroke="#f59e0b" stroke-dasharray="4,4"/><line x1="50" y1="80" x2="290" y2="80" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="50" y1="52" x2="338" y2="52" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="290" y1="80" x2="290" y2="220" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="317" y1="80" x2="317" y2="220" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="370" y1="52" x2="370" y2="220" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="18" y="84" fill="#0f172a">V₁ = 5</text><text x="18" y="56" fill="#0f172a">V₃ = 6</text><text x="282" y="236" fill="#0f172a">T₁</text><text x="310" y="236" fill="#0f172a">T₂</text><text x="362" y="236" fill="#0f172a">T₃</text><text x="268" y="252" fill="#334155" font-size="11">300</text><text x="356" y="252" fill="#334155" font-size="11">400</text><line x1="290" y1="80" x2="306" y2="80" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arr-l12d3-cy)"/><line x1="306" y1="80" x2="317" y2="80" stroke="#ea580c" stroke-width="2.4"/><line x1="317" y1="80" x2="346" y2="64.7" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arr-l12d3-cy)"/><line x1="346" y1="64.7" x2="370" y2="52" stroke="#ea580c" stroke-width="2.4"/><line x1="370" y1="52" x2="351" y2="52" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arr-l12d3-cy)"/><line x1="351" y1="52" x2="338" y2="52" stroke="#ea580c" stroke-width="2.4"/><line x1="338" y1="52" x2="311" y2="67.75" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arr-l12d3-cy)"/><line x1="311" y1="67.75" x2="290" y2="80" stroke="#ea580c" stroke-width="2.4"/><circle cx="290" cy="80" r="3.5" fill="#9a3412"/><circle cx="317" cy="80" r="3.5" fill="#9a3412"/><circle cx="370" cy="52" r="3.5" fill="#9a3412"/><circle cx="338" cy="52" r="3.5" fill="#9a3412"/><text x="262" y="74" fill="#0f172a" font-weight="700">(1)</text><text x="314" y="98" fill="#0f172a" font-weight="700">(2)</text><text x="376" y="50" fill="#0f172a" font-weight="700">(3)</text><text x="322" y="42" fill="#0f172a" font-weight="700">(4)</text></svg>',
      subQuestions: [
        {
          id: "p4-3-a",
          label: "a) Tính áp suất ở trạng thái (1) ($p_1$).",
          answer: 1.8,
          tolerance: 0.02,
          displayAnswer: "1,8",
          unit: "atm",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-3-b",
          label: "b) Tính áp suất ở trạng thái (3) ($p_3$).",
          answer: 2,
          tolerance: 0.02,
          displayAnswer: "2",
          unit: "atm",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đồ thị $V - T$: các đoạn (2)→(3) và (4)→(1) có đường kéo dài đi qua gốc O nên là đẳng áp; (1)→(2) và (3)→(4) là đẳng tích. Lượng khí xác định nên $\\frac{pV}{T} = \\frac{p_0V_0}{T_0} = \\frac{1 \\cdot 8{,}19}{273} = 0{,}03\\text{ atm.lít/K}$ cho mọi trạng thái.",
        steps: "<strong>a)</strong> Trạng thái (1): $T_1 = 27 + 273 = 300\\text{ K}$, $V_1 = 5\\text{ lít}$.<br/>$p_1 = \\frac{p_0V_0}{T_0} \\cdot \\frac{T_1}{V_1} = \\frac{1 \\cdot 8{,}19 \\cdot 300}{273 \\cdot 5} = \\frac{2\\,457}{1\\,365} = 1{,}8\\text{ atm}$.<br/><strong>b)</strong> Trạng thái (3): $T_3 = 127 + 273 = 400\\text{ K}$, $V_3 = 6\\text{ lít}$.<br/>$p_3 = \\frac{1 \\cdot 8{,}19 \\cdot 400}{273 \\cdot 6} = \\frac{3\\,276}{1\\,638} = 2\\text{ atm}$.<br/><em>Mở rộng:</em> $p_2 = p_3 = 2\\text{ atm}$ ⇒ $T_2 = T_3 \\cdot \\frac{V_1}{V_3} = 400 \\cdot \\frac{5}{6} \\approx 333{,}3\\text{ K}$; $p_4 = p_1 = 1{,}8\\text{ atm}$ ⇒ $T_4 = T_1 \\cdot \\frac{V_3}{V_1} = 300 \\cdot \\frac{6}{5} = 360\\text{ K}$.",
        analysis: "Đáp số: <strong>$p_1 = 1{,}8\\text{ atm}$; $p_3 = 2\\text{ atm}$</strong>. Bẫy: dùng nhiệt độ Celsius; hoặc đọc nhầm đồ thị $V - T$ như đồ thị $p - V$. Trong hệ $V - T$, đường đẳng áp có độ dốc càng lớn thì áp suất càng nhỏ ($V = \\frac{nR}{p}T$), phù hợp với $p_1 < p_3$."
      }
    }
  ]
};
