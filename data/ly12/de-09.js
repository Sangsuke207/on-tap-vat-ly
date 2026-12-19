window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-09"] = {
  id: "ly12-de-09",
  grade: 12,
  title: "Đề 09 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 2",
  durationMinutes: 45,
  constantsNote:
    "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Ở thể rắn, các phân tử",
      options: [
        { key: "A", text: "chuyển động hỗn loạn tự do về mọi phía." },
        { key: "B", text: "dao động quanh các vị trí cân bằng luôn thay đổi." },
        { key: "C", text: "dao động quanh các vị trí cân bằng cố định." },
        { key: "D", text: "hoàn toàn đứng yên." }
      ],
      answer: "C",
      explanation: {
        summary: "Ở thể rắn, lực tương tác giữa các phân tử rất mạnh giữ chúng ở gần nhau theo trật tự xác định.",
        steps: "Các phân tử chất rắn chỉ có thể dao động nhiệt xung quanh các vị trí cân bằng cố định.",
        analysis: "Chọn C. Phương án A là thể khí, phương án B là thể lỏng, còn phương án D sai vì phân tử luôn chuyển động nhiệt không ngừng."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Nội năng của một vật phụ thuộc vào",
      options: [
        { key: "A", text: "nhiệt độ và thể tích của vật." },
        { key: "B", text: "nhiệt độ, áp suất và khối lượng của vật." },
        { key: "C", text: "nhiệt độ và áp suất của vật." },
        { key: "D", text: "vận tốc và độ cao của vật." }
      ],
      answer: "A",
      explanation: {
        summary: "Nội năng là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật.",
        steps: "Động năng phân tử phụ thuộc vào nhiệt độ; thế năng tương tác phụ thuộc vào khoảng cách giữa các phân tử, tức là phụ thuộc vào thể tích của vật. Do đó $U = f(T, V)$.",
        analysis: "Chọn A. Vận tốc và độ cao (đáp án D) quyết định cơ năng, không phải nội năng."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Người ta thực hiện công $200\\text{ J}$ để nén khí trong một xilanh, đồng thời khí truyền ra môi trường xung quanh nhiệt lượng $60\\text{ J}$. Nội năng của khí",
      options: [
        { key: "A", text: "tăng $260\\text{ J}$." },
        { key: "B", text: "giảm $140\\text{ J}$." },
        { key: "C", text: "giảm $260\\text{ J}$." },
        { key: "D", text: "tăng $140\\text{ J}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Theo quy ước dấu của định luật I nhiệt động lực học: khí nhận công (bị nén) $\\Rightarrow A = +200\\text{ J}$; khí truyền nhiệt ra ngoài $\\Rightarrow Q = -60\\text{ J}$.",
        steps: "$\\Delta U = A + Q = +200 + (-60) = +140\\text{ J} > 0 \\Rightarrow$ nội năng tăng $140\\text{ J}$.",
        analysis: "Chọn D. Luôn xác định rõ chiều truyền năng lượng vào hệ ($+$) hay ra khỏi hệ ($-$)."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Mối liên hệ giữa nhiệt độ $T$ trong thang Kelvin và nhiệt độ $t$ trong thang Celsius là",
      options: [
        { key: "A", text: "$T = t - 273{,}15$." },
        { key: "B", text: "$T = t + 273{,}15$." },
        { key: "C", text: "$t = T + 273{,}15$." },
        { key: "D", text: "$T = 273{,}15\\cdot t$." }
      ],
      answer: "B",
      explanation: {
        summary: "Thang Kelvin có cùng độ chia với thang Celsius ($1\\text{ K} = 1\\,^\\circ\\text{C}$) nhưng gốc $0\\text{ K}$ ứng với $-273{,}15\\,^\\circ\\text{C}$.",
        steps: "Công thức chuyển đổi chuẩn: $T(\\text{K}) = t(^\\circ\\text{C}) + 273{,}15$.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Biết nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Nhiệt lượng cần cung cấp để đun nóng $2\\text{ kg}$ nước từ $25\\,^\\circ\\text{C}$ đến $100\\,^\\circ\\text{C}$ là",
      options: [
        { key: "A", text: "$630\\text{ kJ}$." },
        { key: "B", text: "$840\\text{ kJ}$." },
        { key: "C", text: "$210\\text{ kJ}$." },
        { key: "D", text: "$6300\\text{ kJ}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Cho $m = 2\\text{ kg}$, $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$, $\\Delta t = 100 - 25 = 75\\,^\\circ\\text{C}$.",
        steps: "$Q = m c \\Delta t = 2 \\cdot 4200 \\cdot 75 = 630000\\text{ J} = 630\\text{ kJ}$.",
        analysis: "Chọn A. Chú ý đổi từ J sang kJ (chia cho $1000$)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Chuyển động Brown của các hạt phấn hoa trong nước chứng tỏ",
      options: [
        { key: "A", text: "hạt phấn hoa là những sinh vật sống." },
        { key: "B", text: "nước có lực đẩy lên hạt phấn hoa." },
        { key: "C", text: "các phân tử nước chuyển động hỗn loạn không ngừng." },
        { key: "D", text: "các phân tử nước đứng yên." }
      ],
      answer: "C",
      explanation: {
        summary: "Các hạt phấn hoa chuyển động giật cục, hỗn loạn là kết quả của các va chạm không cân bằng từ mọi phía của các phân tử nước.",
        steps: "Chuyển động Brown là bằng chứng thực nghiệm trực tiếp chứng tỏ các phân tử nước chuyển động hỗn loạn không ngừng.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Bộ ba đại lượng nào sau đây là các thông số trạng thái của một lượng khí?",
      options: [
        { key: "A", text: "$p, V, m$." },
        { key: "B", text: "$p, m, T$." },
        { key: "C", text: "$V, m, T$." },
        { key: "D", text: "$p, V, T$." }
      ],
      answer: "D",
      explanation: {
        summary: "Trạng thái của một lượng khí xác định được đặc trưng đầy đủ bởi 3 thông số: áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$.",
        steps: "Bộ ba thông số trạng thái là $(p, V, T)$.",
        analysis: "Chọn D. Khối lượng $m$ đặc trưng cho lượng khí, không phải thông số biến đổi trạng thái của một lượng khí xác định."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong quá trình đẳng nhiệt của một lượng khí xác định, khi thể tích của khí giảm $2$ lần thì áp suất của khí",
      options: [
        { key: "A", text: "giảm $2$ lần." },
        { key: "B", text: "tăng $2$ lần." },
        { key: "C", text: "tăng $4$ lần." },
        { key: "D", text: "không đổi." }
      ],
      answer: "B",
      explanation: {
        summary: "Theo định luật Boyle, khi nhiệt độ không đổi thì áp suất tỉ lệ nghịch với thể tích: $pV = \\text{hằng số}$.",
        steps: "$V$ giảm 2 lần $\\Rightarrow p$ tăng 2 lần.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Hình bên là đồ thị biểu diễn hai đường đẳng tích của cùng một lượng khí xác định trong hệ toạ độ $(p, T)$. Mối quan hệ đúng giữa $V_1$ và $V_2$ là",
      image: "assets/images/ly12-bo8/image3.png",
      options: [
        { key: "A", text: "$V_1 < V_2$." },
        { key: "B", text: "$V_1 > V_2$." },
        { key: "C", text: "$V_1 = V_2$." },
        { key: "D", text: "$V_1 \\ge V_2$." }
      ],
      answer: "A",
      explanation: {
        summary: "Từ phương trình trạng thái $pV = nRT \\Rightarrow p = \\left(\\dfrac{nR}{V}\\right) T$. Đường đẳng tích có độ dốc tỉ lệ nghịch với thể tích $V$.",
        steps: "Kẻ một đường thẳng đứng $T = T_0 = \\text{const}$ cắt hai đường đẳng tích tại hai điểm có áp suất $p_1$ và $p_2$. Từ đồ thị thấy $p_1 > p_2$. Vì cùng $T_0$ nên theo định luật Boyle $p_1 V_1 = p_2 V_2 \\Rightarrow V_1 < V_2$.",
        analysis: "Chọn A. Mẹo nhớ nhanh trong hệ $(p, T)$: đường đẳng tích nằm trên (dốc hơn) ứng với thể tích nhỏ hơn."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một bình kín chứa khí ở $27\\,^\\circ\\text{C}$ và áp suất $1{,}5\\text{ atm}$. Nung nóng đẳng tích khí trong bình đến $127\\,^\\circ\\text{C}$ thì áp suất khí là",
      options: [
        { key: "A", text: "$7{,}05\\text{ atm}$." },
        { key: "B", text: "$1{,}125\\text{ atm}$." },
        { key: "C", text: "$2\\text{ atm}$." },
        { key: "D", text: "$2{,}5\\text{ atm}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Quá trình đẳng tích với $T_1 = 27 + 273 = 300\\text{ K}$, $p_1 = 1{,}5\\text{ atm}$, $T_2 = 127 + 273 = 400\\text{ K}$.",
        steps: "$\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2} \\Rightarrow p_2 = 1{,}5 \\cdot \\dfrac{400}{300} = 2\\text{ atm}$.",
        analysis: "Chọn C. Đáp án nhiễu A ($7{,}05\\text{ atm}$) xuất hiện nếu quên đổi sang Kelvin ($1{,}5 \\cdot 127/27$)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Trong phương trình Clapeyron $pV = nRT$, đại lượng $n$ là",
      options: [
        { key: "A", text: "số phân tử khí." },
        { key: "B", text: "khối lượng khí." },
        { key: "C", text: "mật độ phân tử khí." },
        { key: "D", text: "số mol khí." }
      ],
      answer: "D",
      explanation: {
        summary: "Phương trình Clapeyron viết cho $n$ mol khí lí tưởng là $pV = nRT$, với $n = \\dfrac{m}{M} = \\dfrac{N}{N_A}$.",
        steps: "Đại lượng $n$ là số mol khí (đơn vị mol).",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một xilanh chứa $150\\text{ cm}^3$ khí ở áp suất $2\\cdot 10^{5}\\text{ Pa}$ và nhiệt độ $27\\,^\\circ\\text{C}$. Pit-tông nén khí trong xilanh xuống còn $100\\text{ cm}^3$ và nhiệt độ khí tăng lên tới $87\\,^\\circ\\text{C}$. Áp suất của khí lúc này là",
      options: [
        { key: "A", text: "$2{,}4\\cdot 10^{5}\\text{ Pa}$." },
        { key: "B", text: "$3{,}6\\cdot 10^{5}\\text{ Pa}$." },
        { key: "C", text: "$3{,}0\\cdot 10^{5}\\text{ Pa}$." },
        { key: "D", text: "$1{,}1\\cdot 10^{5}\\text{ Pa}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Trạng thái 1: $V_1 = 150\\text{ cm}^3$, $p_1 = 2\\cdot 10^{5}\\text{ Pa}$, $T_1 = 27 + 273 = 300\\text{ K}$.<br>Trạng thái 2: $V_2 = 100\\text{ cm}^3$, $T_2 = 87 + 273 = 360\\text{ K}$.",
        steps: "Áp dụng phương trình trạng thái:<br>$p_2 = p_1 \\cdot \\dfrac{V_1 T_2}{V_2 T_1} = 2\\cdot 10^{5} \\cdot \\dfrac{150 \\cdot 360}{100 \\cdot 300} = 3{,}6\\cdot 10^{5}\\text{ Pa}$.",
        analysis: "Chọn B. Vì lập tỉ số $V_1/V_2$ nên có thể giữ nguyên đơn vị $\\text{cm}^3$, nhưng nhiệt độ bắt buộc phải đổi sang Kelvin."
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một nhóm học sinh làm thí nghiệm khảo sát mối liên hệ giữa áp suất và thể tích của một lượng khí xác định chứa trong xilanh ở nhiệt độ phòng $27\\,^\\circ\\text{C}$. Kết quả đo được ghi trong bảng sau:",
      tableHtml:
        '<table class="data-table"><thead><tr><th>$V\\ (\\text{cm}^3)$</th><th>$20$</th><th>$25$</th><th>$40$</th><th>$50$</th></tr></thead><tbody><tr><td><strong>$p\\ (10^{5}\\text{ Pa})$</strong></td><td>$2{,}0$</td><td>$1{,}6$</td><td>$1{,}0$</td><td>$0{,}8$</td></tr></tbody></table>',
      statements: [
        {
          key: "a",
          text: "Trong thí nghiệm, nhiệt độ và khối lượng của khí được giữ không đổi.",
          answer: true,
          explanation: "Đúng. Khảo sát định luật Boyle yêu cầu lượng khí xác định (khối lượng không đổi) và nhiệt độ giữ không đổi ở $27\\,^\\circ\\text{C}$."
        },
        {
          key: "b",
          text: "Để kết quả đo chính xác, cần dịch chuyển pit-tông thật nhanh khi thay đổi thể tích khí.",
          answer: false,
          explanation: "Sai. Phải dịch chuyển pit-tông thật chậm để khí có đủ thời gian trao đổi nhiệt với môi trường, giữ nhiệt độ không đổi; nếu đẩy nhanh khí sẽ nóng lên gây sai số."
        },
        {
          key: "c",
          text: "Nếu nén khí đến thể tích $16\\text{ cm}^3$ thì áp suất của khí là $2{,}4\\cdot 10^{5}\\text{ Pa}$.",
          answer: false,
          explanation: "Sai. Từ bảng số liệu ta có $pV = 2{,}0 \\cdot 20 = 40\\ (10^{5}\\text{ Pa}\\cdot\\text{cm}^3)$. Khi $V = 16\\text{ cm}^3$ thì $p = \\dfrac{40}{16}\\cdot 10^5 = 2{,}5\\cdot 10^{5}\\text{ Pa}$."
        },
        {
          key: "d",
          text: "Số mol khí trong xilanh xấp xỉ $1{,}6\\cdot 10^{-3}\\text{ mol}$.",
          answer: true,
          explanation: "Đúng. $pV = 2{,}0\\cdot 10^5 \\cdot 20\\cdot 10^{-6} = 4\\text{ J} \\Rightarrow n = \\dfrac{pV}{RT} = \\dfrac{4}{8{,}31 \\cdot 300} \\approx 1{,}60\\cdot 10^{-3}\\text{ mol}$."
        }
      ],
      explanation: {
        summary: "Từ 4 cặp số liệu trong bảng đều cho tích $pV = 40 \\cdot 10^5\\text{ Pa}\\cdot\\text{cm}^3 = 4\\text{ Pa}\\cdot\\text{m}^3 = 4\\text{ J}$.",
        steps: "• Ý a): Điều kiện áp dụng định luật Boyle là $m, T$ không đổi (Đúng).<br>• Ý b): Dịch chuyển pit-tông thật chậm để đảm bảo đẳng nhiệt (Sai).<br>• Ý c): $p = \\dfrac{40\\cdot 10^5}{16} = 2{,}5\\cdot 10^5\\text{ Pa} \\ne 2{,}4\\cdot 10^5\\text{ Pa}$ (Sai).<br>• Ý d): $n = \\dfrac{pV}{RT} = \\dfrac{4}{8{,}31 \\cdot 300} \\approx 1{,}604\\cdot 10^{-3}\\text{ mol}$ (Đúng).",
        analysis: "Đáp án: a) Đúng, b) Sai, c) Sai, d) Đúng. Chú ý đổi $1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$ khi tính số mol."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình kín chứa khí helium ($M = 4\\text{ g/mol}$) ở áp suất $1{,}2\\cdot 10^{5}\\text{ Pa}$, nhiệt độ $27\\,^\\circ\\text{C}$, coi là khí lí tưởng.",
      statements: [
        {
          key: "a",
          text: "Áp suất khí lên thành bình là do các phân tử khí va chạm với thành bình.",
          answer: true,
          explanation: "Đúng. Đây là bản chất vi mô của áp suất chất khí."
        },
        {
          key: "b",
          text: "Mật độ phân tử khí trong bình xấp xỉ $2{,}9\\cdot 10^{22}\\text{ phân tử/m}^3$.",
          answer: false,
          explanation: "Sai. $\\mu = \\dfrac{p}{kT} = \\dfrac{1{,}2\\cdot 10^{5}}{1{,}38\\cdot 10^{-23} \\cdot 300} \\approx 2{,}9\\cdot 10^{25}\\text{ phân tử/m}^3$, lớn gấp $1000$ lần so với $2{,}9\\cdot 10^{22}$."
        },
        {
          key: "c",
          text: "Nếu giữ nguyên thể tích và tăng nhiệt độ tuyệt đối của khí lên $2$ lần thì áp suất khí tăng $2$ lần.",
          answer: true,
          explanation: "Đúng. Trong quá trình đẳng tích, $p \\propto T$ nên $T$ tăng 2 lần thì $p$ tăng 2 lần."
        },
        {
          key: "d",
          text: "Khối lượng riêng của khí helium trong bình xấp xỉ $0{,}19\\text{ kg/m}^3$.",
          answer: true,
          explanation: "Đúng. $\\rho = \\dfrac{pM}{RT} = \\dfrac{1{,}2\\cdot 10^{5} \\cdot 0{,}004}{8{,}31 \\cdot 300} \\approx 0{,}1925\\text{ kg/m}^3 \\approx 0{,}19\\text{ kg/m}^3$."
        }
      ],
      explanation: {
        summary: "Cho $M = 4\\text{ g/mol} = 0{,}004\\text{ kg/mol}$, $p = 1{,}2\\cdot 10^{5}\\text{ Pa}$, $T = 27 + 273 = 300\\text{ K}$.",
        steps: "• Mật độ phân tử: $\\mu = \\dfrac{p}{kT} = \\dfrac{1{,}2\\cdot 10^5}{1{,}38\\cdot 10^{-23}\\cdot 300} \\approx 2{,}90\\cdot 10^{25}\\text{ m}^{-3}$.<br>• Khối lượng riêng: từ $pV = \\dfrac{m}{M}RT \\Rightarrow \\rho = \\dfrac{m}{V} = \\dfrac{pM}{RT} = \\dfrac{1{,}2\\cdot 10^5 \\cdot 4\\cdot 10^{-3}}{8{,}31\\cdot 300} \\approx 0{,}193\\text{ kg/m}^3$.",
        analysis: "Đáp án: a) Đúng, b) Sai, c) Đúng, d) Đúng. Ý b) là bẫy số mũ rất phổ biến ($10^{22}$ thay vì $10^{25}$)."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Cho công thức chuyển đổi từ thang Celsius sang thang Fahrenheit: $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$. Một nhiệt kế chỉ $50\\,^\\circ\\text{F}$. Nhiệt độ này theo thang Kelvin bằng bao nhiêu K? (Lấy $T = t + 273$)",
      answer: 283,
      displayAnswer: "283",
      tolerance: 0.2,
      unit: "K",
      explanation: {
        summary: "Quy đổi qua hai bước: từ thang Fahrenheit ($^\\circ\\text{F}$) sang Celsius ($^\\circ\\text{C}$), rồi từ Celsius sang Kelvin (K).",
        steps: "• $50 = 1{,}8\\cdot t(^\\circ\\text{C}) + 32 \\Rightarrow t(^\\circ\\text{C}) = \\dfrac{50 - 32}{1{,}8} = 10\\,^\\circ\\text{C}$.<br>• $T = 10 + 273 = 283\\text{ K}$.",
        analysis: "Đáp số: $283\\text{ K}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Thả $50\\text{ g}$ nước đá ở $0\\,^\\circ\\text{C}$ vào một cốc chứa $250\\text{ g}$ nước ở $40\\,^\\circ\\text{C}$. Biết nhiệt nóng chảy riêng của nước đá là $3{,}34\\cdot 10^{5}\\text{ J/kg}$, nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua sự trao đổi nhiệt với cốc và môi trường. Nhiệt độ của nước khi cân bằng nhiệt là bao nhiêu $^\\circ\\text{C}$? (Làm tròn đến hàng phần mười)",
      answer: 20.1,
      displayAnswer: "20,1",
      tolerance: 0.1,
      unit: "°C",
      explanation: {
        summary: "Trước hết kiểm tra xem nước đá có tan hết hay không bằng cách so sánh nhiệt lượng cần làm tan hết đá với nhiệt lượng tối đa nước có thể tỏa ra khi hạ về $0\\,^\\circ\\text{C}$.",
        steps: "• $Q_\\text{tan} = \\lambda m_1 = 3{,}34\\cdot 10^5 \\cdot 0{,}05 = 16700\\text{ J}$.<br>• $Q_\\text{tỏa max} = m_2 c (40 - 0) = 0{,}25 \\cdot 4200 \\cdot 40 = 42000\\text{ J} > Q_\\text{tan} \\Rightarrow$ nước đá tan hoàn toàn và nhiệt độ cân bằng $t > 0\\,^\\circ\\text{C}$.<br>• Phương trình cân bằng nhiệt: $m_1 \\lambda + m_1 c (t - 0) = m_2 c (40 - t)$<br>$16700 + 0{,}05 \\cdot 4200 \\cdot t = 42000 - 0{,}25 \\cdot 4200 \\cdot t$<br>$16700 + 210t = 42000 - 1050t \\Rightarrow 1260t = 25300 \\Rightarrow t \\approx 20{,}08\\,^\\circ\\text{C} \\approx 20{,}1\\,^\\circ\\text{C}$.",
        analysis: "Đáp số: $20{,}1\\,^\\circ\\text{C}$. Đừng quên phần nước sinh ra từ nước đá tan cũng cần thu thêm nhiệt $m_1 c t$ để nóng từ $0\\,^\\circ\\text{C}$ lên $t$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một lượng khí ở $27\\,^\\circ\\text{C}$ được đun nóng đẳng áp sao cho thể tích tăng thêm $20\\%$ so với ban đầu. Nhiệt độ của khí sau khi đun nóng là bao nhiêu $^\\circ\\text{C}$?",
      answer: 87,
      displayAnswer: "87",
      tolerance: 0.2,
      unit: "°C",
      explanation: {
        summary: "Quá trình đẳng áp với $T_1 = 27 + 273 = 300\\text{ K}$ và $V_2 = V_1 + 0{,}2 V_1 = 1{,}2 V_1$.",
        steps: "Áp dụng định luật Charles:<br>$\\dfrac{T_2}{T_1} = \\dfrac{V_2}{V_1} = 1{,}2 \\Rightarrow T_2 = 1{,}2 \\cdot 300 = 360\\text{ K}$.<br>Đổi sang độ Celsius: $t_2 = 360 - 273 = 87\\,^\\circ\\text{C}$.",
        analysis: "Đáp số: $87\\,^\\circ\\text{C}$. Chú ý đề hỏi theo đơn vị $^\\circ\\text{C}$ nên phải trừ lại $273$ ở bước cuối."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình thép có thể tích không đổi chứa $2\\text{ kg}$ khí ở $27\\,^\\circ\\text{C}$, áp suất $40\\text{ atm}$. Lấy ra khỏi bình một lượng khí cho đến khi áp suất khí còn lại trong bình là $25\\text{ atm}$ và nhiệt độ là $17\\,^\\circ\\text{C}$. Khối lượng khí đã lấy ra là bao nhiêu kg? (Làm tròn đến hàng phần trăm)",
      answer: 0.71,
      displayAnswer: "0,71",
      tolerance: 0.02,
      unit: "kg",
      explanation: {
        summary: "Vì khối lượng khí trong bình thay đổi (bài toán rút khí) nên ta áp dụng phương trình Clapeyron cho 2 trạng thái của khí trong cùng thể tích bình $V$.",
        steps: "• Trạng thái 1: $p_1 V = \\dfrac{m_1}{M} R T_1$ với $m_1 = 2\\text{ kg},\\ p_1 = 40\\text{ atm},\\ T_1 = 300\\text{ K}$.<br>• Trạng thái 2: $p_2 V = \\dfrac{m_2}{M} R T_2$ với $p_2 = 25\\text{ atm},\\ T_2 = 17 + 273 = 290\\text{ K}$.<br>• Chia hai vế: $\\dfrac{m_2}{m_1} = \\dfrac{p_2 T_1}{p_1 T_2} = \\dfrac{25 \\cdot 300}{40 \\cdot 290} = \\dfrac{75}{116} \\Rightarrow m_2 = 2 \\cdot \\dfrac{75}{116} \\approx 1{,}293\\text{ kg}$.<br>• Khối lượng khí đã lấy ra: $\\Delta m = m_1 - m_2 = 2 - 1{,}293 = 0{,}707\\text{ kg} \\approx 0{,}71\\text{ kg}$.",
        analysis: "Đáp số: $0{,}71\\text{ kg}$. Đọc kỹ câu hỏi: đề hỏi khối lượng khí <strong>đã lấy ra</strong> ($\\Delta m$), không phải khối lượng còn lại ($m_2 = 1{,}29\\text{ kg}$)."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một ấm nhôm khối lượng $0{,}4\\text{ kg}$ chứa $1{,}5\\text{ lít}$ nước ở $20\\,^\\circ\\text{C}$. Biết nhiệt dung riêng của nhôm là $880\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$; khối lượng riêng của nước là $1000\\text{ kg/m}^3$. Tính nhiệt lượng tối thiểu cần cung cấp để đun sôi nước trong ấm (ở $100\\,^\\circ\\text{C}$).",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt lượng tối thiểu cần cung cấp $Q$ (đơn vị kJ)",
          answer: 532.16,
          displayAnswer: "532,16",
          tolerance: 0.5,
          unit: "kJ",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Nhiệt lượng tối thiểu cần cung cấp dùng để làm nóng cả ấm nhôm và nước từ $20\\,^\\circ\\text{C}$ lên $100\\,^\\circ\\text{C}$ ($\\Delta t = 80\\,^\\circ\\text{C}$).",
        steps: "• Khối lượng nước: $m_2 = \\rho V = 1000 \\cdot 1{,}5\\cdot 10^{-3} = 1{,}5\\text{ kg}$.<br>• Nhiệt lượng ấm nhôm thu vào: $Q_1 = m_1 c_1 \\Delta t = 0{,}4 \\cdot 880 \\cdot 80 = 28160\\text{ J}$.<br>• Nhiệt lượng nước thu vào: $Q_2 = m_2 c_2 \\Delta t = 1{,}5 \\cdot 4200 \\cdot 80 = 504000\\text{ J}$.<br>• Tổng nhiệt lượng: $Q = Q_1 + Q_2 = 28160 + 504000 = 532160\\text{ J} = 532{,}16\\text{ kJ}$.",
        analysis: "Đáp số: $532{,}16\\text{ kJ}$ (hay $532160\\text{ J}$). Bẫy thường gặp là bỏ quên nhiệt lượng làm nóng ấm nhôm."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Không khí ở áp suất $1\\text{ atm}$, nhiệt độ $27\\,^\\circ\\text{C}$ có khối lượng riêng $1{,}18\\text{ kg/m}^3$. Tính khối lượng riêng của không khí ở áp suất $2\\text{ atm}$, nhiệt độ $127\\,^\\circ\\text{C}$.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Khối lượng riêng của không khí ở trạng thái (2): $\\rho_2$",
          answer: 1.77,
          displayAnswer: "1,77",
          tolerance: 0.02,
          unit: "kg/m³",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Từ phương trình Clapeyron $pV = \\dfrac{m}{M}RT \\Rightarrow \\rho = \\dfrac{m}{V} = \\dfrac{pM}{RT}$, với cùng một loại khí thì $\\dfrac{p}{\\rho T} = \\text{hằng số}$.",
        steps: "Ta có $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$.<br>$\\dfrac{\\rho_2}{\\rho_1} = \\dfrac{p_2 T_1}{p_1 T_2} \\Rightarrow \\rho_2 = 1{,}18 \\cdot \\dfrac{2 \\cdot 300}{1 \\cdot 400} = 1{,}18 \\cdot 1{,}5 = 1{,}77\\text{ kg/m}^3$.",
        analysis: "Đáp số: $1{,}77\\text{ kg/m}^3$. Cách nhớ nhanh: khối lượng riêng tỉ lệ thuận với áp suất $p$ và tỉ lệ nghịch với nhiệt độ tuyệt đối $T$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình biến đổi được biểu diễn trong hệ toạ độ $(V, T)$ như hình vẽ. Biết ở trạng thái (1) khí có áp suất $p_1 = 2\\text{ atm}$. Tính thể tích $V_2$ ở trạng thái (2) và áp suất $p_3, p_4$ ở trạng thái (3), (4).",
      image: "assets/images/ly12-bo8/image4.png",
      subQuestions: [
        {
          id: "p4-3a",
          label: "Thể tích $V_2$ ở trạng thái (2)",
          answer: 4,
          displayAnswer: "4",
          tolerance: 0.05,
          unit: "lít",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "Áp suất $p_3$ ở trạng thái (3)",
          answer: 1,
          displayAnswer: "1",
          tolerance: 0.02,
          unit: "atm",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "Áp suất $p_4$ ở trạng thái (4)",
          answer: 0.5,
          displayAnswer: "0,5",
          tolerance: 0.02,
          unit: "atm",
          points: 0.3,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc thông số từ đồ thị $(V, T)$:<br>• $(1)$: $V_1 = 2\\text{ lít},\\ T_1 = 300\\text{ K},\\ p_1 = 2\\text{ atm}$.<br>• $(1) \\to (2)$: đường thẳng kéo dài đi qua gốc $O$ $\\Rightarrow$ <strong>quá trình đẳng áp</strong> ($p_2 = p_1 = 2\\text{ atm}$), $T_2 = 600\\text{ K}$.<br>• $(2) \\to (3)$: thẳng đứng $\\Rightarrow$ <strong>quá trình đẳng nhiệt</strong> ($T_3 = T_2 = 600\\text{ K}$), $V_3 = 8\\text{ lít}$.<br>• $(3) \\to (4)$: nằm ngang $\\Rightarrow$ <strong>quá trình đẳng tích</strong> ($V_4 = V_3 = 8\\text{ lít}$), $T_4 = 300\\text{ K}$.",
        steps: "• $(1) \\to (2)$ đẳng áp: $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\Rightarrow V_2 = 2 \\cdot \\dfrac{600}{300} = 4\\text{ lít}$.<br>• $(2) \\to (3)$ đẳng nhiệt: $p_2 V_2 = p_3 V_3 \\Rightarrow p_3 = 2 \\cdot \\dfrac{4}{8} = 1\\text{ atm}$.<br>• $(3) \\to (4)$ đẳng tích: $\\dfrac{p_3}{T_3} = \\dfrac{p_4}{T_4} \\Rightarrow p_4 = 1 \\cdot \\dfrac{300}{600} = 0{,}5\\text{ atm}$.",
        analysis: "Kiểm tra lại quá trình khép kín $(4) \\to (1)$ (đẳng nhiệt ở $300\\text{ K}$): $p_4 V_4 = 0{,}5 \\cdot 8 = 4 = p_1 V_1 = 2 \\cdot 2$ (khớp hoàn toàn)."
      }
    }
  ]
};
