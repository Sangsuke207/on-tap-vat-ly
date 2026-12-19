window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-07"] = {
  id: "ly12-de-07",
  grade: 12,
  title: "Đề 07 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 6 Đề PDF – Đề số 4",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Tính chất nào sau đây <strong>không phải</strong> của các phân tử chất lỏng?",
      options: [
        { key: "A", text: "Các phân tử chuyển động không ngừng." },
        { key: "B", text: "Giữa các phân tử có khoảng cách." },
        { key: "C", text: "Giữa các phân tử có lực tương tác hút và đẩy." },
        { key: "D", text: "Các phân tử sắp xếp theo một trật tự cố định." }
      ],
      answer: "D",
      explanation: {
        summary: "Các phân tử chất lỏng dao động quanh các vị trí cân bằng có thể di chuyển được nên không có trật tự cố định lâu dài.",
        steps: "Sắp xếp theo một trật tự cố định là đặc trưng của chất rắn kết tinh, không phải chất lỏng.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Nội năng của một vật bằng",
      options: [
        { key: "A", text: "tổng công và nhiệt lượng mà vật nhận được." },
        { key: "B", text: "tổng động năng và thế năng của vật." },
        { key: "C", text: "tổng nhiệt lượng vật thu vào hoặc tỏa ra trong quá trình truyền nhiệt." },
        { key: "D", text: "tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật." }
      ],
      answer: "D",
      explanation: {
        summary: "Nội năng của vật là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật.",
        steps: "Lưu ý tổng công và nhiệt lượng ($A + Q$) là ĐỘ BIẾN THIÊN nội năng $\\Delta U$, không phải bản thân nội năng $U$.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng nhận nhiệt lượng $1\\,500\\text{ J}$ và dãn nở đẳng áp với áp suất $p = 2\\cdot 10^5\\text{ Pa}$ làm thể tích khí tăng thêm $5\\text{ lít}$. Độ biến thiên nội năng của lượng khí bằng bao nhiêu?",
      options: [
        { key: "A", text: "$1\\,500\\text{ J}$." },
        { key: "B", text: "$500\\text{ J}$." },
        { key: "C", text: "$1\\,000\\text{ J}$." },
        { key: "D", text: "$2\\,500\\text{ J}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Khí nhận nhiệt lượng $Q = +1\\,500\\text{ J}$ và dãn nở đẳng áp thực hiện công nên $A = -p\\Delta V < 0$.",
        steps: "$\\Delta V = 5\\text{ lít} = 5\\cdot 10^{-3}\\text{ m}^3 \\Rightarrow A = -2\\cdot 10^5 \\cdot 5\\cdot 10^{-3} = -1\\,000\\text{ J}$.<br/>$\\Delta U = Q + A = 1\\,500 + (-1\\,000) = 500\\text{ J}$.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Nhiệt độ mà tại đó tất cả các chất có động năng chuyển động nhiệt của các phân tử hoặc nguyên tử bằng không và thế năng của chúng tối thiểu là nhiệt độ",
      options: [
        { key: "A", text: "$0^\\circ\\text{C}$." },
        { key: "B", text: "$0\\text{ K}$." },
        { key: "C", text: "$273^\\circ\\text{C}$." },
        { key: "D", text: "$273\\text{ K}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Độ không tuyệt đối ($0\\text{ K} \\approx -273{,}15^\\circ\\text{C}$) là nhiệt độ thấp nhất về mặt lí thuyết, tại đó động năng chuyển động nhiệt của các phân tử bằng không và thế năng tương tác đạt cực tiểu.",
        steps: "Nhiệt độ đó là $0\\text{ K}$.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Nhiệt lượng cần cung cấp cho $1\\text{ kg}$ một chất để nhiệt độ của nó tăng thêm $1\\text{ K}$ được gọi là",
      options: [
        { key: "A", text: "nhiệt dung của chất đó." },
        { key: "B", text: "nhiệt hóa hơi riêng của chất đó." },
        { key: "C", text: "nhiệt dung riêng của chất đó." },
        { key: "D", text: "nhiệt nóng chảy riêng của chất đó." }
      ],
      answer: "C",
      explanation: {
        summary: "Định nghĩa nhiệt dung riêng: $c = \\frac{Q}{m\\Delta T}$, đơn vị $\\text{J/(kg}\\cdot\\text{K)}$.",
        steps: "Khi $m = 1\\text{ kg}$ và $\\Delta T = 1\\text{ K}$ thì $Q = c$.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Thuyết động học phân tử chất khí được suy luận từ mô hình chuyển động Brown, theo thuyết này thì các phân tử chuyển động",
      options: [
        { key: "A", text: "hỗn loạn không ngừng." },
        { key: "B", text: "thẳng đều theo các hướng khác nhau." },
        { key: "C", text: "qua lại quanh một vị trí." },
        { key: "D", text: "đều theo mọi hướng." }
      ],
      answer: "A",
      explanation: {
        summary: "Chuyển động Brown chứng tỏ các phân tử chất lỏng/chất khí luôn chuyển động nhiệt hỗn loạn không ngừng.",
        steps: "Phân tử khí va chạm liên tục làm đổi hướng và tốc độ nên chuyển động của chúng là hỗn loạn không ngừng.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Tính chất nào sau đây <strong>không phải</strong> là tính chất của chất ở thể khí?",
      options: [
        { key: "A", text: "Có hình dạng và thể tích riêng." },
        { key: "B", text: "Có các phân tử chuyển động hoàn toàn hỗn độn." },
        { key: "C", text: "Có thể nén được dễ dàng." },
        { key: "D", text: "Có lực tương tác phân tử nhỏ hơn lực tương tác phân tử ở thể rắn và thể lỏng." }
      ],
      answer: "A",
      explanation: {
        summary: "Chất khí không có hình dạng riêng và không có thể tích riêng.",
        steps: "Có hình dạng và thể tích riêng là tính chất của chất rắn.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong hệ tọa độ $(p, V)$, đường đẳng nhiệt là",
      options: [
        { key: "A", text: "đường thẳng vuông góc với trục $OV$." },
        { key: "B", text: "đường thẳng vuông góc với trục $Op$." },
        { key: "C", text: "đường hyperbol." },
        { key: "D", text: "đường thẳng kéo dài đi qua $O$." }
      ],
      answer: "C",
      explanation: {
        summary: "Theo định luật Boyle: $pV = \\text{const} \\Rightarrow p = \\frac{\\text{const}}{V}$.",
        steps: "Đồ thị hàm $y = a/x$ trong góc phần tư thứ nhất là một nhánh đường hyperbol.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Công thức của định luật Charles là",
      options: [
        { key: "A", text: "$\\frac{p}{T} = \\text{const}$." },
        { key: "B", text: "$pV = \\text{const}$." },
        { key: "C", text: "$\\frac{V}{T} = \\text{const}$." },
        { key: "D", text: "$\\frac{pV}{T} = \\text{const}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Định luật Charles mô tả quá trình đẳng áp: thể tích tỉ lệ thuận với nhiệt độ tuyệt đối.",
        steps: "$\\frac{V}{T} = \\text{const}$.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Cho đồ thị hai đường đẳng áp của cùng một khối khí xác định như hình vẽ. Đáp án nào sau đây <strong>đúng</strong>?",
      svg: '<svg viewBox="0 0 260 185" width="260" height="185" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d7-q10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs><line x1="45" y1="155" x2="230" y2="155" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d7-q10)"/><line x1="45" y1="155" x2="45" y2="22" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d7-q10)"/><text x="235" y="159" fill="#0f172a" font-weight="600">T</text><text x="53" y="25" fill="#0f172a" font-weight="600">V</text><text x="31" y="170" fill="#334155">O</text><line x1="45" y1="155" x2="80" y2="112" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4,4"/><line x1="80" y1="112" x2="148" y2="30" stroke="#1d4ed8" stroke-width="2.2"/><text x="152" y="34" fill="#1d4ed8" font-weight="700">p₁</text><line x1="45" y1="155" x2="92" y2="136" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4,4"/><line x1="92" y1="136" x2="210" y2="88" stroke="#0f766e" stroke-width="2.2"/><text x="200" y="80" fill="#0f766e" font-weight="700">p₂</text></svg>',
      options: [
        { key: "A", text: "$p_1 > p_2$." },
        { key: "B", text: "$p_1 < p_2$." },
        { key: "C", text: "$p_1 = p_2$." },
        { key: "D", text: "$p_1 \\ge p_2$." }
      ],
      answer: "B",
      explanation: {
        summary: "Phương pháp so sánh hai đường đẳng áp trên đồ thị $V - T$: kẻ một đường đẳng nhiệt $T = \\text{const}$ (vuông góc trục $OT$) cắt cả hai đường.",
        steps: "Tại cùng một nhiệt độ $T$, ta thấy $V_1 > V_2$.<br/>Theo định luật Boyle ở nhiệt độ $T$ không đổi: $p_1 V_1 = p_2 V_2 \\Rightarrow p_1 < p_2$.<br/>(Hoặc hệ số góc đường đẳng áp là $\\frac{V}{T} = \\frac{nR}{p}$, đường dốc hơn có áp suất nhỏ hơn).",
        analysis: "Chọn <strong>B</strong>. Đường đẳng áp nằm phía trên (dốc hơn) trong hệ $V - T$ luôn ứng với áp suất NHỎ HƠN."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một quả bóng bàn đang bị bẹp (không thủng), thả vào trong nước nóng thì quả bóng lại phồng lên như cũ. Các thông số trạng thái của khối khí bên trong trái bóng bị thay đổi là",
      options: [
        { key: "A", text: "nhiệt độ, thể tích." },
        { key: "B", text: "thể tích, nhiệt độ và áp suất." },
        { key: "C", text: "áp suất, thể tích." },
        { key: "D", text: "áp suất, nhiệt độ." }
      ],
      answer: "B",
      explanation: {
        summary: "Khi thả bóng bàn bị bẹp vào nước nóng, khí bên trong nhận nhiệt nên nhiệt độ tăng, áp suất tăng lên đủ lớn để đẩy phần vỏ bóng bị lõm phồng ra, đồng thời thể tích khí tăng lên.",
        steps: "Cả ba thông số trạng thái (thể tích $V$, nhiệt độ $T$ và áp suất $p$) đều thay đổi.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một mol khí lí tưởng ban đầu ở trạng thái có áp suất $150\\text{ kPa}$, thể tích $16{,}62\\cdot 10^{-3}\\text{ m}^3$. Khí này sau đó biến đổi đẳng tích đến áp suất $200\\text{ kPa}$. Hỏi nhiệt độ cuối cùng của khí là bao nhiêu? Cho hằng số $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.",
      options: [
        { key: "A", text: "$400\\text{ K}$." },
        { key: "B", text: "$300\\text{ K}$." },
        { key: "C", text: "$127\\text{ K}$." },
        { key: "D", text: "$27\\text{ K}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Dùng phương trình Clapeyron $pV = nRT$ cho trạng thái cuối (vì đẳng tích nên $V_2 = V_1 = 16{,}62\\cdot 10^{-3}\\text{ m}^3$).",
        steps: "$T_2 = \\frac{p_2 V_2}{n R} = \\frac{200\\cdot 10^3 \\cdot 16{,}62\\cdot 10^{-3}}{1 \\cdot 8{,}31} = 200 \\cdot 2 = 400\\text{ K}$.",
        analysis: "Chọn <strong>A</strong>. Tính trực tiếp tại trạng thái 2 giúp tiết kiệm 1 bước tính $T_1 = 300\\text{ K}$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một lượng không khí có thể tích $240\\text{ cm}^3$ chứa trong một xi-lanh có pit-tông đóng kín, diện tích tiết diện của pit-tông là $27\\text{ cm}^2$, áp suất của không khí trong xi-lanh bằng áp suất ngoài là $100\\text{ kPa}$ (hình vẽ). Bỏ qua ma sát giữa pit-tông và thành xi-lanh. Coi trong quá trình chuyển động nhiệt độ không thay đổi. Dịch chuyển pit-tông một đoạn bằng $2\\text{ cm}$ theo chiều làm thể tích khí tăng.",
      svg: '<svg viewBox="0 0 380 120" width="380" height="120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d7-p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs><path d="M 280 30 L 45 30 L 45 96 L 280 96" fill="none" stroke="#1e293b" stroke-width="2.5"/><rect x="47" y="32" width="133" height="62" fill="#e0f2fe"/><rect x="180" y="31" width="16" height="64" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/><line x1="120" y1="31" x2="120" y2="95" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="120" y1="18" x2="180" y2="18" stroke="#1e293b" stroke-width="1.4" marker-start="url(#arr-d7-p1)" marker-end="url(#arr-d7-p1)"/><text x="145" y="13" fill="#0f172a" font-weight="700">h</text><text x="24" y="68" fill="#0f172a" font-weight="700">S</text><line x1="180" y1="54" x2="232" y2="54" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arr-d7-p1)"/><text x="135" y="59" fill="#1d4ed8" font-weight="700">p₂S</text><line x1="196" y1="78" x2="245" y2="78" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-d7-p1)"/><text x="250" y="83" fill="#dc2626" font-weight="700">F</text><line x1="278" y1="54" x2="235" y2="54" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-d7-p1)"/><text x="284" y="59" fill="#0f766e" font-weight="700">pₙS</text></svg>',
      statements: [
        {
          key: "a",
          text: "Có thể áp dụng định luật Boyle cho quá trình biến đổi trạng thái này.",
          answer: true,
          explanation: "Lượng không khí trong xi-lanh kín không đổi và nhiệt độ không đổi nên tuân theo định luật Boyle."
        },
        {
          key: "b",
          text: "Sau khi dịch chuyển thì thể tích của khí lúc này là $294\\text{ cm}^3$.",
          answer: true,
          explanation: "$V_2 = V_1 + S\\cdot h = 240 + 27 \\cdot 2 = 294\\text{ cm}^3$."
        },
        {
          key: "c",
          text: "Sau khi dịch chuyển thì áp suất của khí lúc này là $\\frac{48}{49}\\cdot 10^5\\text{ Pa}$.",
          answer: false,
          explanation: "$p_2 = \\frac{p_1 V_1}{V_2} = \\frac{10^5 \\cdot 240}{294} = \\frac{40}{49}\\cdot 10^5\\text{ Pa} \\neq \\frac{48}{49}\\cdot 10^5\\text{ Pa}$."
        },
        {
          key: "d",
          text: "Lực cần tác dụng vào pit-tông để pit-tông cân bằng là $46{,}95\\text{ N}$.",
          answer: false,
          explanation: "$F = (p_n - p_2)S = \\left(1 - \\frac{40}{49}\\right)\\cdot 10^5 \\cdot 27\\cdot 10^{-4} = \\frac{9}{49}\\cdot 270 \\approx 49{,}59\\text{ N} \\neq 46{,}95\\text{ N}$."
        }
      ],
      explanation: {
        summary: "Bài toán kéo dãn đẳng nhiệt trong xi-lanh: khi thể tích tăng, áp suất bên trong giảm xuống nhỏ hơn áp suất khí quyển nên phải kéo pit-tông ra ngoài để giữ cân bằng.",
        steps: "1. Thể tích sau khi kéo: $V_2 = V_1 + Sh = 240 + 27\\cdot 2 = 294\\text{ cm}^3$.<br/>2. Định luật Boyle: $p_2 = \\frac{p_1 V_1}{V_2} = \\frac{10^5 \\cdot 240}{294} = \\frac{40}{49}\\cdot 10^5\\text{ Pa}$.<br/>3. Cân bằng lực trên pit-tông: $p_2 S + F = p_n S \\Rightarrow F = (p_n - p_2)S = \\frac{9}{49}\\cdot 10^5 \\cdot 27\\cdot 10^{-4} \\approx 49{,}59\\text{ N}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Sai – d) Sai</strong>. Rút gọn phân số $\\frac{240}{294}$ chia cả tử và mẫu cho $6$ được $\\frac{40}{49}$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một khối khí lí tưởng đơn nguyên tử được biến đổi trạng thái với các quá trình được biểu diễn bởi đường đồ thị như hình vẽ. Cho hằng số $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.",
      svg: '<svg viewBox="0 0 360 225" width="360" height="225" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:12px;"><defs><marker id="arr-d7-p2a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-d7-p2c" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker></defs><line x1="55" y1="190" x2="325" y2="190" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d7-p2a)"/><line x1="55" y1="190" x2="55" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d7-p2a)"/><text x="328" y="194" fill="#0f172a" font-weight="600">V (cm³)</text><text x="36" y="20" fill="#0f172a" font-weight="600">p (kPa)</text><text x="43" y="204" fill="#334155">0</text><line x1="125" y1="60" x2="125" y2="190" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="195" y1="186" x2="195" y2="194" stroke="#1e293b"/><line x1="265" y1="60" x2="265" y2="190" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="55" y1="60" x2="125" y2="60" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="51" y1="125" x2="59" y2="125" stroke="#1e293b"/><line x1="55" y1="147" x2="265" y2="147" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="114" y="206" fill="#0f172a">200</text><text x="184" y="206" fill="#0f172a">400</text><text x="254" y="206" fill="#0f172a">600</text><text x="26" y="64" fill="#0f172a">200</text><text x="26" y="129" fill="#0f172a">100</text><line x1="125" y1="60" x2="198" y2="60" stroke="#1d4ed8" stroke-width="2.3" marker-end="url(#arr-d7-p2c)"/><line x1="198" y1="60" x2="265" y2="60" stroke="#1d4ed8" stroke-width="2.3"/><line x1="265" y1="60" x2="265" y2="108" stroke="#1d4ed8" stroke-width="2.3" marker-end="url(#arr-d7-p2c)"/><line x1="265" y1="108" x2="265" y2="147" stroke="#1d4ed8" stroke-width="2.3"/><path d="M 105 32 Q 150 112 290 155" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,3"/><path d="M 265 147 Q 175 118 125 60" fill="none" stroke="#1d4ed8" stroke-width="2.3"/><path d="M 192 115 L 184 109" stroke="#1d4ed8" stroke-width="2.3" marker-end="url(#arr-d7-p2c)"/><circle cx="125" cy="60" r="3.8" fill="#1e3a8a"/><circle cx="265" cy="60" r="3.8" fill="#1e3a8a"/><circle cx="265" cy="147" r="3.8" fill="#1e3a8a"/><text x="128" y="52" fill="#0f172a" font-weight="700">1</text><text x="271" y="56" fill="#0f172a" font-weight="700">2</text><text x="272" y="152" fill="#0f172a" font-weight="700">3</text><text x="108" y="25" fill="#475569" font-size="11">Đường đẳng nhiệt 300 K</text></svg>',
      statements: [
        {
          key: "a",
          text: "Ở trạng thái 1, khí có thể tích $200\\text{ cm}^3$.",
          answer: true,
          explanation: "Gióng điểm 1 xuống trục hoành $V$ đọc được $V_1 = 200\\text{ cm}^3$."
        },
        {
          key: "b",
          text: "Quá trình biến đổi từ trạng thái 1 sang trạng thái 2 là quá trình đẳng áp.",
          answer: true,
          explanation: "Đoạn $1 \\to 2$ nằm ngang song song trục $OV$ nên $p = 200\\text{ kPa} = \\text{const}$ (đẳng áp)."
        },
        {
          key: "c",
          text: "Số mol của khối khí làm tròn đến chữ số hàng phần mười là $1{,}6\\text{ mol}$.",
          answer: false,
          explanation: "$p_1 = 200\\cdot 10^3\\text{ Pa}$, $V_1 = 200\\text{ cm}^3 = 2\\cdot 10^{-4}\\text{ m}^3$, $T_1 = 300\\text{ K} \\Rightarrow n = \\frac{p_1 V_1}{R T_1} = \\frac{40}{2493} \\approx 0{,}016\\text{ mol} \\neq 1{,}6\\text{ mol}$."
        },
        {
          key: "d",
          text: "Áp suất của khối khí ở trạng thái 3 là $\\frac{200}{3}\\text{ Pa}$.",
          answer: false,
          explanation: "Trạng thái 1 và 3 cùng nằm trên đường đẳng nhiệt $300\\text{ K}$ nên $p_3 = \\frac{p_1 V_1}{V_3} = \\frac{200\\cdot 200}{600} = \\frac{200}{3}\\text{ kPa}$, không phải $\\frac{200}{3}\\text{ Pa}$."
        }
      ],
      explanation: {
        summary: "Đọc trực tiếp đồ thị $p - V$ chú ý thật kỹ đơn vị trục ($\\text{kPa}$ và $\\text{cm}^3$).",
        steps: "1. Tại trạng thái 1: $p_1 = 200\\text{ kPa} = 2\\cdot 10^5\\text{ Pa}$, $V_1 = 200\\text{ cm}^3 = 2\\cdot 10^{-4}\\text{ m}^3$, $T_1 = 300\\text{ K}$.<br/>2. Số mol: $n = \\frac{p_1 V_1}{R T_1} = \\frac{2\\cdot 10^5 \\cdot 2\\cdot 10^{-4}}{8{,}31 \\cdot 300} \\approx 0{,}016\\text{ mol}$.<br/>3. Quá trình $3 \\to 1$ đẳng nhiệt: $p_3 = p_1\\frac{V_1}{V_3} = 200\\cdot\\frac{200}{600} = \\frac{200}{3}\\text{ kPa} \\approx 66\\,667\\text{ Pa}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Sai – d) Sai</strong>. Cả ý c) và ý d) đều là bẫy đơn vị ($\text{cm}^3 \\to \\text{m}^3$ và $\\text{kPa} \\to \\text{Pa}$)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một học sinh dùng nhiệt kế để đo nhiệt độ trong lớp học buổi sáng ngày 8/12/2025 vào lúc 8 giờ là $20^\\circ\\text{C}$. Nhiệt độ trên tương ứng với nhiệt độ nào trong nhiệt giai Kelvin?",
      answer: 293,
      displayAnswer: "293",
      unit: "K",
      explanation: {
        summary: "Áp dụng công thức chuyển đổi giữa thang Celsius và thang Kelvin: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
        steps: "$T = 20 + 273 = 293\\text{ K}$.",
        analysis: "Đáp số: <strong>293</strong>."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Cần cung cấp một nhiệt lượng $Q$ nhỏ nhất để làm hóa hơi hoàn toàn $200\\text{ g}$ nước chứa trong một nhiệt lượng kế ở nhiệt độ $100^\\circ\\text{C}$ thông qua sự sôi. Cho nhiệt hóa hơi riêng của nước là $2{,}26\\cdot 10^6\\text{ J/kg}$. Giá trị $Q$ bằng bao nhiêu $\\text{MJ}$? (Kết quả làm tròn đến hàng phần trăm).",
      answer: 0.45,
      tolerance: 0.01,
      displayAnswer: "0,45",
      unit: "MJ",
      explanation: {
        summary: "Nước đã ở sẵn $100^\\circ\\text{C}$ nên chỉ cần tính nhiệt lượng hóa hơi $Q = m L$ với $m = 200\\text{ g} = 0{,}2\\text{ kg}$.",
        steps: "$Q = 0{,}2 \\cdot 2{,}26\\cdot 10^6 = 0{,}452\\cdot 10^6\\text{ J} = 0{,}452\\text{ MJ} \\approx 0{,}45\\text{ MJ}$.",
        analysis: "Đáp số: <strong>0,45</strong>."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Nung nóng một lượng không khí trong điều kiện đẳng áp, người ta thấy nhiệt độ của nó tăng thêm $6\\text{ K}$, còn thể tích tăng thêm $3\\%$ so với thể tích ban đầu. Nhiệt độ ban đầu của lượng không khí là bao nhiêu độ $\\text{K}$?",
      answer: 200,
      displayAnswer: "200",
      unit: "K",
      explanation: {
        summary: "Trong quá trình đẳng áp, $V$ tỉ lệ thuận với $T$ nên độ tăng tỉ đối của thể tích bằng độ tăng tỉ đối của nhiệt độ tuyệt đối.",
        steps: "$\\frac{\\Delta V}{V_1} = \\frac{\\Delta T}{T_1} \\Rightarrow 0{,}03 = \\frac{6}{T_1} \\Rightarrow T_1 = \\frac{6}{0{,}03} = 200\\text{ K}$.",
        analysis: "Đáp số: <strong>200</strong>."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình kín có thể tích không đổi chứa một khối lượng khí $m = 1{,}00\\text{ kg}$ ở áp suất $p_1 = 10^7\\text{ Pa}$. Lấy ở bình ra một lượng khí cho tới khi áp suất khí còn lại trong bình là $p_2 = 2{,}5\\cdot 10^6\\text{ Pa}$. Tính khối lượng khí lấy ra khỏi bình (tính theo đơn vị $\\text{kg}$, làm tròn đến hàng phần trăm), biết nhiệt độ khí không đổi.",
      answer: 0.75,
      tolerance: 0.01,
      displayAnswer: "0,75",
      unit: "kg",
      explanation: {
        summary: "Vì $V$ và $T$ không đổi, từ $pV = \\frac{m}{M}RT$ suy ra áp suất tỉ lệ thuận với khối lượng khí còn trong bình.",
        steps: "Khối lượng khí còn lại trong bình: $m_2 = m_1 \\cdot \\frac{p_2}{p_1} = 1{,}00 \\cdot \\frac{2{,}5\\cdot 10^6}{10^7} = 0{,}25\\text{ kg}$.<br/>Khối lượng khí đã lấy ra: $\\Delta m = m_1 - m_2 = 1{,}00 - 0{,}25 = 0{,}75\\text{ kg}$.",
        analysis: "Đáp số: <strong>0,75</strong>. Đọc kỹ câu hỏi: đề hỏi khối lượng khí LẤY RA ($0{,}75\\text{ kg}$), không phải lượng còn lại ($0{,}25\\text{ kg}$)."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Người ta thả miếng đồng có khối lượng $2\\text{ kg}$ vào $2\\text{ lít}$ nước. Miếng đồng nguội đi từ $80^\\circ\\text{C}$ đến $10^\\circ\\text{C}$. Lấy $c_{\\text{Cu}} = 380\\text{ J/(kg}\\cdot\\text{K)}$, $c_{\\text{H}_2\\text{O}} = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$. Tính nhiệt lượng tỏa ra của miếng đồng.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Nhiệt lượng tỏa ra của miếng đồng $Q_{\\text{tỏa}}$",
          answer: 53200,
          displayAnswer: "53200",
          unit: "J",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Đề bài chỉ yêu cầu tính nhiệt lượng tỏa ra của miếng đồng (dữ kiện $2\\text{ lít}$ nước và $c_{\\text{H}_2\\text{O}}$ là dữ kiện phụ).",
        steps: "$Q_{\\text{tỏa}} = m_{\\text{Cu}} c_{\\text{Cu}} (t_1 - t_2) = 2 \\cdot 380 \\cdot (80 - 10) = 53\\,200\\text{ J}$ (hay $53{,}2\\text{ kJ}$).",
        analysis: "Đáp số: <strong>53200 J</strong>."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Bình chứa được $4{,}0\\text{ g}$ khí hydrogen ($M_{\\text{H}_2} = 2\\text{ g/mol}$) ở $53^\\circ\\text{C}$ dưới áp suất $44{,}4\\cdot 10^5\\text{ N/m}^2$. Thay khí hydrogen bởi khí $X$ khác thì bình chứa được $8\\text{ g}$ khí mới ở $27^\\circ\\text{C}$ dưới áp suất $5{,}0\\cdot 10^5\\text{ N/m}^2$. Biết khí này là đơn chất. Khí $X$ thay khí hydrogen có khối lượng mol là bao nhiêu (làm tròn đến 1 chữ số thập phân)?",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "Khối lượng mol của khí $X$ ($M_X$)",
          answer: 32.7,
          tolerance: 0.8,
          displayAnswer: "32,7 (xấp xỉ 32 – khí O₂)",
          accepted: ["32.7", "32,7", "32.69", "32,69", "32"],
          unit: "g/mol",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Cùng một bình chứa nên thể tích $V$ như nhau. Áp dụng phương trình Clapeyron $pV = \\frac{m}{M}RT$ cho hai trường hợp.",
        steps: "Ta có $T_1 = 53 + 273 = 326\\text{ K}$, $T_2 = 27 + 273 = 300\\text{ K}$.<br/>Lập tỉ số: $\\frac{p_1}{p_2} = \\frac{m_1 T_1 / M_1}{m_2 T_2 / M_2} \\Rightarrow M_2 = M_1 \\cdot \\frac{m_2}{m_1} \\cdot \\frac{p_1}{p_2} \\cdot \\frac{T_2}{T_1}$.<br/>Thay số: $M_X = 2 \\cdot \\frac{8}{4{,}0} \\cdot \\frac{44{,}4\\cdot 10^5}{5{,}0\\cdot 10^5} \\cdot \\frac{300}{326} = \\frac{10\\,656}{326} \\approx 32{,}7\\text{ g/mol}$.",
        analysis: "Đáp số: <strong>32,7 g/mol</strong> (gần nhất với khí đơn chất oxygen $\\text{O}_2$ có $M = 32\\text{ g/mol}$). Hệ thống chấp nhận cả $32{,}7$ và $32$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một khối khí helium ($M = 4\\text{ g/mol}$) có khối lượng $1\\text{ g}$ trong xi-lanh, biến đổi trạng thái được mô tả như hình bên. Xác định nhiệt độ $T_2$ và áp suất $p_3$ (theo đơn vị $\\text{kPa}$, làm tròn đến hàng phần mười, lấy $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$).",
      svg: '<svg viewBox="0 0 340 220" width="340" height="220" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d7-p4a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-d7-p4c" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/></marker></defs><line x1="60" y1="185" x2="310" y2="185" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d7-p4a)"/><line x1="60" y1="185" x2="60" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d7-p4a)"/><text x="292" y="175" fill="#0f172a" font-weight="600">T (K)</text><text x="42" y="20" fill="#0f172a" font-weight="600">V (ℓ)</text><text x="44" y="200" fill="#334155">O</text><line x1="60" y1="185" x2="180" y2="105" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,4"/><line x1="180" y1="105" x2="180" y2="185" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="240" y1="105" x2="240" y2="185" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="105" x2="180" y2="105" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="65" x2="240" y2="65" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="167" y="202" fill="#0f172a">300</text><text x="232" y="202" fill="#0f172a">T₂</text><text x="32" y="109" fill="#0f172a">4,2</text><text x="32" y="69" fill="#0f172a">6,3</text><line x1="180" y1="105" x2="212" y2="84" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-d7-p4c)"/><line x1="212" y1="84" x2="240" y2="65" stroke="#d97706" stroke-width="2.4"/><line x1="240" y1="65" x2="240" y2="88" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-d7-p4c)"/><line x1="240" y1="88" x2="240" y2="105" stroke="#d97706" stroke-width="2.4"/><line x1="240" y1="105" x2="208" y2="105" stroke="#d97706" stroke-width="2.4" marker-end="url(#arr-d7-p4c)"/><line x1="208" y1="105" x2="180" y2="105" stroke="#d97706" stroke-width="2.4"/><circle cx="180" cy="105" r="3.8" fill="#b45309"/><circle cx="240" cy="65" r="3.8" fill="#b45309"/><circle cx="240" cy="105" r="3.8" fill="#b45309"/><text x="160" y="96" fill="#0f172a" font-weight="700">(1)</text><text x="246" y="62" fill="#0f172a" font-weight="700">(2)</text><text x="247" y="110" fill="#0f172a" font-weight="700">(3)</text></svg>',
      subQuestions: [
        {
          id: "p4-3-a",
          label: "Nhiệt độ $T_2$",
          answer: 450,
          displayAnswer: "450",
          unit: "K",
          points: 0.5
        },
        {
          id: "p4-3-b",
          label: "Áp suất $p_3$ (theo đơn vị $\\text{kPa}$, làm tròn đến hàng phần mười)",
          answer: 222.6,
          tolerance: 1.5,
          displayAnswer: "222,6",
          unit: "kPa",
          points: 0.5
        }
      ],
      explanation: {
        summary: "Đồ thị $V - T$ cho thấy: $(1) \\to (2)$ là đường thẳng kéo dài qua gốc $O$ (đẳng áp); $(2) \\to (3)$ vuông góc trục $OT$ (đẳng nhiệt, $T_3 = T_2$); $(3) \\to (1)$ đẳng tích ($V_3 = V_1 = 4{,}2\\text{ lít}$).",
        steps: "1. Từ quá trình đẳng áp $(1) \\to (2)$:<br/>$\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\Rightarrow T_2 = T_1 \\cdot \\frac{V_2}{V_1} = 300 \\cdot \\frac{6{,}3}{4{,}2} = 450\\text{ K}$.<br/>2. Số mol khí helium: $n = \\frac{m}{M} = \\frac{1}{4} = 0{,}25\\text{ mol}$.<br/>Tại trạng thái (3): $T_3 = T_2 = 450\\text{ K}$, $V_3 = 4{,}2\\text{ lít} = 4{,}2\\cdot 10^{-3}\\text{ m}^3$.<br/>Áp suất $p_3 = \\frac{n R T_3}{V_3} = \\frac{0{,}25 \\cdot 8{,}31 \\cdot 450}{4{,}2\\cdot 10^{-3}} \\approx 222\\,589\\text{ Pa} \\approx 222{,}6\\text{ kPa}$.",
        analysis: "Đáp số: <strong>$T_2 = 450\\text{ K}$</strong> và <strong>$p_3 \\approx 222{,}6\\text{ kPa}$</strong> (hoặc $2{,}23\\cdot 10^5\\text{ Pa}$)."
      }
    }
  ]
};
