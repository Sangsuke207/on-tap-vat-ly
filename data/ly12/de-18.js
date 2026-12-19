/**
 * Đề 18 – Ôn tập CKI Vật lý 12
 * Nguồn: Trường THPT Quang Trung – Đề Tham Khảo 05 (Năm học 2026–2027)
 */
window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-18"] = {
  id: "ly12-de-18",
  grade: 12,
  title: "Đề 18 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: THPT Quang Trung – Đề Tham Khảo 05",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$, hằng số khí lí tưởng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$, hằng số Boltzmann $k = 1{,}38 \\cdot 10^{-23}\\text{ J/K}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Khi cho nước vào khay làm đá trong tủ đông, nước chuyển từ lỏng sang rắn. Quá trình đó gọi là",
      options: [
        { key: "A", text: "ngưng tụ." },
        { key: "B", text: "đông đặc." },
        { key: "C", text: "hóa hơi." },
        { key: "D", text: "thăng hoa." }
      ],
      answer: "B",
      explanation: {
        summary: "Nước chuyển từ thể lỏng sang thể rắn khi hạ nhiệt độ xuống $0^\\circ\\text{C}$ ở áp suất chuẩn.",
        steps: "Quá trình chuyển từ thể lỏng sang thể rắn được gọi là sự <strong>đông đặc</strong>.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Nội năng của một vật có thể thay đổi bằng hai cách là",
      options: [
        { key: "A", text: "tăng khối lượng và giảm khối lượng." },
        { key: "B", text: "chuyển động đều và đứng yên." },
        { key: "C", text: "chỉ làm vật thay đổi độ cao." },
        { key: "D", text: "thực hiện công và truyền nhiệt." }
      ],
      answer: "D",
      explanation: {
        summary: "Hai cách làm biến đổi nội năng của một vật (hoặc một hệ vật chất).",
        steps: "Theo nhiệt động lực học, nội năng của một hệ kín có thể thay đổi bằng hai cách: <strong>thực hiện công ($A$) và truyền nhiệt ($Q$)</strong>, thể hiện qua định luật I: $\\Delta U = Q + A$.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí nhận nhiệt lượng $1{,}5\\text{ kJ}$ trong khi dãn nở đẩy pit-tông chuyển động đều $0{,}4\\text{ m}$. Tổng lực cản không đổi có độ lớn $2\\,000\\text{ N}$. Độ lớn độ biến thiên nội năng là",
      options: [
        { key: "A", text: "$2\\,300\\text{ J}$." },
        { key: "B", text: "$800\\text{ J}$." },
        { key: "C", text: "$700\\text{ J}$." },
        { key: "D", text: "$1\\,500\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Khí nhận nhiệt $Q = +1\\,500\\text{ J}$ và dãn nở sinh công thắng lực cản $F = 2\\,000\\text{ N}$ trên đoạn $s = 0{,}4\\text{ m}$.",
        steps: "• Vì pit-tông chuyển động đều, lực đẩy của khí bằng tổng lực cản: $F_\\text{khí} = F_\\text{cản} = 2\\,000\\text{ N}$.<br>• Công mà khí thực hiện: $A' = F \\cdot s = 2\\,000 \\cdot 0{,}4 = 800\\text{ J} \\Rightarrow$ Công khí nhận $A = -800\\text{ J}$.<br>• Độ biến thiên nội năng: $\\Delta U = Q + A = 1\\,500 - 800 = 700\\text{ J}$.",
        analysis: "Chọn <strong>C</strong>. Bẫy thường gặp: cộng nhầm $1\\,500 + 800 = 2\\,300\\text{ J}$ do quên quy ước khí <em>dãn nở thực hiện công</em> nên $A < 0$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Khi nhiệt độ tuyệt đối của một vật tăng thêm $10\\text{ K}$, nhiệt độ Celsius của vật",
      options: [
        { key: "A", text: "tăng thêm $10^\\circ\\text{C}$." },
        { key: "B", text: "tăng thêm $283^\\circ\\text{C}$." },
        { key: "C", text: "giảm $10^\\circ\\text{C}$." },
        { key: "D", text: "không đổi." }
      ],
      answer: "A",
      explanation: {
        summary: "Độ biến thiên nhiệt độ trên thang Kelvin và thang Celsius luôn bằng nhau: $\\Delta T = \\Delta t$.",
        steps: "Ta có $T = t + 273 \\Rightarrow \\Delta T = T_2 - T_1 = t_2 - t_1 = \\Delta t$. Khi $\\Delta T = +10\\text{ K}$ thì $\\Delta t = +10^\\circ\\text{C}$.",
        analysis: "Chọn <strong>A</strong>. Tuyệt đối không cộng $273$ vào <em>độ tăng</em> nhiệt độ."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một khối kim loại khối lượng $m$ được cung cấp nhiệt lượng $Q$ để tăng nhiệt độ $30^\\circ\\text{C}$. Với cùng chất, muốn làm khối lượng $2m$ tăng $15^\\circ\\text{C}$ thì cần nhiệt lượng",
      options: [
        { key: "A", text: "$2Q$." },
        { key: "B", text: "$Q/2$." },
        { key: "C", text: "$4Q$." },
        { key: "D", text: "$Q$." }
      ],
      answer: "D",
      explanation: {
        summary: "Cùng một chất nên nhiệt dung riêng $c$ như nhau. Áp dụng công thức $Q = m c \\Delta t$.",
        steps: "• Ban đầu: $Q = m c \\cdot 30$.<br>• Lúc sau: $Q' = (2m) \\cdot c \\cdot 15 = 30 m c = Q$.",
        analysis: "Chọn <strong>D</strong>. Khối lượng tăng $2$ lần nhưng độ tăng nhiệt độ giảm $2$ lần nên nhiệt lượng cần cung cấp không đổi."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Ở điều kiện thông thường, chất khí có đặc điểm nào sau đây?",
      options: [
        { key: "A", text: "Có hình dạng riêng, không có thể tích riêng." },
        { key: "B", text: "Có thể tích riêng, không có hình dạng riêng." },
        { key: "C", text: "Không có hình dạng và thể tích riêng." },
        { key: "D", text: "Có hình dạng và thể tích riêng." }
      ],
      answer: "C",
      explanation: {
        summary: "Đặc điểm cơ bản của thể khí so với thể rắn và thể lỏng.",
        steps: "Do lực liên kết phân tử rất yếu và các phân tử chuyển động hỗn loạn không ngừng, chất khí luôn chiếm toàn bộ thể tích bình chứa, tức là <strong>không có hình dạng và thể tích riêng</strong>.",
        analysis: "Chọn <strong>C</strong>. (Chất rắn có cả hai; chất lỏng có thể tích riêng nhưng không có hình dạng riêng)."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Trong va chạm đàn hồi của một phân tử khí với thành bình đứng yên, đại lượng nào của phân tử thay đổi?",
      options: [
        { key: "A", text: "Hướng của vectơ vận tốc." },
        { key: "B", text: "Khối lượng." },
        { key: "C", text: "Độ lớn vận tốc." },
        { key: "D", text: "Kích thước." }
      ],
      answer: "A",
      explanation: {
        summary: "Va chạm đàn hồi với thành bình đứng yên (khối lượng rất lớn) bảo toàn động năng của phân tử khí.",
        steps: "Vì động năng bảo toàn nên <strong>độ lớn vận tốc</strong> không đổi, khối lượng và kích thước cũng không đổi; chỉ có <strong>hướng của vectơ vận tốc</strong> bị đổi ngược (thành phần vuông góc với thành bình đổi dấu), tạo ra độ biến thiên động lượng và gây áp suất lên thành bình.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong một quá trình biến đổi đẳng nhiệt của lượng khí lí tưởng xác định, nếu thể tích tăng thì áp suất",
      options: [
        { key: "A", text: "giảm." },
        { key: "B", text: "tăng." },
        { key: "C", text: "không đổi." },
        { key: "D", text: "luôn bằng $0$." }
      ],
      answer: "A",
      explanation: {
        summary: "Theo định luật Boyle, ở nhiệt độ không đổi, áp suất tỉ lệ nghịch với thể tích.",
        steps: "Vì $pV = \\text{hằng số}$, nên khi thể tích $V$ tăng thì áp suất $p$ <strong>giảm</strong>.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Khi viết định luật Charles dưới dạng $V/T = \\text{hằng số}$, $T$ phải được đo bằng",
      options: [
        { key: "A", text: "độ Celsius." },
        { key: "B", text: "kelvin." },
        { key: "C", text: "độ Fahrenheit." },
        { key: "D", text: "joule." }
      ],
      answer: "B",
      explanation: {
        summary: "Đơn vị nhiệt độ trong các phương trình khí lí tưởng.",
        steps: "Trong định luật Charles $\\frac{V}{T} = \\text{const}$, $T$ là nhiệt độ tuyệt đối và bắt buộc phải đo bằng đơn vị <strong>kelvin ($\\text{K}$)</strong>.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lượng khí lí tưởng ở $27^\\circ\\text{C}$ được làm nóng đẳng áp đến $87^\\circ\\text{C}$. Lấy $T = t + 273$. Tỉ số thể tích sau và trước khi đun nóng là",
      options: [
        { key: "A", text: "$3{,}22$." },
        { key: "B", text: "$1{,}2$." },
        { key: "C", text: "$0{,}83$." },
        { key: "D", text: "$1{,}6$." }
      ],
      answer: "B",
      explanation: {
        summary: "Quá trình đẳng áp: $\\frac{V_2}{V_1} = \\frac{T_2}{T_1}$.",
        steps: "• Đổi nhiệt độ sang Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 87 + 273 = 360\\text{ K}$.<br>• Tỉ số thể tích: $\\frac{V_2}{V_1} = \\frac{360}{300} = 1{,}2$.",
        analysis: "Chọn <strong>B</strong>. Đáp án nhiễu A ($87/27 \\approx 3{,}22$) là bẫy cho học sinh quên đổi từ $^\\circ\\text{C}$ sang $\\text{K}$!"
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Hệ thức $pV/T = \\text{hằng số}$ của một lượng khí lí tưởng xác định vẫn đúng khi",
      options: [
        { key: "A", text: "chỉ khi nhiệt độ không đổi." },
        { key: "B", text: "chỉ khi áp suất không đổi." },
        { key: "C", text: "chỉ khi thể tích không đổi." },
        { key: "D", text: "cả $p$, $V$ và $T$ cùng thay đổi." }
      ],
      answer: "D",
      explanation: {
        summary: "Phương trình trạng thái khí lí tưởng tổng quát cho một lượng khí xác định (khối lượng/số mol không đổi).",
        steps: "Vì $\\frac{pV}{T} = nR$, chỉ cần số mol khí $n$ không đổi thì biểu thức $\\frac{pV}{T}$ luôn không đổi ngay cả khi <strong>cả $p$, $V$ và $T$ đồng thời thay đổi</strong>.",
        analysis: "Chọn <strong>D</strong>. Các quá trình đẳng nhiệt, đẳng áp, đẳng tích chỉ là những trường hợp riêng của phương trình này."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình cứng $12\\text{ lít}$ chứa $24\\text{ g}$ khí lí tưởng ở $300\\text{ K}$, áp suất $249{,}3\\text{ kPa}$. Rút $6\\text{ g}$ khí rồi đưa phần khí còn lại lên $360\\text{ K}$. Biết $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Áp suất cuối là (làm tròn đến $0{,}1\\text{ kPa}$)",
      options: [
        { key: "A", text: "$299{,}2\\text{ kPa}$." },
        { key: "B", text: "$187{,}0\\text{ kPa}$." },
        { key: "C", text: "$224{,}4\\text{ kPa}$." },
        { key: "D", text: "$249{,}3\\text{ kPa}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Bình cứng ($V = \\text{const}$), rút bớt khí nên khối lượng giảm từ $m_1 = 24\\text{ g}$ còn $m_2 = 18\\text{ g}$, nhiệt độ tăng từ $300\\text{ K}$ lên $360\\text{ K}$.",
        steps: "Từ phương trình Clapeyron $pV = \\frac{m}{M}RT$, do $V$, $M$, $R$ không đổi nên $p$ tỉ lệ thuận với tích $mT$:<br>$$\\frac{p_2}{p_1} = \\frac{m_2}{m_1} \\cdot \\frac{T_2}{T_1} = \\frac{24 - 6}{24} \\cdot \\frac{360}{300} = 0{,}75 \\cdot 1{,}2 = 0{,}9$$<br>$$\\Rightarrow p_2 = 0{,}9 \\cdot 249{,}3 = 224{,}37\\text{ kPa} \\approx 224{,}4\\text{ kPa}$$",
        analysis: "Chọn <strong>C</strong>. Lập tỉ số trực tiếp theo $m$ và $T$ giúp bỏ qua việc tìm khối lượng mol $M$ và tránh sai sót đổi đơn vị."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một bình cứng dung tích $5\\text{ lít}$ chứa khí lí tưởng ở áp suất tuyệt đối $600\\text{ kPa}$. Dùng khí này để bơm các quả bóng, mỗi quả có thể tích $2\\text{ lít}$ và áp suất tuyệt đối $100\\text{ kPa}$. Nhiệt độ khí không đổi. Bỏ qua khí thất thoát, coi thể tích ống nối không đáng kể và chỉ tính các quả được bơm đầy. Coi mỗi quả bóng ban đầu không chứa khí và khí chỉ tự đi từ bình vào bóng.",
      statements: [
        {
          key: "a",
          text: "Với lượng khí xác định ở nhiệt độ không đổi, $pV$ tăng khi nén khí.",
          answer: false,
          explanation: "Sai. Ở nhiệt độ không đổi, tích $pV$ của lượng khí xác định là hằng số."
        },
        {
          key: "b",
          text: "Đường đẳng nhiệt trong hệ $p - V$ là đường thẳng qua $O$.",
          answer: false,
          explanation: "Sai. Đường đẳng nhiệt trong hệ $p - V$ là một nhánh hypebol."
        },
        {
          key: "c",
          text: "Khi bơm xong, nếu áp suất trong bình bằng $100\\text{ kPa}$ thì bình vẫn còn chứa khí.",
          answer: true,
          explanation: "Đúng. Khi áp suất trong bình hạ xuống bằng $100\\text{ kPa}$ (cân bằng với áp suất bóng), trong bình vẫn còn lượng khí chiếm thể tích $5\\text{ lít}$ ở $100\\text{ kPa}$."
        },
        {
          key: "d",
          text: "Có thể bơm đầy tối đa $12$ quả bóng chỉ bằng khí trong bình.",
          answer: true,
          explanation: "Đúng. Bảo toàn $pV$ ở $T = \\text{const}$: $600 \\cdot 5 = 100 \\cdot (5 + 2N) \\Rightarrow N = 12{,}5$, nên bơm đầy tối đa $12$ quả bóng."
        }
      ],
      explanation: {
        summary: "Toàn bộ khí ban đầu trong bình ($V_0 = 5\\text{ lít}$, $p_0 = 600\\text{ kPa}$) dãn nở đẳng nhiệt vào $N$ quả bóng ($V_b = 2\\text{ lít}$, $p_b = 100\\text{ kPa}$) và phần khí còn lại trong bình ở áp suất $p_b = 100\\text{ kPa}$.",
        steps: "• Ý a) Sai vì định luật Boyle cho $pV = \\text{hằng số}$.<br>• Ý b) Sai vì đồ thị $p - V$ là nhánh hypebol.<br>• Ý c) Đúng vì khí chỉ tự chảy từ nơi áp suất cao sang nơi áp suất thấp, nên quá trình bơm dừng lại khi $p_\\text{bình} = p_b = 100\\text{ kPa}$ và lúc đó bình vẫn chứa $5\\text{ lít}$ khí ở $100\\text{ kPa}$.<br>• Ý d) Áp dụng định luật Boyle cho toàn bộ lượng khí: $p_0 V_0 = p_b V_0 + N \\cdot p_b V_b \\Rightarrow 600 \\cdot 5 = 100 \\cdot 5 + N \\cdot 100 \\cdot 2 \\Rightarrow 2\\,500 = 200 N \\Rightarrow N = 12{,}5$. Chỉ tính quả bơm đầy nên số bóng tối đa là $12$ quả $\\Rightarrow$ Đúng.",
        analysis: "Đáp án: <strong>a) Sai – b) Sai – c) Đúng – d) Đúng</strong>. Bẫy kinh điển ở ý d): nhiều bạn quên phần khí còn sót lại trong bình ($100 \\cdot 5$) nên tính ra $3000/200 = 15$ quả là sai!"
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình cứng chứa khí lí tưởng ở $300\\text{ K}$ có áp suất $82{,}8\\text{ kPa}$. Lấy $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$.",
      statements: [
        {
          key: "a",
          text: "Ở thể tích và lượng khí không đổi, áp suất tỉ lệ thuận với nhiệt độ tuyệt đối.",
          answer: true,
          explanation: "Đúng (quá trình đẳng tích: $p/T = \\text{hằng số}$)."
        },
        {
          key: "b",
          text: "Áp suất khí lên thành bình có liên quan tới chuyển động nhiệt của các phân tử.",
          answer: true,
          explanation: "Đúng. Áp suất khí gây ra bởi các va chạm liên tục của phân tử chuyển động nhiệt lên thành bình."
        },
        {
          key: "c",
          text: "Mật độ phân tử khí bằng $2\\cdot 10^{24}\\text{ m}^{-3}$.",
          answer: false,
          explanation: "Sai. $\\mu = \\frac{p}{kT} = \\frac{82\\,800}{1{,}38\\cdot 10^{-23} \\cdot 300} = 2\\cdot 10^{25}\\text{ m}^{-3}$ (chứ không phải $2\\cdot 10^{24}\\text{ m}^{-3}$)."
        },
        {
          key: "d",
          text: "Nếu chuyển toàn bộ khí sang bình có thể tích gấp $1{,}5$ lần và nung đến $450\\text{ K}$ thì áp suất tăng gấp $1{,}5$ lần.",
          answer: false,
          explanation: "Sai. $V_2 = 1{,}5 V_1$ và $T_2 = 450\\text{ K} = 1{,}5 T_1 \\Rightarrow p_2 = p_1 \\cdot \\frac{V_1}{V_2} \\cdot \\frac{T_2}{T_1} = p_1$ (áp suất không đổi)."
        }
      ],
      explanation: {
        summary: "Vận dụng hệ thức $p = \\mu k T$ và phương trình trạng thái $\\frac{pV}{T} = \\text{hằng số}$.",
        steps: "• Ý a) Đúng theo định luật Charles/quá trình đẳng tích.<br>• Ý b) Đúng theo mô hình động học phân tử ($p = \\frac{1}{3}\\mu m \\overline{v^2} = \\mu k T$).<br>• Ý c) Đổi $p = 82{,}8\\text{ kPa} = 82\\,800\\text{ Pa}$: $\\mu = \\frac{p}{kT} = \\frac{82\\,800}{1{,}38\\cdot 10^{-23} \\cdot 300} = \\frac{82\\,800}{4{,}14\\cdot 10^{-21}} = 2\\cdot 10^{25}\\text{ m}^{-3} \\ne 2\\cdot 10^{24}\\text{ m}^{-3}$ $\\Rightarrow$ Sai.<br>• Ý d) Khi $V_2 = 1{,}5 V_1$ và $T_2 = 450\\text{ K} = 1{,}5 T_1$: $\\frac{p_2}{p_1} = \\frac{V_1}{V_2} \\cdot \\frac{T_2}{T_1} = \\frac{1}{1{,}5} \\cdot 1{,}5 = 1$, tức áp suất không đổi $\\Rightarrow$ Sai.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Sai – d) Sai</strong>. Ý c) đánh vào lỗi sai bậc lũy thừa $10^3$ khi đổi $\\text{kPa} \\to \\text{Pa}$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một nhiệt kế tự chế có số chỉ $10$ khi đặt trong nước đá đang tan và $210$ khi đặt trong nước đang sôi ở áp suất chuẩn. Thang chia tuyến tính. Khi số chỉ là $90$, nhiệt độ thực là bao nhiêu $^\\circ\\text{C}$?",
      answer: 40,
      tolerance: 0.2,
      displayAnswer: "40",
      unit: "°C",
      explanation: {
        summary: "Thang nhiệt kế tự chế chia tuyến tính từ $10$ (ứng với $0^\\circ\\text{C}$) đến $210$ (ứng với $100^\\circ\\text{C}$).",
        steps: "Áp dụng tỉ lệ tuyến tính:<br>$$\\frac{x - x_0}{x_{100} - x_0} = \\frac{t - 0}{100 - 0} \\Rightarrow \\frac{90 - 10}{210 - 10} = \\frac{t}{100} \\Rightarrow \\frac{80}{200} = \\frac{t}{100} \\Rightarrow t = 40^\\circ\\text{C}$$",
        analysis: "Đáp số: <strong>40</strong>. Mỗi $2$ độ chia trên nhiệt kế tự chế tương ứng với $1^\\circ\\text{C}$ thực."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một bình chứa $0{,}3\\text{ kg}$ nước ở $20^\\circ\\text{C}$ được đun bằng điện trở công suất $900\\text{ W}$ trong $5\\text{ phút}$, hiệu suất $80\\%$. Sau khi nước đạt $100^\\circ\\text{C}$, một phần nước hóa hơi. Cho $c = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$, $L = 2{,}304\\cdot 10^6\\text{ J/kg}$. Khối lượng nước hóa hơi bằng bao nhiêu gam?",
      answer: 50,
      tolerance: 0.5,
      displayAnswer: "50",
      unit: "g",
      explanation: {
        summary: "Nhiệt lượng có ích $Q_i = H P t$ gồm hai phần: đun sôi $0{,}3\\text{ kg}$ nước từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ ($Q_1$) và làm hóa hơi phần nước $m_\\text{hơi}$ ($Q_2$).",
        steps: "• Nhiệt lượng có ích trong $t = 5\\text{ phút} = 300\\text{ s}$:<br>$$Q_i = H P t = 0{,}8 \\cdot 900 \\cdot 300 = 216\\,000\\text{ J}$$<br>• Nhiệt lượng đun sôi toàn bộ nước:<br>$$Q_1 = m c (100 - 20) = 0{,}3 \\cdot 4\\,200 \\cdot 80 = 100\\,800\\text{ J}$$<br>• Nhiệt lượng dùng để hóa hơi: $Q_2 = Q_i - Q_1 = 216\\,000 - 100\\,800 = 115\\,200\\text{ J}$.<br>• Khối lượng nước hóa hơi:<br>$$m_\\text{hơi} = \\frac{Q_2}{L} = \\frac{115\\,200}{2{,}304\\cdot 10^6} = 0{,}05\\text{ kg} = 50\\text{ g}$$",
        analysis: "Đáp số: <strong>50</strong>. Chú ý đổi từ $\\text{kg}$ sang $\\text{g}$ theo đúng yêu cầu đề bài."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định được làm nóng đẳng áp từ $250\\text{ K}$ đến $300\\text{ K}$. Thể tích tăng thêm $0{,}8\\text{ lít}$. Thể tích ban đầu của khí là bao nhiêu lít?",
      answer: 4,
      tolerance: 0.05,
      displayAnswer: "4",
      unit: "lít",
      explanation: {
        summary: "Quá trình đẳng áp: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} = \\frac{V_2 - V_1}{T_2 - T_1}$.",
        steps: "Thay số với $T_1 = 250\\text{ K}$, $T_2 = 300\\text{ K}$, $\\Delta V = 0{,}8\\text{ lít}$:<br>$$\\frac{V_1}{250} = \\frac{0{,}8}{300 - 250} = \\frac{0{,}8}{50} \\Rightarrow V_1 = 250 \\cdot \\frac{0{,}8}{50} = 4\\text{ lít}$$",
        analysis: "Đáp số: <strong>4</strong>. Kiểm tra lại: $V_2 = 4 \\cdot \\frac{300}{250} = 4{,}8\\text{ lít} \\Rightarrow \\Delta V = 0{,}8\\text{ lít}$ (chính xác)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình cứng kín chứa khí lí tưởng ở $300\\text{ K}$. Áp suất tuyệt đối ban đầu bằng $150\\text{ kPa}$. Sau khi nung nóng, áp suất dư so với khí quyển tăng thêm $50\\text{ kPa}$; áp suất khí quyển không đổi. Nhiệt độ tăng thêm bao nhiêu $\\text{K}$?",
      answer: 100,
      tolerance: 1,
      displayAnswer: "100",
      unit: "K",
      explanation: {
        summary: "Áp suất tuyệt đối $p = p_\\text{kq} + p_\\text{dư}$. Vì áp suất khí quyển $p_\\text{kq}$ không đổi nên độ tăng áp suất tuyệt đối bằng đúng độ tăng áp suất dư: $\\Delta p = 50\\text{ kPa}$.",
        steps: "Bình cứng kín (quá trình đẳng tích):<br>$$\\frac{\\Delta p}{\\Delta T} = \\frac{p_1}{T_1} \\Rightarrow \\Delta T = T_1 \\cdot \\frac{\\Delta p}{p_1} = 300 \\cdot \\frac{50}{150} = 100\\text{ K}$$",
        analysis: "Đáp số: <strong>100</strong>. Bẫy thường gặp: điền nhầm nhiệt độ cuối $T_2 = 400\\text{ K}$ thay vì độ tăng nhiệt độ $\\Delta T = 100\\text{ K}$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Tính nhiệt lượng ($\\text{kJ}$) cần cung cấp cho $1{,}2\\text{ kg}$ dầu để nhiệt độ tăng thêm $25^\\circ\\text{C}$. Biết nhiệt dung riêng của dầu là $2\\,000\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua hao phí.",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt lượng cần cung cấp $Q$",
          answer: 60,
          tolerance: 0.5,
          displayAnswer: "60",
          unit: "kJ",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Dầu nóng lên không chuyển thể, áp dụng công thức $Q = m c \\Delta t$.",
        steps: "$$Q = m c \\Delta t = 1{,}2 \\cdot 2\\,000 \\cdot 25 = 60\\,000\\text{ J} = 60\\text{ kJ}$$",
        analysis: "Đáp số: <strong>60 kJ</strong>."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí lí tưởng xác định ở trạng thái (1) có áp suất $80\\text{ kPa}$, thể tích $5\\text{ lít}$ và nhiệt độ $250\\text{ K}$. Trong quá trình biến đổi đến trạng thái (2), áp suất tăng $50\\%$ và nhiệt độ tăng $20\\%$.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "a) Tính thể tích $V_2$",
          answer: 4,
          tolerance: 0.05,
          displayAnswer: "4",
          unit: "lít",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2b",
          label: "b) Ở trạng thái (3), thể tích khí bằng $6\\text{ lít}$ và nhiệt độ $450\\text{ K}$. Tính áp suất $p_3$",
          answer: 120,
          tolerance: 0.5,
          displayAnswer: "120",
          unit: "kPa",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2c",
          label: "c) [Luyện thêm] Tính tỉ số khối lượng riêng ở (2) và (1) ($\\rho_2/\\rho_1$)",
          answer: 1.25,
          tolerance: 0.02,
          displayAnswer: "1,25",
          unit: "",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-2d",
          label: "d) [Luyện thêm] Từ trạng thái (3), nén đẳng nhiệt đến thể tích $4\\text{ lít}$. Tính áp suất cuối $p_4$",
          answer: 180,
          tolerance: 1,
          displayAnswer: "180",
          unit: "kPa",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Áp dụng phương trình trạng thái $\\frac{pV}{T} = \\text{const}$ cho lượng khí lí tưởng xác định.",
        steps: "• <strong>a)</strong> $p_2 = 1{,}5 p_1 = 120\\text{ kPa}$; $T_2 = 1{,}2 T_1 = 300\\text{ K}$.<br>$$V_2 = V_1 \\cdot \\frac{p_1}{p_2} \\cdot \\frac{T_2}{T_1} = 5 \\cdot \\frac{1}{1{,}5} \\cdot 1{,}2 = 4\\text{ lít}$$<br>• <strong>b)</strong> $p_3 = p_1 \\cdot \\frac{V_1}{V_3} \\cdot \\frac{T_3}{T_1} = 80 \\cdot \\frac{5}{6} \\cdot \\frac{450}{250} = 120\\text{ kPa}$.<br>• <strong>c) [Luyện thêm]</strong> Khối lượng không đổi nên $\\frac{\\rho_2}{\\rho_1} = \\frac{V_1}{V_2} = \\frac{5}{4} = 1{,}25$.<br>• <strong>d) [Luyện thêm]</strong> Nén đẳng nhiệt từ (3) ($p_3 = 120\\text{ kPa}$, $V_3 = 6\\text{ lít}$) đến $V_4 = 4\\text{ lít}$: $p_4 = p_3 \\cdot \\frac{V_3}{V_4} = 120 \\cdot \\frac{6}{4} = 180\\text{ kPa}$.",
        analysis: "Cả 4 ý đều ra số rất đẹp. Chú ý tăng $50\\%$ nghĩa là nhân $1{,}5$, tăng $20\\%$ nghĩa là nhân $1{,}2$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định biến đổi theo chu trình trên đồ thị $V - T$ như hình vẽ. Biết áp suất ở trạng thái (1) là $120\\text{ kPa}$. Đoạn $(1) \\to (2)$ có phần kéo dài qua $O$; đoạn $(3) \\to (1)$ là đường thẳng.",
      svg: "<svg viewBox='0 0 420 260' xmlns='http://www.w3.org/2000/svg' style='max-width:420px;width:100%;height:auto;display:block;margin:0 auto;font-family:system-ui,sans-serif;'><defs><marker id='ax18' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/></marker><marker id='ar18' viewBox='0 0 10 10' refX='7' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1d4ed8'/></marker></defs><rect width='420' height='260' fill='#ffffff' rx='8'/><line x1='70' y1='220' x2='375' y2='220' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ax18)'/><line x1='70' y1='220' x2='70' y2='25' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ax18)'/><text x='382' y='224' font-size='13' font-weight='600' fill='#1e293b'>T (K)</text><text x='78' y='26' font-size='13' font-weight='600' fill='#1e293b'>V (lít)</text><text x='66' y='237' font-size='12' text-anchor='middle' fill='#334155'>0</text><line x1='220' y1='170' x2='220' y2='220' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='295' y1='145' x2='295' y2='220' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='170' x2='220' y2='170' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='145' x2='295' y2='145' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='70' x2='295' y2='70' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='220' x2='220' y2='170' stroke='#64748b' stroke-width='1.4' stroke-dasharray='5 4'/><text x='220' y='237' font-size='12' text-anchor='middle' fill='#334155'>300</text><text x='295' y='237' font-size='12' text-anchor='middle' fill='#334155'>450</text><text x='62' y='174' font-size='12' text-anchor='end' fill='#334155'>2</text><text x='62' y='149' font-size='12' text-anchor='end' fill='#334155'>3</text><text x='62' y='74' font-size='12' text-anchor='end' fill='#334155'>6</text><line x1='220' y1='170' x2='295' y2='145' stroke='#1d4ed8' stroke-width='2.6'/><line x1='252' y1='159' x2='264' y2='155' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar18)'/><line x1='295' y1='145' x2='295' y2='70' stroke='#1d4ed8' stroke-width='2.6'/><line x1='295' y1='112' x2='295' y2='100' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar18)'/><line x1='295' y1='70' x2='220' y2='170' stroke='#1d4ed8' stroke-width='2.6'/><line x1='262' y1='114' x2='254' y2='125' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar18)'/><circle cx='220' cy='170' r='4.2' fill='#1d4ed8'/><circle cx='295' cy='145' r='4.2' fill='#1d4ed8'/><circle cx='295' cy='70' r='4.2' fill='#1d4ed8'/><text x='204' y='188' font-size='13' font-weight='700' fill='#0f172a'>(1)</text><text x='304' y='158' font-size='13' font-weight='700' fill='#0f172a'>(2)</text><text x='304' y='66' font-size='13' font-weight='700' fill='#0f172a'>(3)</text></svg>",
      subQuestions: [
        {
          id: "p4-3a1",
          label: "a1) Tính áp suất của khí ở trạng thái (2) ($p_2$)",
          answer: 120,
          tolerance: 1,
          displayAnswer: "120",
          unit: "kPa",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3a2",
          label: "a2) Tính áp suất của khí ở trạng thái (3) ($p_3$)",
          answer: 60,
          tolerance: 0.5,
          displayAnswer: "60",
          unit: "kPa",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "b) Tính áp suất của khí tại điểm M trên đoạn $(3) \\to (1)$ có $T = 375\\text{ K}$ ($p_M$)",
          answer: 75,
          tolerance: 0.5,
          displayAnswer: "75",
          unit: "kPa",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "c) [Luyện thêm] Tính công do khí thực hiện trong quá trình $(1) \\to (2)$",
          answer: 120,
          tolerance: 1,
          displayAnswer: "120",
          unit: "J",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-3d",
          label: "d) [Luyện thêm] Tính tỉ số mật độ phân tử ở (3) và (2) ($\\mu_3/\\mu_2$)",
          answer: 0.5,
          tolerance: 0.02,
          displayAnswer: "0,5",
          unit: "",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $V - T$: (1) có $T_1 = 300\\text{ K}$, $V_1 = 2\\text{ lít}$, $p_1 = 120\\text{ kPa}$; (2) có $T_2 = 450\\text{ K}$, $V_2 = 3\\text{ lít}$; (3) có $T_3 = 450\\text{ K}$, $V_3 = 6\\text{ lít}$.",
        steps: "• <strong>a1)</strong> Đoạn $(1)\\to(2)$ có phần kéo dài đi qua gốc $O$ trên đồ thị $V - T$ nên là <strong>quá trình đẳng áp</strong> $\\Rightarrow p_2 = p_1 = 120\\text{ kPa}$.<br>• <strong>a2)</strong> Đoạn $(2)\\to(3)$ là <strong>quá trình đẳng nhiệt</strong> ($T_3 = T_2 = 450\\text{ K}$): $p_3 = p_2 \\frac{V_2}{V_3} = 120 \\cdot \\frac{3}{6} = 60\\text{ kPa}$.<br>• <strong>b)</strong> Điểm M nằm trên đoạn thẳng $(3)\\to(1)$ có $T_M = 375\\text{ K} = \\frac{T_1 + T_3}{2}$ (trung điểm theo trục $T$), nên thể tích tại M là trung điểm của $V_1$ và $V_3$: $V_M = \\frac{2 + 6}{2} = 4\\text{ lít}$.<br>Áp dụng phương trình trạng thái giữa (1) và M:<br>$$p_M = p_1 \\cdot \\frac{V_1}{V_M} \\cdot \\frac{T_M}{T_1} = 120 \\cdot \\frac{2}{4} \\cdot \\frac{375}{300} = 75\\text{ kPa}$$<br>• <strong>c) [Luyện thêm]</strong> Quá trình $(1)\\to(2)$ đẳng áp ở $p_1 = 120\\text{ kPa} = 1{,}2\\cdot 10^5\\text{ Pa}$, $\\Delta V = 3 - 2 = 1\\text{ lít} = 10^{-3}\\text{ m}^3$: $A' = p_1 \\Delta V = 1{,}2\\cdot 10^5 \\cdot 10^{-3} = 120\\text{ J}$.<br>• <strong>d) [Luyện thêm]</strong> Vì số phân tử $N$ không đổi nên mật độ phân tử $\\mu = \\frac{N}{V}$ tỉ lệ nghịch với thể tích: $\\frac{\\mu_3}{\\mu_2} = \\frac{V_2}{V_3} = \\frac{3}{6} = 0{,}5$.",
        analysis: "Ở ý b), chú ý đoạn $(3)\\to(1)$ KHÔNG đi qua gốc $O$ nên KHÔNG phải đẳng áp! Phải tìm $V_M$ từ tính chất đường thẳng rồi dùng phương trình trạng thái."
      }
    }
  ]
};
