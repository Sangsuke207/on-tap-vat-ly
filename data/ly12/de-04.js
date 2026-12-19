window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-04"] = {
  id: "ly12-de-04",
  grade: 12,
  title: "Đề 04 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 6 Đề PDF – Đề số 1",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$. Ở điều kiện tiêu chuẩn, $1\\text{ mol}$ khí chiếm thể tích $22{,}4\\text{ lít}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Quá trình chuyển từ thể khí sang thể rắn của các chất được gọi là",
      options: [
        { key: "A", text: "sự ngưng kết." },
        { key: "B", text: "thăng hoa." },
        { key: "C", text: "sự đông đặc." },
        { key: "D", text: "sự nóng chảy." }
      ],
      answer: "A",
      explanation: {
        summary: "Quá trình chuyển trực tiếp từ thể khí sang thể rắn (không qua thể lỏng) gọi là sự ngưng kết; quá trình ngược lại (rắn → khí) là sự thăng hoa.",
        steps: "Khí $\\xrightarrow{\\text{ngưng kết}}$ rắn; rắn $\\xrightarrow{\\text{thăng hoa}}$ khí; lỏng $\\xrightarrow{\\text{đông đặc}}$ rắn; rắn $\\xrightarrow{\\text{nóng chảy}}$ lỏng.",
        analysis: "Chọn <strong>A</strong>. Bẫy: nhầm với thăng hoa (chiều ngược lại)."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Phát biểu nào sau đây về nội năng là <strong>không</strong> đúng?",
      options: [
        { key: "A", text: "Nội năng có thể chuyển hóa thành các dạng năng lượng khác." },
        { key: "B", text: "Nội năng là nhiệt lượng vật nhận được trong quá trình truyền nhiệt." },
        { key: "C", text: "Nội năng của một vật có thể tăng lên, giảm đi." },
        { key: "D", text: "Nội năng phụ thuộc vào thể tích và nhiệt độ." }
      ],
      answer: "B",
      explanation: {
        summary: "Nội năng là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật; nhiệt lượng chỉ là phần nội năng được truyền đi trong quá trình truyền nhiệt.",
        steps: "Nội năng là năng lượng của vật ở một trạng thái, còn nhiệt lượng là số đo phần nội năng biến đổi: $\\Delta U = Q + A$. Hai khái niệm này khác nhau.",
        analysis: "Chọn <strong>B</strong>. Các phát biểu A, C, D đều đúng."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Trong một quá trình đẳng áp có $p = 10^5\\text{ Pa}$, một khối khí được truyền nhiệt lượng $90\\text{ kJ}$, đồng thời nó thực hiện một công làm thể tích tăng $300\\text{ lít}$. Nội năng của khối khí biến thiên như thế nào?",
      options: [
        { key: "A", text: "Tăng $120\\text{ kJ}$." },
        { key: "B", text: "Tăng $60\\text{ kJ}$." },
        { key: "C", text: "Giảm $120\\text{ kJ}$." },
        { key: "D", text: "Giảm $60\\text{ kJ}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Khí nhận nhiệt $Q = +90\\text{ kJ}$ và thực hiện công khi dãn nở đẳng áp nên $A < 0$, với $\\Delta V = 300\\text{ lít} = 0{,}3\\text{ m}^3$.",
        steps: "Công khí nhận được: $A = -p\\Delta V = -10^5 \\cdot 0{,}3 = -3\\cdot 10^4\\text{ J} = -30\\text{ kJ}$.<br/>Định luật I: $\\Delta U = Q + A = 90 - 30 = 60\\text{ kJ} > 0$ ⇒ nội năng tăng $60\\text{ kJ}$.",
        analysis: "Chọn <strong>B</strong>. Bẫy: cộng $90 + 30 = 120\\text{ kJ}$ do quên khí thực hiện công thì $A < 0$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Gọi $\\Delta t$ và $\\Delta T$ lần lượt là độ lớn một độ chia trên thang đo nhiệt độ Celsius và thang đo nhiệt độ Kelvin. Hệ thức nào sau đây là <strong>đúng</strong>?",
      options: [
        { key: "A", text: "$\\Delta t = \\frac{1}{273{,}15}\\Delta T$." },
        { key: "B", text: "$\\Delta t = 273{,}15\\Delta T$." },
        { key: "C", text: "$\\Delta T = \\frac{1}{100}\\Delta t$." },
        { key: "D", text: "$\\Delta t = \\Delta T$." }
      ],
      answer: "D",
      explanation: {
        summary: "Thang Kelvin và thang Celsius chỉ lệch nhau về gốc ($T = t + 273{,}15$), còn độ lớn mỗi độ chia là như nhau.",
        steps: "Từ $T = t + 273{,}15$ suy ra $\\Delta T = \\Delta t$.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Nhiệt nóng chảy riêng của nước đá là $334\\cdot 10^3\\text{ J/kg}$. Năng lượng được hấp thụ bởi $10{,}0\\text{ g}$ nước đá để chuyển hoàn toàn từ thể rắn sang thể lỏng là",
      options: [
        { key: "A", text: "$334\\cdot 10^3\\text{ J}$." },
        { key: "B", text: "$334\\cdot 10^4\\text{ J}$." },
        { key: "C", text: "$334\\cdot 10^1\\text{ J}$." },
        { key: "D", text: "$334\\cdot 10^2\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Nhiệt lượng cần để nóng chảy hoàn toàn: $Q = \\lambda m$ với $m = 10{,}0\\text{ g} = 10^{-2}\\text{ kg}$.",
        steps: "$Q = 334\\cdot 10^3 \\cdot 10^{-2} = 334\\cdot 10^1\\text{ J} = 3\\,340\\text{ J}$.",
        analysis: "Chọn <strong>C</strong>. Bẫy: quên đổi gam sang kilôgam."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Khi nói về khí lí tưởng, phát biểu nào sau đây là <strong>không</strong> đúng?",
      options: [
        { key: "A", text: "Khí lí tưởng là khí mà thể tích các phân tử khí có thể bỏ qua." },
        { key: "B", text: "Khí lí tưởng là khí mà khối lượng các phân tử khí có thể bỏ qua." },
        { key: "C", text: "Khí lí tưởng là khí mà các phân tử chỉ tương tác với nhau khi va chạm." },
        { key: "D", text: "Khi va chạm với thành bình tạo nên áp suất." }
      ],
      answer: "B",
      explanation: {
        summary: "Trong mô hình khí lí tưởng, phân tử được coi là chất điểm (bỏ qua kích thước/thể tích) nhưng vẫn có khối lượng; chỉ tương tác khi va chạm.",
        steps: "Nếu bỏ qua khối lượng phân tử thì phân tử không có động lượng, không gây áp suất lên thành bình ⇒ phát biểu B sai.",
        analysis: "Chọn <strong>B</strong>. Cần phân biệt: bỏ qua <em>thể tích</em> phân tử chứ không bỏ qua <em>khối lượng</em>."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Trạng thái của một khối lượng khí không đổi có thể được xác định thông qua",
      options: [
        { key: "A", text: "Thể tích $V$ và áp suất $p$." },
        { key: "B", text: "Áp suất $p$ và nhiệt độ tuyệt đối $T$." },
        { key: "C", text: "Thể tích $V$ và nhiệt độ tuyệt đối $T$." },
        { key: "D", text: "Thể tích $V$, áp suất $p$ và nhiệt độ tuyệt đối $T$." }
      ],
      answer: "D",
      explanation: {
        summary: "Ba thông số trạng thái của một lượng khí là thể tích $V$, áp suất $p$ và nhiệt độ tuyệt đối $T$.",
        steps: "Trạng thái khí được mô tả bởi bộ $(p, V, T)$ liên hệ với nhau qua phương trình $\\frac{pV}{T} = \\text{hằng số}$.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong thí nghiệm khảo sát mối liên hệ giữa thể tích và áp suất của một lượng khí xác định (hình vẽ: bộ thí nghiệm gồm xi-lanh trong suốt có vạch chia thể tích gắn trên giá đỡ, pit-tông điều chỉnh bằng tay/núm vặn, áp kế đồng hồ gắn ở đầu xi-lanh để đọc áp suất) khi nhiệt độ giữ không đổi, để kết quả thu được có độ chính xác cao ta cần",
      options: [
        { key: "A", text: "dịch chuyển nhanh pit-tông để làm thay đổi thể tích khí." },
        { key: "B", text: "dịch chuyển pit-tông chỉ để làm tăng thể tích khí." },
        { key: "C", text: "dịch chuyển pit-tông chỉ để làm giảm thể tích khí." },
        { key: "D", text: "dịch chuyển từ từ pit-tông để làm thay đổi thể tích khí." }
      ],
      answer: "D",
      explanation: {
        summary: "Định luật Boyle chỉ đúng khi nhiệt độ khí không đổi. Nếu nén/dãn nhanh, nhiệt độ khí thay đổi (nóng lên khi nén, lạnh đi khi dãn).",
        steps: "Dịch chuyển pit-tông từ từ để khí kịp trao đổi nhiệt với môi trường, giữ nhiệt độ gần như không đổi, đồng thời áp kế kịp ổn định số chỉ.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Cho đồ thị $p - T$ biểu diễn hai đường đẳng tích của cùng một khối khí xác định như hình vẽ (đường $V_1$ dốc hơn đường $V_2$). Đáp án nào sau đây biểu diễn <strong>đúng</strong> mối quan hệ về thể tích của hai đường?",
      svg: '<svg viewBox="0 0 300 220" width="300" height="220" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d4-c9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs><line x1="50" y1="190" x2="280" y2="190" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d4-c9)"/><line x1="50" y1="190" x2="50" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d4-c9)"/><text x="270" y="210" fill="#0f172a" font-weight="600">T</text><text x="30" y="28" fill="#0f172a" font-weight="600">p</text><text x="36" y="206" fill="#334155">0</text><line x1="50" y1="190" x2="110" y2="140" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4,4"/><line x1="110" y1="140" x2="230" y2="40" stroke="#1d4ed8" stroke-width="2.4"/><line x1="50" y1="190" x2="120" y2="162" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,4"/><line x1="120" y1="162" x2="250" y2="110" stroke="#dc2626" stroke-width="2.4"/><text x="236" y="40" fill="#1d4ed8" font-weight="700">V₁</text><text x="256" y="110" fill="#dc2626" font-weight="700">V₂</text></svg>',
      options: [
        { key: "A", text: "$V_1 > V_2$." },
        { key: "B", text: "$V_1 < V_2$." },
        { key: "C", text: "$V_1 = V_2$." },
        { key: "D", text: "$V_1 \\geq V_2$." }
      ],
      answer: "B",
      explanation: {
        summary: "Đường đẳng tích trên đồ thị $p - T$ là đường thẳng qua gốc O: $p = \\frac{nR}{V}T$, hệ số góc $\\frac{nR}{V}$ tỉ lệ nghịch với $V$.",
        steps: "Kẻ một đường đẳng nhiệt (thẳng đứng, cùng $T$) cắt hai đường: điểm trên đường $V_1$ có áp suất lớn hơn ⇒ $p_1 > p_2$ ở cùng $T$ ⇒ theo Boyle $V_1 < V_2$.",
        analysis: "Chọn <strong>B</strong>. Đường đẳng tích càng dốc thì thể tích càng nhỏ."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một khối khí có thể tích $10\\text{ lít}$ ở $27^\\circ\\text{C}$. Giữ cho áp suất của khối khí không thay đổi, phải tăng nhiệt độ của khối khí lên <strong>bao nhiêu độ nữa</strong> để thể tích của nó là $12\\text{ lít}$",
      options: [
        { key: "A", text: "$300\\text{ K}$." },
        { key: "B", text: "$360\\text{ K}$." },
        { key: "C", text: "$60\\text{ K}$." },
        { key: "D", text: "$120\\text{ K}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Quá trình đẳng áp: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ với $T_1 = 27 + 273 = 300\\text{ K}$.",
        steps: "$T_2 = T_1 \\cdot \\frac{V_2}{V_1} = 300 \\cdot \\frac{12}{10} = 360\\text{ K}$.<br/>Độ tăng nhiệt độ: $\\Delta T = 360 - 300 = 60\\text{ K}$.",
        analysis: "Chọn <strong>C</strong>. Bẫy: chọn $360\\text{ K}$ (nhiệt độ cuối) trong khi đề hỏi \"tăng thêm bao nhiêu độ nữa\"."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Ứng dụng nào sau đây <strong>không</strong> phải của phương trình trạng thái trong thực tế",
      options: [
        { key: "A", text: "Nguyên cứu, chế tạo trang phục lặn." },
        { key: "B", text: "Tìm hiểu quá trình dự báo thời tiết." },
        { key: "C", text: "Tách kim loại nguyên chất ra khỏi hỗn hợp" },
        { key: "D", text: "Nguyên cứu, chế tạo máy nén khí." }
      ],
      answer: "C",
      explanation: {
        summary: "Phương trình trạng thái khí lí tưởng mô tả mối liên hệ $p, V, T$ của chất khí, nên được ứng dụng trong các lĩnh vực liên quan đến chất khí.",
        steps: "Trang phục lặn (áp suất khí theo độ sâu), dự báo thời tiết (áp suất, nhiệt độ khí quyển), máy nén khí đều liên quan đến chất khí. Tách kim loại nguyên chất là quá trình luyện kim/hóa học, không dùng phương trình trạng thái.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình kín có thể tích không đổi chứa một khối lượng khí $600\\text{ g}$ ở áp suất $2\\text{ MPa}$, nhiệt độ $37^\\circ\\text{C}$. Lấy ở bình ra một lượng khí cho tới khi áp suất của khí còn lại trong bình là $0{,}5\\text{ MPa}$ và nhiệt độ còn lại của bình là $27^\\circ\\text{C}$. Tìm khối lượng khí đã lấy ra khỏi bình?",
      options: [
        { key: "A", text: "$155\\text{ g}$." },
        { key: "B", text: "$445\\text{ g}$." },
        { key: "C", text: "$150\\text{ g}$." },
        { key: "D", text: "$450\\text{ g}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Thể tích bình không đổi, từ $pV = \\frac{m}{M}RT$ suy ra $m \\propto \\frac{p}{T}$. $T_1 = 310\\text{ K}$, $T_2 = 300\\text{ K}$.",
        steps: "$\\frac{m_2}{m_1} = \\frac{p_2}{p_1}\\cdot\\frac{T_1}{T_2} = \\frac{0{,}5}{2}\\cdot\\frac{310}{300} = \\frac{31}{120}$.<br/>$m_2 = 600 \\cdot \\frac{31}{120} = 155\\text{ g}$.<br/>Khối lượng khí lấy ra: $\\Delta m = 600 - 155 = 445\\text{ g}$.",
        analysis: "Chọn <strong>B</strong>. Bẫy: chọn $155\\text{ g}$ (khối lượng còn lại) hoặc quên đổi nhiệt độ ra kelvin."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một khối khí khi đặt ở điều kiện tiêu chuẩn (trạng thái A) biến đổi đẳng nhiệt đến trạng thái B. Biết thể tích khí ở đktc là $V = n\\cdot 22{,}4\\text{ (l)}$. Đồ thị áp suất theo thể tích được biểu diễn như hình vẽ:",
      svg: '<svg viewBox="0 0 330 240" width="330" height="240" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d4-ds1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs><line x1="50" y1="190" x2="315" y2="190" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d4-ds1)"/><line x1="50" y1="190" x2="50" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d4-ds1)"/><text x="290" y="210" fill="#0f172a" font-weight="600">V (l)</text><text x="8" y="24" fill="#0f172a" font-weight="600">p (atm)</text><text x="38" y="206" fill="#334155">O</text><line x1="50" y1="50" x2="162" y2="50" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="50" y1="120" x2="274" y2="120" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="162" y1="50" x2="162" y2="190" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="274" y1="120" x2="274" y2="190" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="36" y="54" fill="#0f172a">2</text><text x="36" y="124" fill="#0f172a">1</text><text x="148" y="207" fill="#0f172a">1,12</text><text x="260" y="207" fill="#0f172a">2,24</text><polyline points="162,50 170,59.3 180,69.4 190,78 200,85.5 210,92 225,100.4 230,102.9 250,111.6 262,116 274,120" fill="none" stroke="#1d4ed8" stroke-width="2.4"/><circle cx="162" cy="50" r="4" fill="#1e3a8a"/><circle cx="274" cy="120" r="4" fill="#1e3a8a"/><text x="170" y="44" fill="#0f172a" font-weight="700">B</text><text x="280" y="114" fill="#0f172a" font-weight="700">A</text></svg>',
      statements: [
        {
          key: "a",
          text: "Thể tích khí ở trạng thái B là $1{,}12\\text{ lít}$.",
          answer: true,
          explanation: "Đọc đồ thị: B ứng với $V_1 = 1{,}12\\text{ lít}$. Kiểm tra bằng Boyle: $V_B = \\frac{p_A V_A}{p_B} = \\frac{1 \\cdot 2{,}24}{2} = 1{,}12\\text{ lít}$."
        },
        {
          key: "b",
          text: "Quá trình biến đổi trạng thái từ A đến B là quá trình dãn đẳng nhiệt.",
          answer: false,
          explanation: "Từ A đến B thể tích giảm từ $2{,}24\\text{ lít}$ xuống $1{,}12\\text{ lít}$, áp suất tăng ⇒ đây là quá trình <em>nén</em> đẳng nhiệt."
        },
        {
          key: "c",
          text: "Số mol của khối khí ở điều kiện tiêu chuẩn là $0{,}1\\text{ mol}$.",
          answer: true,
          explanation: "$n = \\frac{V_0}{22{,}4} = \\frac{2{,}24}{22{,}4} = 0{,}1\\text{ mol}$."
        },
        {
          key: "d",
          text: "Khi thể tích của khối khí là $1{,}4\\text{ lít}$ thì áp suất là $1{,}5\\text{ atm}$.",
          answer: false,
          explanation: "$p = \\frac{p_A V_A}{V} = \\frac{1 \\cdot 2{,}24}{1{,}4} = 1{,}6\\text{ atm} \\neq 1{,}5\\text{ atm}$."
        }
      ],
      explanation: {
        summary: "Quá trình đẳng nhiệt nên $pV = \\text{hằng số} = p_A V_A = 1 \\cdot 2{,}24 = 2{,}24\\text{ atm}\\cdot\\text{l}$. Trạng thái A ở đktc: $p_0 = 1\\text{ atm}$, $V_0 = 2{,}24\\text{ lít}$.",
        steps: "1. $V_B = \\frac{2{,}24}{2} = 1{,}12\\text{ lít}$; A → B thể tích giảm ⇒ nén đẳng nhiệt.<br/>2. $n = \\frac{2{,}24}{22{,}4} = 0{,}1\\text{ mol}$.<br/>3. Với $V = 1{,}4\\text{ lít}$: $p = \\frac{2{,}24}{1{,}4} = 1{,}6\\text{ atm}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Sai – c) Đúng – d) Sai</strong>. Ở ý b), chú ý chiều biến đổi A → B (thể tích giảm) là nén chứ không phải dãn."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Xét một khối khí lí tưởng. Trong các câu sau đây, câu nào đúng, sai?",
      statements: [
        {
          key: "a",
          text: "Khi nhiệt độ khí tăng từ $300\\text{ K}$ lên $600\\text{ K}$, động năng tịnh tiến trung bình mỗi phân tử sẽ là tăng $4$ lần.",
          answer: false,
          explanation: "$\\overline{E}_\\text{đ} = \\frac{3}{2}kT$ tỉ lệ thuận với $T$: $T$ tăng $2$ lần thì $\\overline{E}_\\text{đ}$ tăng $2$ lần (không phải $4$ lần)."
        },
        {
          key: "b",
          text: "Động năng tịnh tiến trung bình của một phân tử khí lí tưởng ở nhiệt độ $27^\\circ\\text{C}$ là $6{,}12\\cdot 10^{-21}\\text{ J}$.",
          answer: false,
          explanation: "$\\overline{E}_\\text{đ} = \\frac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J} \\neq 6{,}12\\cdot 10^{-21}\\text{ J}$ (đảo chữ số)."
        },
        {
          key: "c",
          text: "Tổng động năng tịnh tiến trung bình của các phân tử khí trong $1\\text{ mol}$ khí này là $3740\\text{ J}$.",
          answer: true,
          explanation: "$E = N_A \\cdot \\frac{3}{2}kT = \\frac{3}{2}RT = 1{,}5 \\cdot 8{,}31 \\cdot 300 = 3\\,739{,}5\\text{ J} \\approx 3\\,740\\text{ J}$."
        },
        {
          key: "d",
          text: "Nếu khí cho ở trên là oxygen ở $27^\\circ\\text{C}$ thì tốc độ trung bình của phân tử khí oxygen bằng $454\\text{ m/s}$.",
          answer: false,
          explanation: "Tốc độ căn quân phương: $v = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3 \\cdot 8{,}31 \\cdot 300}{0{,}032}} \\approx 483\\text{ m/s} \\neq 454\\text{ m/s}$."
        }
      ],
      explanation: {
        summary: "Áp dụng $\\overline{E}_\\text{đ} = \\frac{3}{2}kT$, tổng động năng của $1\\text{ mol}$ là $\\frac{3}{2}RT$ và tốc độ căn quân phương $v = \\sqrt{\\frac{3RT}{M}}$, với $T = 27 + 273 = 300\\text{ K}$.",
        steps: "1. $\\frac{\\overline{E}_2}{\\overline{E}_1} = \\frac{600}{300} = 2$.<br/>2. $\\overline{E}_\\text{đ} = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$.<br/>3. $E_{1\\text{ mol}} = 1{,}5 \\cdot 8{,}31 \\cdot 300 = 3\\,739{,}5 \\approx 3\\,740\\text{ J}$.<br/>4. $v = \\sqrt{\\frac{3 \\cdot 8{,}31 \\cdot 300}{0{,}032}} = \\sqrt{233\\,719} \\approx 483\\text{ m/s}$.",
        analysis: "Đáp án: <strong>a) Sai – b) Sai – c) Đúng – d) Sai</strong>. Ở ý d), nhớ đổi $M = 32\\text{ g/mol} = 0{,}032\\text{ kg/mol}$; kể cả tốc độ trung bình số học $\\sqrt{\\frac{8RT}{\\pi M}} \\approx 445\\text{ m/s}$ cũng không bằng $454\\text{ m/s}$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Nhiệt độ trung bình của nước trong thang nhiệt độ Celsius là $27^\\circ\\text{C}$ ứng với thang nhiệt độ Kelvin thì nhiệt độ của nước là bao nhiêu K?",
      answer: 300,
      tolerance: 0,
      displayAnswer: "300",
      unit: "K",
      explanation: {
        summary: "Chuyển đổi từ thang Celsius sang thang Kelvin: $T = t + 273$.",
        steps: "$T = 27 + 273 = 300\\text{ K}$.",
        analysis: "Đáp số: <strong>300</strong>."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Để xác định nhiệt hóa hơi riêng của nước người ta làm thí nghiệm sau. Đưa $10\\text{ gam}$ hơi nước ở $100^\\circ\\text{C}$ vào một nhiệt lượng kế chứa $290\\text{ gam}$ nước ở $20^\\circ\\text{C}$. Nhiệt độ cuối của hệ là $40^\\circ\\text{C}$, biết nhiệt dung của nhiệt lượng kế là $46\\text{ J/K}$, nhiệt dung riêng của nước là $4{,}18\\text{ J/(g}\\cdot\\text{K)}$. Nhiệt hóa hơi riêng của nước là $x\\cdot 10^6\\text{ J/kg}$. Giá trị của $x$ bằng bao nhiêu? (làm tròn kết quả đến chữ số hàng phần trăm)",
      answer: 2.27,
      tolerance: 0.01,
      displayAnswer: "2,27",
      unit: "",
      explanation: {
        summary: "Hơi nước tỏa nhiệt khi ngưng tụ ở $100^\\circ\\text{C}$ ($Q = mL$) rồi khi nước ngưng tụ nguội từ $100^\\circ\\text{C}$ xuống $40^\\circ\\text{C}$; nước và nhiệt lượng kế thu nhiệt từ $20^\\circ\\text{C}$ lên $40^\\circ\\text{C}$.",
        steps: "1. Nhiệt lượng thu: $Q_{\\text{thu}} = (m_n c + C)\\Delta t = (290 \\cdot 4{,}18 + 46)\\cdot 20 = 1\\,258{,}2 \\cdot 20 = 25\\,164\\text{ J}$.<br/>2. Nhiệt lượng tỏa: $Q_{\\text{tỏa}} = m_h L + m_h c (100 - 40) = 10L + 10 \\cdot 4{,}18 \\cdot 60 = 10L + 2\\,508\\text{ (J)}$.<br/>3. Cân bằng nhiệt: $10L + 2\\,508 = 25\\,164 \\Rightarrow L = 2\\,265{,}6\\text{ J/g} = 2{,}2656\\cdot 10^6\\text{ J/kg}$.<br/>⇒ $x \\approx 2{,}27$.",
        analysis: "Đáp số: <strong>2,27</strong>. Đừng quên phần nhiệt tỏa ra khi nước ngưng tụ nguội từ $100^\\circ\\text{C}$ xuống $40^\\circ\\text{C}$ và nhiệt lượng thu của nhiệt lượng kế."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một khối lượng khí $12\\text{ g}$ có thể tích $4\\text{ lít}$ ở nhiệt độ $7^\\circ\\text{C}$. Sau khi được đun nóng đẳng áp thì khối lượng riêng của khí là $1{,}2\\text{ g/lít}$. Nhiệt độ của khí sau khi được đun nóng là bao nhiêu độ C.",
      answer: 427,
      tolerance: 0,
      displayAnswer: "427",
      unit: "°C",
      explanation: {
        summary: "Khối lượng khí không đổi nên thể tích sau: $V_2 = \\frac{m}{\\rho_2}$. Quá trình đẳng áp: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ với $T_1 = 7 + 273 = 280\\text{ K}$.",
        steps: "$V_2 = \\frac{12}{1{,}2} = 10\\text{ lít}$.<br/>$T_2 = T_1 \\cdot \\frac{V_2}{V_1} = 280 \\cdot \\frac{10}{4} = 700\\text{ K}$.<br/>$t_2 = 700 - 273 = 427^\\circ\\text{C}$.",
        analysis: "Đáp số: <strong>427</strong>. Đề hỏi độ C nên phải trừ $273$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Khi đun nóng đẳng tích một khối khí sao cho nhiệt độ tăng thêm $1^\\circ\\text{C}$ thì áp suất khí tăng thêm $\\frac{1}{360}$ áp suất ban đầu. Hỏi nhiệt độ đầu của khí là bao nhiêu K?",
      answer: 360,
      tolerance: 0,
      displayAnswer: "360",
      unit: "K",
      explanation: {
        summary: "Quá trình đẳng tích: $\\frac{p}{T} = \\text{hằng số} \\Rightarrow \\frac{\\Delta p}{p_1} = \\frac{\\Delta T}{T_1}$, với $\\Delta T = 1\\text{ K}$.",
        steps: "$\\frac{1}{360} = \\frac{1}{T_1} \\Rightarrow T_1 = 360\\text{ K}$.",
        analysis: "Đáp số: <strong>360</strong>."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Để xác định nhiệt độ của một cái lò, người ta đưa vào lò một miếng sắt khối lượng $22{,}3\\text{ g}$. Khi miếng sắt có nhiệt độ bằng nhiệt độ của lò, người ta lấy ra và thả ngay vào một nhiệt lượng kế chứa $450\\text{ g}$ nước ở nhiệt độ $15^\\circ\\text{C}$. Nhiệt độ của nước tăng lên tới $22{,}5^\\circ\\text{C}$. Biết nhiệt dung riêng của sắt là $478\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4180\\text{ J/(kg}\\cdot\\text{K)}$. Người ta đã bỏ qua sự hấp thụ nhiệt của nhiệt lượng kế, tìm nhiệt độ của lò nung.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "a) Tính nhiệt lượng nước thu vào $Q_{\\text{thu}}$.",
          answer: 14107.5,
          tolerance: 5,
          displayAnswer: "14107,5",
          unit: "J",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-1-b",
          label: "b) Tính nhiệt độ của lò nung $t$ (làm tròn đến hàng đơn vị).",
          answer: 1346,
          tolerance: 2,
          displayAnswer: "≈ 1346",
          unit: "°C",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Nhiệt độ ban đầu của miếng sắt bằng nhiệt độ lò $t$. Sắt tỏa nhiệt từ $t$ xuống $22{,}5^\\circ\\text{C}$, nước thu nhiệt từ $15^\\circ\\text{C}$ lên $22{,}5^\\circ\\text{C}$.",
        steps: "<strong>a)</strong> $Q_{\\text{thu}} = m_n c_n (22{,}5 - 15) = 0{,}45 \\cdot 4180 \\cdot 7{,}5 = 14\\,107{,}5\\text{ J}$.<br/><strong>b)</strong> $Q_{\\text{tỏa}} = m_s c_s (t - 22{,}5) = 0{,}0223 \\cdot 478 \\cdot (t - 22{,}5) = 10{,}6594(t - 22{,}5)$.<br/>Cân bằng nhiệt: $10{,}6594(t - 22{,}5) = 14\\,107{,}5 \\Rightarrow t - 22{,}5 \\approx 1\\,323{,}5 \\Rightarrow t \\approx 1\\,346^\\circ\\text{C}$.",
        analysis: "Đáp số: <strong>$Q_{\\text{thu}} = 14\\,107{,}5\\text{ J}$; $t \\approx 1\\,346^\\circ\\text{C}$</strong>. Nhớ đổi $22{,}3\\text{ g} = 0{,}0223\\text{ kg}$ và $450\\text{ g} = 0{,}45\\text{ kg}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Không khí ở áp suất $10^5\\text{ Pa}$, nhiệt độ $0^\\circ\\text{C}$ có khối lượng riêng $1{,}19\\text{ kg/m}^3$. Tìm khối lượng riêng của không khí ở áp suất $2\\cdot 10^5\\text{ Pa}$, nhiệt độ $100^\\circ\\text{C}$.",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "a) Tính tỉ số khối lượng riêng $\\rho_2 / \\rho_1$ (làm tròn đến hàng phần trăm).",
          answer: 1.46,
          tolerance: 0.01,
          displayAnswer: "≈ 1,46",
          unit: "",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2-b",
          label: "b) Tính khối lượng riêng $\\rho_2$ (làm tròn đến hàng phần trăm).",
          answer: 1.74,
          tolerance: 0.01,
          displayAnswer: "≈ 1,74",
          unit: "kg/m³",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Với lượng khí xác định: $\\frac{pV}{T} = \\text{const}$ và $\\rho = \\frac{m}{V}$ ⇒ $\\frac{p}{\\rho T} = \\text{const}$, tức $\\rho \\propto \\frac{p}{T}$. $T_1 = 273\\text{ K}$, $T_2 = 373\\text{ K}$.",
        steps: "<strong>a)</strong> $\\frac{\\rho_2}{\\rho_1} = \\frac{p_2}{p_1}\\cdot\\frac{T_1}{T_2} = 2 \\cdot \\frac{273}{373} \\approx 1{,}464 \\approx 1{,}46$.<br/><strong>b)</strong> $\\rho_2 = 1{,}19 \\cdot 2 \\cdot \\frac{273}{373} \\approx 1{,}742 \\approx 1{,}74\\text{ kg/m}^3$.",
        analysis: "Đáp số: <strong>$\\rho_2 \\approx 1{,}74\\text{ kg/m}^3$</strong>. Bẫy: dùng nhiệt độ Celsius ($100/0$) thay cho nhiệt độ tuyệt đối."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Sự biến đổi trạng thái của một khối khí lí tưởng được mô tả như hình vẽ. Biết $V_1 = 3\\text{ lít}$; $V_3 = 6\\text{ lít}$. Tìm các thông số trạng thái của khối khí ở trạng thái 2 và 3.",
      svg: '<svg viewBox="0 0 340 240" width="340" height="240" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d4-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-d4-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker></defs><line x1="50" y1="200" x2="325" y2="200" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d4-ax)"/><line x1="50" y1="200" x2="50" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d4-ax)"/><text x="300" y="222" fill="#0f172a" font-weight="600">T (K)</text><text x="10" y="28" fill="#0f172a" font-weight="600">p (at)</text><text x="38" y="216" fill="#334155">O</text><line x1="50" y1="200" x2="170" y2="140" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="50" y1="80" x2="290" y2="80" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="50" y1="140" x2="170" y2="140" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="290" y1="140" x2="290" y2="200" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="36" y="144" fill="#0f172a">1</text><text x="278" y="216" fill="#0f172a">600</text><line x1="170" y1="140" x2="230" y2="110" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d4-cy)"/><line x1="230" y1="110" x2="290" y2="80" stroke="#1d4ed8" stroke-width="2.4"/><line x1="290" y1="80" x2="290" y2="112" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d4-cy)"/><line x1="290" y1="112" x2="290" y2="140" stroke="#1d4ed8" stroke-width="2.4"/><line x1="290" y1="140" x2="228" y2="140" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d4-cy)"/><line x1="228" y1="140" x2="170" y2="140" stroke="#1d4ed8" stroke-width="2.4"/><circle cx="170" cy="140" r="4" fill="#1e3a8a"/><circle cx="290" cy="80" r="4" fill="#1e3a8a"/><circle cx="290" cy="140" r="4" fill="#1e3a8a"/><text x="150" y="130" fill="#0f172a" font-weight="700">(1)</text><text x="296" y="78" fill="#0f172a" font-weight="700">(2)</text><text x="296" y="144" fill="#0f172a" font-weight="700">(3)</text></svg>',
      subQuestions: [
        {
          id: "p4-3-a",
          label: "a) Tính áp suất ở trạng thái (2) ($p_2$).",
          answer: 2,
          tolerance: 0,
          displayAnswer: "2",
          unit: "at",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-3-b",
          label: "b) Tính thể tích ở trạng thái (2) ($V_2$).",
          answer: 3,
          tolerance: 0,
          displayAnswer: "3",
          unit: "lít",
          points: 0.2,
          isBonus: false
        },
        {
          id: "p4-3-c",
          label: "c) Tính áp suất ở trạng thái (3) ($p_3$).",
          answer: 1,
          tolerance: 0,
          displayAnswer: "1",
          unit: "at",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-3-d",
          label: "d) Tính nhiệt độ ở trạng thái (3) ($T_3$).",
          answer: 600,
          tolerance: 0,
          displayAnswer: "600",
          unit: "K",
          points: 0.2,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $p - T$: (1) → (2) nằm trên đường thẳng qua O ⇒ đẳng tích; (2) → (3) thẳng đứng tại $T = 600\\text{ K}$ ⇒ đẳng nhiệt; (3) → (1) nằm ngang tại $p = 1\\text{ at}$ ⇒ đẳng áp. Do đó $p_1 = p_3 = 1\\text{ at}$, $T_2 = T_3 = 600\\text{ K}$, $V_2 = V_1 = 3\\text{ lít}$.",
        steps: "1. Quá trình (3) → (1) đẳng áp: $\\frac{V_3}{T_3} = \\frac{V_1}{T_1} \\Rightarrow T_1 = 600 \\cdot \\frac{3}{6} = 300\\text{ K}$.<br/>2. Quá trình (1) → (2) đẳng tích ($V_2 = V_1 = 3\\text{ lít}$): $p_2 = p_1 \\cdot \\frac{T_2}{T_1} = 1 \\cdot \\frac{600}{300} = 2\\text{ at}$.<br/>3. Trạng thái (3): $p_3 = 1\\text{ at}$, $V_3 = 6\\text{ lít}$, $T_3 = 600\\text{ K}$.<br/>Kiểm tra (2) → (3) đẳng nhiệt: $p_2 V_2 = 2 \\cdot 3 = 6 = p_3 V_3 = 1 \\cdot 6$ ✓.",
        analysis: "Kết quả: <strong>(2): $p_2 = 2\\text{ at}$, $V_2 = 3\\text{ lít}$, $T_2 = 600\\text{ K}$; (3): $p_3 = 1\\text{ at}$, $V_3 = 6\\text{ lít}$, $T_3 = 600\\text{ K}$</strong>. Mấu chốt là nhận ra đường (1) → (2) kéo dài qua gốc O là đường đẳng tích và cần tìm $T_1 = 300\\text{ K}$ trước."
      }
    }
  ]
};
