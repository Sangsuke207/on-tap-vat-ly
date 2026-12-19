window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-13"] = {
  id: "ly12-de-13",
  grade: 12,
  title: "Đề 13 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: THPT Quang Trung – Đề Tham Khảo 02",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Các ý [Luyện thêm] ở Phần IV không tính vào thang điểm 10 chính thức.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Trên nắp nồi nước đang sôi có những giọt nước nhỏ. Các giọt này chủ yếu hình thành do",
      options: [
        { key: "A", text: "nước thăng hoa." },
        { key: "B", text: "nước đông đặc." },
        { key: "C", text: "hơi nước ngưng tụ." },
        { key: "D", text: "hơi nước nóng chảy." }
      ],
      answer: "C",
      explanation: {
        summary: "Hơi nước bốc lên từ nồi gặp nắp nồi có nhiệt độ thấp hơn, tỏa nhiệt và chuyển từ thể khí sang thể lỏng.",
        steps: "Hơi nước (thể khí) $\\xrightarrow{\\text{ngưng tụ}}$ giọt nước (thể lỏng).",
        analysis: "Chọn <strong>C</strong>. Thăng hoa là rắn → khí, đông đặc là lỏng → rắn; \"hơi nước nóng chảy\" là cách nói sai về mặt vật lí."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Khi cọ xát hai bàn tay vào nhau, nội năng của chúng tăng chủ yếu do",
      options: [
        { key: "A", text: "bức xạ nhiệt từ Mặt Trời." },
        { key: "B", text: "thực hiện công." },
        { key: "C", text: "ngưng tụ hơi nước." },
        { key: "D", text: "sự đối lưu của không khí." }
      ],
      answer: "B",
      explanation: {
        summary: "Có hai cách làm thay đổi nội năng: thực hiện công và truyền nhiệt. Cọ xát là tác dụng lực làm vật dịch chuyển, tức là thực hiện công.",
        steps: "Công của lực ma sát khi cọ xát chuyển hóa thành nội năng của hai bàn tay ($\\Delta U = A > 0$).",
        analysis: "Chọn <strong>B</strong>. Bức xạ và đối lưu là các hình thức truyền nhiệt, không phải nguyên nhân chính ở đây."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí bị nén từ thể tích $5\\text{ lít}$ xuống $2\\text{ lít}$ ở áp suất không đổi $200\\text{ kPa}$ và truyền ra ngoài $850\\text{ J}$ nhiệt lượng. Độ lớn độ biến thiên nội năng là",
      options: [
        { key: "A", text: "$250\\text{ J}$." },
        { key: "B", text: "$1\\,450\\text{ J}$." },
        { key: "C", text: "$600\\text{ J}$." },
        { key: "D", text: "$850\\text{ J}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Khí bị nén nên nhận công ($A > 0$); khí truyền nhiệt ra ngoài nên $Q = -850\\text{ J}$.",
        steps: "Công khí nhận được: $A = p|\\Delta V| = 200\\cdot 10^3 \\cdot (5 - 2)\\cdot 10^{-3} = 600\\text{ J}$.<br/>Định luật I: $\\Delta U = Q + A = -850 + 600 = -250\\text{ J}$.<br/>Suy ra $|\\Delta U| = 250\\text{ J}$ (nội năng giảm).",
        analysis: "Chọn <strong>A</strong>. Bẫy: cộng $850 + 600 = 1\\,450\\text{ J}$ (đáp án B) do không để ý khí tỏa nhiệt thì $Q < 0$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Nhiệt độ $0^\\circ\\text{C}$ tương ứng gần đúng với nhiệt độ nào trong thang Kelvin?",
      options: [
        { key: "A", text: "$0\\text{ K}$." },
        { key: "B", text: "$273\\text{ K}$." },
        { key: "C", text: "$100\\text{ K}$." },
        { key: "D", text: "$373\\text{ K}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Quan hệ giữa thang Kelvin và thang Celsius: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
        steps: "$T = 0 + 273 = 273\\text{ K}$.",
        analysis: "Chọn <strong>B</strong>. $0\\text{ K}$ là độ không tuyệt đối ($-273^\\circ\\text{C}$), còn $373\\text{ K}$ ứng với $100^\\circ\\text{C}$."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Hai mẫu nước đá ở $0^\\circ\\text{C}$ có khối lượng $m$ và $3m$. Nhiệt lượng cần để làm nóng chảy hoàn toàn mẫu thứ hai bằng",
      options: [
        { key: "A", text: "$1/3$ lần mẫu thứ nhất." },
        { key: "B", text: "$9$ lần mẫu thứ nhất." },
        { key: "C", text: "$3$ lần mẫu thứ nhất." },
        { key: "D", text: "mẫu thứ nhất." }
      ],
      answer: "C",
      explanation: {
        summary: "Nhiệt lượng nóng chảy $Q = \\lambda m$ tỉ lệ thuận với khối lượng chất rắn (cùng chất, cùng ở nhiệt độ nóng chảy).",
        steps: "$\\frac{Q_2}{Q_1} = \\frac{\\lambda \\cdot 3m}{\\lambda \\cdot m} = 3$.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Trong chất khí, khoảng cách giữa các phân tử so với kích thước của chúng thường",
      options: [
        { key: "A", text: "bằng nhau." },
        { key: "B", text: "rất nhỏ." },
        { key: "C", text: "rất lớn." },
        { key: "D", text: "luôn bằng $0$." }
      ],
      answer: "C",
      explanation: {
        summary: "Ở thể khí, các phân tử ở rất xa nhau, khoảng cách giữa chúng lớn hơn rất nhiều lần kích thước phân tử.",
        steps: "Đó là lí do chất khí dễ bị nén và lực tương tác giữa các phân tử khí rất yếu.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Chuyển động Brown của các hạt nhỏ lơ lửng trong chất lỏng là bằng chứng về",
      options: [
        { key: "A", text: "sự đứng yên của các phân tử." },
        { key: "B", text: "sự biến mất của lực tương tác." },
        { key: "C", text: "sự chuyển động có hướng của chất lỏng." },
        { key: "D", text: "chuyển động nhiệt của các phân tử." }
      ],
      answer: "D",
      explanation: {
        summary: "Các hạt Brown chuyển động hỗn loạn do bị các phân tử chất lỏng (đang chuyển động nhiệt hỗn loạn) va chạm không đều từ mọi phía.",
        steps: "Chuyển động hỗn loạn của hạt Brown phản ánh gián tiếp chuyển động nhiệt hỗn loạn, không ngừng của các phân tử chất lỏng.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Đường đẳng nhiệt của một lượng khí lí tưởng trong hệ tọa độ $p - V$ có dạng",
      options: [
        { key: "A", text: "đường thẳng qua gốc O." },
        { key: "B", text: "đường thẳng ngang." },
        { key: "C", text: "đường thẳng đứng." },
        { key: "D", text: "một nhánh hypebol." }
      ],
      answer: "D",
      explanation: {
        summary: "Quá trình đẳng nhiệt tuân theo định luật Boyle: $pV = \\text{hằng số}$.",
        steps: "$p = \\frac{\\text{const}}{V}$ là hàm tỉ lệ nghịch, đồ thị trong hệ $p - V$ (với $p, V > 0$) là một nhánh hypebol.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Trong hệ tọa độ $V - T$ ($T$ tính bằng $\\text{K}$), đường biểu diễn quá trình đẳng áp của một lượng khí lí tưởng là",
      options: [
        { key: "A", text: "đường thẳng ngang." },
        { key: "B", text: "đường thẳng đứng." },
        { key: "C", text: "một nhánh hypebol." },
        { key: "D", text: "đường thẳng có phần kéo dài qua O." }
      ],
      answer: "D",
      explanation: {
        summary: "Theo định luật Charles, trong quá trình đẳng áp $V = \\text{const}\\cdot T$, tức $V$ tỉ lệ thuận với $T$.",
        steps: "Đồ thị hàm tỉ lệ thuận trong hệ $V - T$ là đường thẳng mà phần kéo dài đi qua gốc tọa độ O (phần gần $T = 0$ vẽ nét đứt vì không đạt được).",
        analysis: "Chọn <strong>D</strong>. Đường thẳng ngang trong hệ $V - T$ là đường đẳng tích; đường thẳng đứng là đường đẳng nhiệt."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Hai lượng khí lí tưởng có cùng số mol, được làm nóng đẳng áp với cùng độ tăng nhiệt độ. Áp suất của lượng thứ nhất gấp đôi lượng thứ hai. Độ tăng thể tích của chúng thỏa mãn",
      options: [
        { key: "A", text: "$\\Delta V_1 = 2\\Delta V_2$." },
        { key: "B", text: "$\\Delta V_1 = \\Delta V_2/2$." },
        { key: "C", text: "$\\Delta V_1 = \\Delta V_2$." },
        { key: "D", text: "$\\Delta V_1 = 4\\Delta V_2$." }
      ],
      answer: "B",
      explanation: {
        summary: "Với quá trình đẳng áp, từ $pV = nRT$ suy ra $p\\Delta V = nR\\Delta T$.",
        steps: "Cùng $n$, cùng $\\Delta T$ nên $p_1 \\Delta V_1 = p_2 \\Delta V_2$.<br/>Với $p_1 = 2p_2$: $2p_2 \\Delta V_1 = p_2 \\Delta V_2 \\Rightarrow \\Delta V_1 = \\frac{\\Delta V_2}{2}$.",
        analysis: "Chọn <strong>B</strong>. Áp suất càng lớn thì độ tăng thể tích càng nhỏ (tỉ lệ nghịch)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Với một lượng khí lí tưởng xác định, nếu $p$, $V$ và $T$ lần lượt là áp suất, thể tích và nhiệt độ tuyệt đối, tích $pV$ tỉ lệ thuận với",
      options: [
        { key: "A", text: "$T$." },
        { key: "B", text: "$1/T$." },
        { key: "C", text: "$T^2$." },
        { key: "D", text: "$\\sqrt{T}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Phương trình trạng thái khí lí tưởng: $\\frac{pV}{T} = \\text{hằng số}$ (hay $pV = nRT$).",
        steps: "$pV = nR\\cdot T$ với $nR$ không đổi nên $pV \\sim T$.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình cứng $10\\text{ lít}$ chứa nitrogen ở $300\\text{ K}$ và $249{,}3\\text{ kPa}$. Rút bớt khí, sau đó đưa bình về $300\\text{ K}$, áp suất còn $149{,}58\\text{ kPa}$. Biết $M = 28\\text{ g/mol}$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Khối lượng khí đã rút là",
      options: [
        { key: "A", text: "$11{,}2\\text{ g}$." },
        { key: "B", text: "$16{,}8\\text{ g}$." },
        { key: "C", text: "$28\\text{ g}$." },
        { key: "D", text: "$4\\text{ g}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Bình cứng nên $V = 10\\cdot 10^{-3}\\text{ m}^3$ không đổi, nhiệt độ đầu và cuối đều là $300\\text{ K}$. Dùng $pV = nRT$ tính số mol trước và sau khi rút.",
        steps: "Ban đầu: $n_1 = \\frac{p_1 V}{RT} = \\frac{249{,}3\\cdot 10^3 \\cdot 10^{-2}}{8{,}31 \\cdot 300} = \\frac{2\\,493}{2\\,493} = 1\\text{ mol}$.<br/>Sau khi rút: $n_2 = \\frac{149{,}58\\cdot 10^3 \\cdot 10^{-2}}{2\\,493} = \\frac{1\\,495{,}8}{2\\,493} = 0{,}6\\text{ mol}$.<br/>Khối lượng khí đã rút: $\\Delta m = (n_1 - n_2)M = 0{,}4 \\cdot 28 = 11{,}2\\text{ g}$.",
        analysis: "Chọn <strong>A</strong>. Đáp án B ($16{,}8\\text{ g}$) là khối lượng khí <em>còn lại</em> trong bình, đáp án C ($28\\text{ g}$) là khối lượng ban đầu — đọc kỹ đề hỏi khí đã rút."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một ống thủy tinh có tiết diện đều, một đầu kín; cột khí bị giữ bởi giọt thủy ngân. Khi đặt ống nằm ngang, cột khí dài $24\\text{ cm}$ ở áp suất $100\\text{ kPa}$. Dịch chuyển giọt bằng cách tăng áp suất ngoài, nhiệt độ khí không đổi, bỏ qua sức căng mặt ngoài.",
      statements: [
        {
          key: "a",
          text: "Đường đẳng nhiệt trong hệ tọa độ $p - T$ ($T$ nằm ngang) song song với trục $T$.",
          answer: false,
          explanation: "Trong quá trình đẳng nhiệt, $T$ không đổi còn $p$ thay đổi nên đường biểu diễn là đường thẳng vuông góc với trục $T$ (song song với trục $p$), không song song với trục $T$."
        },
        {
          key: "b",
          text: "Đối với cột khí, tích áp suất và thể tích không đổi.",
          answer: true,
          explanation: "Lượng khí xác định, nhiệt độ không đổi nên theo định luật Boyle $pV = \\text{hằng số}$."
        },
        {
          key: "c",
          text: "Khi áp suất tăng đến $120\\text{ kPa}$, chiều dài cột khí còn $18\\text{ cm}$.",
          answer: false,
          explanation: "Ống tiết diện đều nên $V = S\\ell$, suy ra $p_1\\ell_1 = p_2\\ell_2 \\Rightarrow \\ell_2 = \\frac{100 \\cdot 24}{120} = 20\\text{ cm} \\neq 18\\text{ cm}$."
        },
        {
          key: "d",
          text: "Muốn cột khí ngắn đi $8\\text{ cm}$ so với ban đầu, cần tăng áp suất thêm $50\\text{ kPa}$.",
          answer: true,
          explanation: "$\\ell_3 = 24 - 8 = 16\\text{ cm} \\Rightarrow p_3 = \\frac{100 \\cdot 24}{16} = 150\\text{ kPa}$. Độ tăng áp suất: $150 - 100 = 50\\text{ kPa}$."
        }
      ],
      explanation: {
        summary: "Cột khí trong ống tiết diện đều $S$, nhiệt độ không đổi: áp dụng định luật Boyle với $V = S\\ell$ nên $p\\ell = \\text{hằng số}$.",
        steps: "1. $p_1 \\ell_1 = 100 \\cdot 24 = 2\\,400\\text{ kPa}\\cdot\\text{cm}$.<br/>2. Ở $p_2 = 120\\text{ kPa}$: $\\ell_2 = \\frac{2\\,400}{120} = 20\\text{ cm}$.<br/>3. Ở $\\ell_3 = 16\\text{ cm}$: $p_3 = \\frac{2\\,400}{16} = 150\\text{ kPa}$, tức tăng thêm $50\\text{ kPa}$.",
        analysis: "Đáp án: <strong>a) Sai – b) Đúng – c) Sai – d) Đúng</strong>. Ở ý a), nhớ: trong hệ $p - T$, đường đẳng nhiệt là đường thẳng đứng (vuông góc trục $T$), còn đường song song với trục $T$ là đường đẳng áp."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình chứa $12\\text{ g}$ khí lí tưởng, thể tích $3\\text{ lít}$. Tốc độ căn quân phương của các phân tử là $300\\text{ m/s}$. Bỏ qua tương tác giữa các phân tử ngoài va chạm.",
      statements: [
        {
          key: "a",
          text: "Áp suất phụ thuộc vào khối lượng riêng của khí và trung bình bình phương tốc độ phân tử.",
          answer: true,
          explanation: "Theo phương trình cơ bản của thuyết động học phân tử: $p = \\frac{1}{3}\\rho\\overline{v^2}$."
        },
        {
          key: "b",
          text: "Nếu tốc độ căn quân phương tăng gấp đôi còn khối lượng riêng giữ nguyên, áp suất tăng gấp đôi.",
          answer: false,
          explanation: "$p \\sim \\overline{v^2} = v_{\\text{cqp}}^2$. Khi $v_{\\text{cqp}}$ tăng gấp đôi thì $\\overline{v^2}$ tăng $4$ lần nên áp suất tăng gấp $4$ lần."
        },
        {
          key: "c",
          text: "Khối lượng riêng của khí bằng $0{,}4\\text{ kg/m}^3$.",
          answer: false,
          explanation: "$\\rho = \\frac{m}{V} = \\frac{12\\cdot 10^{-3}}{3\\cdot 10^{-3}} = 4\\text{ kg/m}^3 \\neq 0{,}4\\text{ kg/m}^3$."
        },
        {
          key: "d",
          text: "Nếu thể tích giảm còn $2\\text{ lít}$ và tốc độ căn quân phương tăng đến $400\\text{ m/s}$ thì áp suất đạt $320\\text{ kPa}$.",
          answer: true,
          explanation: "$\\rho' = \\frac{12\\cdot 10^{-3}}{2\\cdot 10^{-3}} = 6\\text{ kg/m}^3$; $p' = \\frac{1}{3}\\cdot 6 \\cdot 400^2 = 2 \\cdot 160\\,000 = 320\\,000\\text{ Pa} = 320\\text{ kPa}$."
        }
      ],
      explanation: {
        summary: "Dùng công thức áp suất chất khí theo thuyết động học phân tử: $p = \\frac{1}{3}\\rho\\overline{v^2}$, với $\\overline{v^2} = v_{\\text{cqp}}^2$ và $\\rho = \\frac{m}{V}$.",
        steps: "1. Ban đầu: $\\rho = \\frac{12\\text{ g}}{3\\text{ lít}} = 4\\text{ kg/m}^3$; $p = \\frac{1}{3}\\cdot 4 \\cdot 300^2 = 120\\,000\\text{ Pa} = 120\\text{ kPa}$.<br/>2. Trạng thái mới: $\\rho' = 6\\text{ kg/m}^3$, $v' = 400\\text{ m/s}$: $p' = \\frac{1}{3}\\cdot 6\\cdot 160\\,000 = 320\\text{ kPa}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Sai – c) Sai – d) Đúng</strong>. Mẹo đổi nhanh: $1\\text{ g/lít} = 1\\text{ kg/m}^3$, nên $12\\text{ g}/3\\text{ lít} = 4\\text{ kg/m}^3$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một nhiệt kế có thang Fahrenheit. Biết $t_F = 1{,}8t_C + 32$. Khi nhiệt kế chỉ $95^\\circ\\text{F}$, nhiệt độ tương ứng là bao nhiêu $\\text{K}$? Lấy $T = t_C + 273$.",
      answer: 308,
      displayAnswer: "308",
      unit: "K",
      explanation: {
        summary: "Đổi từ độ Fahrenheit sang độ Celsius, rồi từ độ Celsius sang kelvin.",
        steps: "$t_C = \\frac{t_F - 32}{1{,}8} = \\frac{95 - 32}{1{,}8} = \\frac{63}{1{,}8} = 35^\\circ\\text{C}$.<br/>$T = 35 + 273 = 308\\text{ K}$.",
        analysis: "Đáp số: <strong>308</strong>. Nhớ trừ $32$ trước rồi mới chia cho $1{,}8$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Dẫn hơi nước ở $100^\\circ\\text{C}$ vào $0{,}5\\text{ kg}$ nước ở $20^\\circ\\text{C}$. Toàn bộ hơi ngưng tụ, nước tạo thành nguội đến nhiệt độ cân bằng $40^\\circ\\text{C}$. Bỏ qua nhiệt lượng trao đổi với bình và môi trường. Cho $c = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$, $L = 2{,}26\\cdot 10^6\\text{ J/kg}$. Khối lượng hơi nước là bao nhiêu gam? Làm tròn đến phần nguyên.",
      answer: 17,
      displayAnswer: "17",
      unit: "g",
      explanation: {
        summary: "Hơi nước tỏa nhiệt qua hai giai đoạn: ngưng tụ ở $100^\\circ\\text{C}$ và nước ngưng tụ nguội từ $100^\\circ\\text{C}$ xuống $40^\\circ\\text{C}$. Nước lạnh thu nhiệt từ $20^\\circ\\text{C}$ lên $40^\\circ\\text{C}$.",
        steps: "Nhiệt lượng nước lạnh thu vào: $Q_{\\text{thu}} = 0{,}5 \\cdot 4\\,200 \\cdot (40 - 20) = 42\\,000\\text{ J}$.<br/>Nhiệt lượng hơi tỏa ra: $Q_{\\text{tỏa}} = m(L + c\\cdot 60) = m(2\\,260\\,000 + 252\\,000) = 2\\,512\\,000\\,m$.<br/>Cân bằng nhiệt: $2\\,512\\,000\\,m = 42\\,000 \\Rightarrow m \\approx 0{,}01672\\text{ kg} \\approx 16{,}72\\text{ g}$.<br/>Làm tròn: $m \\approx 17\\text{ g}$.",
        analysis: "Đáp số: <strong>17</strong>. Nếu quên phần nhiệt tỏa ra khi nước ngưng tụ nguội từ $100^\\circ\\text{C}$ xuống $40^\\circ\\text{C}$ sẽ được $m \\approx 18{,}6\\text{ g}$ (sai)."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định ở $320\\text{ K}$ có khối lượng riêng $1{,}5\\text{ kg/m}^3$. Làm nóng đẳng áp đến khi khối lượng riêng còn $1{,}2\\text{ kg/m}^3$. Nhiệt độ cuối bằng bao nhiêu $\\text{K}$?",
      answer: 400,
      displayAnswer: "400",
      unit: "K",
      explanation: {
        summary: "Khối lượng khí không đổi nên $\\rho = \\frac{m}{V} \\sim \\frac{1}{V}$. Quá trình đẳng áp: $V \\sim T$, suy ra $\\rho \\sim \\frac{1}{T}$ hay $\\rho T = \\text{const}$.",
        steps: "$\\rho_1 T_1 = \\rho_2 T_2 \\Rightarrow T_2 = T_1 \\cdot \\frac{\\rho_1}{\\rho_2} = 320 \\cdot \\frac{1{,}5}{1{,}2} = 400\\text{ K}$.",
        analysis: "Đáp số: <strong>400</strong>. Khối lượng riêng tỉ lệ nghịch với nhiệt độ tuyệt đối trong quá trình đẳng áp, nên khi $\\rho$ giảm thì $T$ tăng."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình cứng kín chứa khí lí tưởng. Áp kế đo áp suất dư so với khí quyển chỉ $50\\text{ kPa}$ ở $300\\text{ K}$ và $100\\text{ kPa}$ ở $400\\text{ K}$. Áp suất khí quyển không đổi. Tính áp suất khí quyển theo $\\text{kPa}$.",
      answer: 100,
      displayAnswer: "100",
      unit: "kPa",
      explanation: {
        summary: "Bình cứng kín nên quá trình đẳng tích, áp dụng $\\frac{p}{T} = \\text{const}$ cho <em>áp suất tuyệt đối</em> $p = p_0 + p_{\\text{dư}}$.",
        steps: "$\\frac{p_0 + 50}{300} = \\frac{p_0 + 100}{400}$.<br/>$\\Rightarrow 400p_0 + 20\\,000 = 300p_0 + 30\\,000 \\Rightarrow 100p_0 = 10\\,000 \\Rightarrow p_0 = 100\\text{ kPa}$.",
        analysis: "Đáp số: <strong>100</strong>. Không được áp dụng định luật Charles trực tiếp cho số chỉ áp kế (áp suất dư), vì $\\frac{50}{300} \\neq \\frac{100}{400}$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Tính nhiệt lượng ($\\text{kJ}$) để làm nóng chảy hoàn toàn $250\\text{ g}$ nước đá ở $0^\\circ\\text{C}$. Biết $\\lambda = 3{,}36\\cdot 10^5\\text{ J/kg}$. Bỏ qua hao phí.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Nhiệt lượng cần cung cấp $Q$",
          answer: 84,
          displayAnswer: "84",
          unit: "kJ",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Nước đá đang ở nhiệt độ nóng chảy $0^\\circ\\text{C}$ nên chỉ cần nhiệt lượng nóng chảy: $Q = \\lambda m$, với $m = 250\\text{ g} = 0{,}25\\text{ kg}$.",
        steps: "$Q = \\lambda m = 3{,}36\\cdot 10^5 \\cdot 0{,}25 = 84\\,000\\text{ J} = 84\\text{ kJ}$.",
        analysis: "Đáp số: <strong>84 kJ</strong>. Nhớ đổi $250\\text{ g} = 0{,}25\\text{ kg}$ và đổi kết quả sang $\\text{kJ}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một quả bóng mềm chứa lượng khí lí tưởng xác định, ở mặt đất có $V_1 = 3\\text{ lít}$, $p_1 = 100\\text{ kPa}$, $T_1 = 300\\text{ K}$. Khi lên độ cao A, khí có $p_2 = 75\\text{ kPa}$, $T_2 = 270\\text{ K}$.",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "a) Tính thể tích khí ở độ cao A.",
          answer: 3.6,
          displayAnswer: "3,6",
          unit: "lít",
          points: 0.5
        },
        {
          id: "p4-2-b",
          label: "b) Ở độ cao B, khí có thể tích $4{,}5\\text{ lít}$ và nhiệt độ $270\\text{ K}$. Tính áp suất khí.",
          answer: 60,
          displayAnswer: "60",
          unit: "kPa",
          points: 0.5
        },
        {
          id: "p4-2-c",
          label: "c) [Luyện thêm] Ở độ cao B, thể tích khí tăng bao nhiêu phần trăm so với mặt đất?",
          answer: 50,
          displayAnswer: "50",
          unit: "%",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-2-d",
          label: "d) [Luyện thêm] Nếu ở độ cao B bóng được làm lạnh đẳng áp tới $240\\text{ K}$, thể tích khí bằng bao nhiêu?",
          answer: 4,
          displayAnswer: "4",
          unit: "lít",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Lượng khí xác định nên phương trình trạng thái $\\frac{pV}{T} = \\text{const}$ áp dụng được giữa mọi trạng thái. Hằng số: $\\frac{p_1 V_1}{T_1} = \\frac{100 \\cdot 3}{300} = 1\\text{ kPa}\\cdot\\text{lít/K}$.",
        steps: "<strong>a)</strong> $V_2 = \\frac{p_1 V_1 T_2}{T_1 p_2} = \\frac{100 \\cdot 3 \\cdot 270}{300 \\cdot 75} = 3{,}6\\text{ lít}$.<br/><strong>b)</strong> $p_B = \\frac{p_1 V_1 T_B}{T_1 V_B} = \\frac{100 \\cdot 3 \\cdot 270}{300 \\cdot 4{,}5} = 60\\text{ kPa}$.<br/><strong>c)</strong> $\\frac{V_B - V_1}{V_1}\\cdot 100\\% = \\frac{4{,}5 - 3}{3}\\cdot 100\\% = 50\\%$.<br/><strong>d)</strong> Đẳng áp ở $60\\text{ kPa}$: $V' = V_B \\cdot \\frac{T'}{T_B} = 4{,}5 \\cdot \\frac{240}{270} = 4\\text{ lít}$.",
        analysis: "Mẹo: vì $\\frac{pV}{T} = 1$ (đơn vị $\\text{kPa}\\cdot\\text{lít/K}$) nên mọi trạng thái đều thỏa $pV = T$, tính nhẩm rất nhanh: $V_2 = 270/75 = 3{,}6$; $p_B = 270/4{,}5 = 60$; $V' = 240/60 = 4$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định biến đổi theo chu trình trên đồ thị $V - T$ như hình vẽ. Biết áp suất ở trạng thái (1) là $150\\text{ kPa}$. Đoạn $(3) \\to (1)$ có phần kéo dài đi qua O.",
      svg: '<svg viewBox="0 0 380 230" width="380" height="230" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d13-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-d13-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker></defs><line x1="60" y1="195" x2="345" y2="195" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d13-ax)"/><line x1="60" y1="195" x2="60" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d13-ax)"/><text x="352" y="199" fill="#0f172a" font-weight="600">T (K)</text><text x="66" y="24" fill="#0f172a" font-weight="600">V (lít)</text><text x="48" y="212" fill="#334155">0</text><line x1="60" y1="195" x2="200" y2="115" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/><line x1="200" y1="115" x2="200" y2="195" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="270" y1="115" x2="270" y2="195" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="115" x2="200" y2="115" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="75" x2="270" y2="75" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="189" y="213" fill="#0f172a">200</text><text x="259" y="213" fill="#0f172a">300</text><text x="44" y="119" fill="#0f172a">2</text><text x="44" y="79" fill="#0f172a">3</text><line x1="270" y1="75" x2="270" y2="97" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d13-cy)"/><line x1="270" y1="97" x2="270" y2="115" stroke="#1d4ed8" stroke-width="2.4"/><line x1="270" y1="115" x2="233" y2="115" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d13-cy)"/><line x1="233" y1="115" x2="200" y2="115" stroke="#1d4ed8" stroke-width="2.4"/><line x1="200" y1="115" x2="237" y2="93.9" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d13-cy)"/><line x1="237" y1="93.9" x2="270" y2="75" stroke="#1d4ed8" stroke-width="2.4"/><circle cx="270" cy="75" r="4" fill="#1e3a8a"/><circle cx="270" cy="115" r="4" fill="#1e3a8a"/><circle cx="200" cy="115" r="4" fill="#1e3a8a"/><text x="278" y="70" fill="#0f172a" font-weight="700">(1)</text><text x="278" y="133" fill="#0f172a" font-weight="700">(2)</text><text x="180" y="133" fill="#0f172a" font-weight="700">(3)</text></svg>',
      subQuestions: [
        {
          id: "p4-3-a1",
          label: "a1) Tính áp suất ở trạng thái (2) ($p_2$).",
          answer: 225,
          displayAnswer: "225",
          unit: "kPa",
          points: 0.25
        },
        {
          id: "p4-3-a2",
          label: "a2) Tính áp suất ở trạng thái (3) ($p_3$).",
          answer: 150,
          displayAnswer: "150",
          unit: "kPa",
          points: 0.25
        },
        {
          id: "p4-3-b",
          label: "b) Tính áp suất của khí khi nhiệt độ bằng $250\\text{ K}$ trên đoạn $(2) \\to (3)$.",
          answer: 187.5,
          displayAnswer: "187,5",
          unit: "kPa",
          points: 0.5
        },
        {
          id: "p4-3-c",
          label: "c) [Luyện thêm] Tính tỉ số khối lượng riêng ở (2) và (1) ($\\rho_2 / \\rho_1$).",
          answer: 1.5,
          displayAnswer: "1,5",
          unit: "",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-3-d",
          label: "d) [Luyện thêm] Tính công do khí thực hiện trong quá trình $(3) \\to (1)$.",
          answer: 150,
          displayAnswer: "150",
          unit: "J",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Đọc từ đồ thị: (1) có $T_1 = 300\\text{ K}, V_1 = 3\\text{ lít}, p_1 = 150\\text{ kPa}$; (2) có $T_2 = 300\\text{ K}, V_2 = 2\\text{ lít}$; (3) có $T_3 = 200\\text{ K}, V_3 = 2\\text{ lít}$. Quá trình $(1) \\to (2)$ đẳng nhiệt, $(2) \\to (3)$ đẳng tích, $(3) \\to (1)$ đẳng áp (đường thẳng kéo dài qua O trong hệ $V - T$).",
        steps: "<strong>a)</strong> $(1) \\to (2)$ đẳng nhiệt: $p_2 = p_1 \\cdot \\frac{V_1}{V_2} = 150 \\cdot \\frac{3}{2} = 225\\text{ kPa}$.<br/>$(2) \\to (3)$ đẳng tích: $p_3 = p_2 \\cdot \\frac{T_3}{T_2} = 225 \\cdot \\frac{200}{300} = 150\\text{ kPa}$ (khớp với $(3) \\to (1)$ là đẳng áp: $p_3 = p_1$).<br/><strong>b)</strong> Trên đoạn $(2) \\to (3)$, $V = 2\\text{ lít}$ không đổi: $p = p_2 \\cdot \\frac{T}{T_2} = 225 \\cdot \\frac{250}{300} = 187{,}5\\text{ kPa}$.<br/><strong>c)</strong> Khối lượng khí không đổi: $\\frac{\\rho_2}{\\rho_1} = \\frac{V_1}{V_2} = \\frac{3}{2} = 1{,}5$.<br/><strong>d)</strong> $(3) \\to (1)$ dãn nở đẳng áp ở $150\\text{ kPa}$: $A' = p\\,(V_1 - V_3) = 150\\cdot 10^3 \\cdot (3 - 2)\\cdot 10^{-3} = 150\\text{ J}$.",
        analysis: "Mấu chốt là nhận dạng các quá trình trên đồ thị $V - T$: đoạn thẳng đứng ($T$ không đổi) là đẳng nhiệt, đoạn nằm ngang ($V$ không đổi) là đẳng tích, đoạn thẳng có phần kéo dài qua O là đẳng áp. Kiểm tra: $p_3 = p_1 = 150\\text{ kPa}$ xác nhận kết quả câu a) chính xác."
      }
    }
  ]
};
