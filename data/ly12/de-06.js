window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-06"] = {
  id: "ly12-de-06",
  grade: 12,
  title: "Đề 06 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 6 Đề PDF – Đề số 2",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $R \\approx 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Chọn phương án <strong>đúng</strong> khi nói về các tính chất của chất khí.",
      options: [
        { key: "A", text: "Bành trướng là chiếm một phần thể tích của bình chứa." },
        { key: "B", text: "Khi áp suất tác dụng lên một lượng khí tăng thì thể tích của khí tăng đáng kể." },
        { key: "C", text: "Chất khí có tính dễ nén." },
        { key: "D", text: "Chất khí có khối lượng riêng lớn so với chất rắn và chất lỏng." }
      ],
      answer: "C",
      explanation: {
        summary: "Khoảng cách giữa các phân tử khí rất lớn so với kích thước phân tử nên chất khí rất dễ bị nén, có khối lượng riêng nhỏ và luôn chiếm toàn bộ thể tích bình chứa.",
        steps: "A sai (chiếm toàn bộ bình chứa); B sai (áp suất tăng thì thể tích giảm); D sai (khối lượng riêng nhỏ hơn nhiều so với rắn và lỏng); C đúng.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Nội năng của một vật là",
      options: [
        { key: "A", text: "tổng động năng và thế năng của vật." },
        { key: "B", text: "tổng động năng và thế năng của các phân tử cấu tạo nên vật." },
        { key: "C", text: "tổng nhiệt lượng và cơ năng mà vật nhận được trong quá trình truyền nhiệt và thực hiện công." },
        { key: "D", text: "nhiệt lượng vật nhận được trong quá trình truyền nhiệt." }
      ],
      answer: "B",
      explanation: {
        summary: "Trong nhiệt động lực học, nội năng của vật là tổng động năng chuyển động nhiệt và thế năng tương tác của các phân tử cấu tạo nên vật.",
        steps: "Phân biệt với cơ năng (tổng động năng và thế năng vĩ mô của cả vật – đáp án A).",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí bị nén đã nhận được công là $50\\text{ kJ}$ và được truyền nhiệt nên nhận nhiệt lượng là $5\\text{ kJ}$. Độ biến thiên nội năng của lượng khí",
      options: [
        { key: "A", text: "giảm $55\\text{ kJ}$." },
        { key: "B", text: "tăng $55\\text{ kJ}$." },
        { key: "C", text: "không thay đổi." },
        { key: "D", text: "tăng $245\\text{ kJ}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Khí nhận công ($A = +50\\text{ kJ}$) và nhận nhiệt lượng ($Q = +5\\text{ kJ}$).",
        steps: "Theo định luật I nhiệt động lực học: $\\Delta U = A + Q = 50 + 5 = +55\\text{ kJ}$.<br/>Vì $\\Delta U > 0$ nên nội năng của lượng khí tăng $55\\text{ kJ}$.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Người ta thả ba miếng đồng, nhôm, chì có cùng khối lượng vào một cốc nước nóng. So sánh nhiệt độ cuối cùng của ba miếng kim loại trên:",
      options: [
        { key: "A", text: "Nhiệt độ của miếng chì cao nhất, rồi đến miếng đồng, miếng nhôm." },
        { key: "B", text: "Nhiệt độ miếng đồng cao nhất, rồi đến miếng nhôm, miếng chì." },
        { key: "C", text: "Nhiệt độ miếng nhôm cao nhất, rồi đến miếng đồng, miếng chì." },
        { key: "D", text: "Nhiệt độ ba miếng bằng nhau." }
      ],
      answer: "D",
      explanation: {
        summary: "Khi thả cả ba miếng kim loại vào cùng một cốc nước nóng và để đến trạng thái cân bằng nhiệt, toàn bộ hệ (nước và ba miếng kim loại) sẽ đạt chung một nhiệt độ cân bằng.",
        steps: "$t_{\\text{đồng}} = t_{\\text{nhôm}} = t_{\\text{chì}} = t_{\\text{cân bằng}}$.",
        analysis: "Chọn <strong>D</strong>. Nhiệt dung riêng khác nhau chỉ làm nhiệt lượng mỗi miếng thu vào khác nhau, không làm nhiệt độ cân bằng khác nhau."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Nhiệt dung riêng của đồng lớn hơn chì. Vì vậy để tăng nhiệt độ của $3\\text{ kg}$ đồng và $3\\text{ kg}$ chì thêm $15^\\circ\\text{C}$ thì:",
      options: [
        { key: "A", text: "Khối chì cần nhiều nhiệt lượng hơn khối đồng." },
        { key: "B", text: "Khối đồng cần nhiều nhiệt lượng hơn khối chì." },
        { key: "C", text: "Hai khối đều cần nhiệt lượng như nhau." },
        { key: "D", text: "Không khẳng định được." }
      ],
      answer: "B",
      explanation: {
        summary: "Công thức tính nhiệt lượng $Q = m c \\Delta t$. Cùng khối lượng $m = 3\\text{ kg}$ và cùng độ tăng nhiệt độ $\\Delta t = 15^\\circ\\text{C}$ thì $Q$ tỉ lệ thuận với $c$.",
        steps: "Vì $c_{\\text{đồng}} > c_{\\text{chì}}$ nên $Q_{\\text{đồng}} > Q_{\\text{chì}}$.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Trong các tính chất sau, tính chất nào <strong>không phải</strong> của chất khí?",
      options: [
        { key: "A", text: "Có hình dạng cố định." },
        { key: "B", text: "Chiếm toàn bộ thể tích của bình chứa." },
        { key: "C", text: "Tác dụng lực lên mọi phần diện tích bình chứa." },
        { key: "D", text: "Thể tích giảm đáng kể khi tăng áp suất." }
      ],
      answer: "A",
      explanation: {
        summary: "Chất khí không có hình dạng riêng và không có thể tích riêng; nó luôn có hình dạng và thể tích của bình chứa.",
        steps: "Tính chất \"có hình dạng cố định\" là đặc trưng của chất rắn.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Khi nhiệt độ trong một bình giảm, áp suất của khối khí trong bình cũng giảm đó là vì",
      options: [
        { key: "A", text: "số lượng phân tử tăng." },
        { key: "B", text: "phân tử khí chuyển động chậm hơn." },
        { key: "C", text: "phân tử va chạm với nhau nhiều hơn." },
        { key: "D", text: "khoảng cách giữa các phân tử tăng." }
      ],
      answer: "B",
      explanation: {
        summary: "Nhiệt độ giảm làm động năng trung bình của các phân tử giảm, tức là các phân tử chuyển động chậm hơn.",
        steps: "Khi chuyển động chậm hơn, phân tử va chạm vào thành bình ít thường xuyên hơn và với xung lực nhỏ hơn $\\Rightarrow$ áp suất giảm.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Đối với một lượng khí lí tưởng xác định, khi nhiệt độ không đổi thì áp suất",
      options: [
        { key: "A", text: "tỉ lệ nghịch với thể tích." },
        { key: "B", text: "tỉ lệ thuận với thể tích." },
        { key: "C", text: "tỉ lệ thuận với bình phương thể tích." },
        { key: "D", text: "tỉ lệ nghịch với bình phương thể tích." }
      ],
      answer: "A",
      explanation: {
        summary: "Định luật Boyle: trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, áp suất tỉ lệ nghịch với thể tích.",
        steps: "$p \\sim \\frac{1}{V} \\Leftrightarrow pV = \\text{hằng số}$.",
        analysis: "Chọn <strong>A</strong>."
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
        summary: "Định nghĩa các đẳng quá trình: $T = \\text{const}$ là đẳng nhiệt, $V = \\text{const}$ là đẳng tích, $p = \\text{const}$ là đẳng áp.",
        steps: "Áp suất không đổi $\\Rightarrow$ quá trình đẳng áp.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Giữ áp suất của một khối lượng khí nhất định không đổi và giảm nhiệt độ thì khối lượng riêng của khí",
      options: [
        { key: "A", text: "tăng lên." },
        { key: "B", text: "giảm đi." },
        { key: "C", text: "không đổi." },
        { key: "D", text: "tăng đến cực đại rồi giảm đi." }
      ],
      answer: "A",
      explanation: {
        summary: "Trong quá trình đẳng áp, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối ($V \\propto T$), còn khối lượng riêng $\\rho = \\frac{m}{V}$ tỉ lệ nghịch với thể tích.",
        steps: "Nhiệt độ $T$ giảm $\\Rightarrow$ thể tích $V$ giảm $\\Rightarrow$ khối lượng riêng $\\rho = \\frac{m}{V}$ tăng lên.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khi làm nóng một lượng khí có thể tích không đổi thì",
      options: [
        { key: "A", text: "áp suất khí không đổi." },
        { key: "B", text: "số phân tử trong một đơn vị thể tích không đổi." },
        { key: "C", text: "số phân tử trong một đơn vị thể tích tăng tỉ lệ thuận với nhiệt độ." },
        { key: "D", text: "số phân tử trong một đơn vị thể tích giảm tỉ lệ nghịch với nhiệt độ." }
      ],
      answer: "B",
      explanation: {
        summary: "Mật độ phân tử là $\\mu = \\frac{N}{V}$. Với một lượng khí xác định ($N = \\text{const}$) trong bình có thể tích không đổi ($V = \\text{const}$), mật độ phân tử không đổi.",
        steps: "Khi làm nóng đẳng tích, áp suất tăng tỉ lệ thuận với nhiệt độ tuyệt đối, còn $\\mu = \\frac{N}{V} = \\text{hằng số}$.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình chứa khí oxygen dung tích $0{,}01\\text{ m}^3$ ở áp suất $250\\text{ kPa}$ và nhiệt độ $27^\\circ\\text{C}$. Tính khối lượng khí oxygen trong bình. Cho biết khối lượng mol của khí oxygen là $M = 32\\text{ g/mol}$ và hằng số khí lí tưởng $R \\approx 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.",
      options: [
        { key: "A", text: "$10{,}5\\text{ g}$." },
        { key: "B", text: "$40{,}3\\text{ g}$." },
        { key: "C", text: "$32{,}1\\text{ g}$." },
        { key: "D", text: "$25{,}75\\text{ g}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Áp dụng phương trình Clapeyron $pV = \\frac{m}{M}RT$ với $V = 0{,}01\\text{ m}^3$, $p = 250\\cdot 10^3\\text{ Pa}$, $T = 27 + 273 = 300\\text{ K}$.",
        steps: "$m = \\frac{p V M}{R T} = \\frac{250\\cdot 10^3 \\cdot 0{,}01 \\cdot 32}{8{,}31 \\cdot 300} = \\frac{80\\,000}{2\\,493} \\approx 32{,}09\\text{ g} \\approx 32{,}1\\text{ g}$.",
        analysis: "Chọn <strong>C</strong>. Nhớ đổi nhiệt độ từ $27^\\circ\\text{C}$ sang $300\\text{ K}$ và áp suất sang $\\text{Pa}$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Xét các nhận định về quá trình đẳng nhiệt và định luật Boyle của một lượng khí lí tưởng xác định:",
      statements: [
        {
          key: "a",
          text: "Đường đẳng nhiệt trong hệ tọa độ $(p, V)$ là một đường hypebol.",
          answer: true,
          explanation: "Vì $p = \\frac{\\text{const}}{V}$ nên đồ thị trong hệ tọa độ $(p, V)$ là một nhánh của đường hypebol."
        },
        {
          key: "b",
          text: "Đường đẳng nhiệt trong hệ tọa độ $(p, T)$ là một đoạn thẳng vuông góc với trục $OT$.",
          answer: true,
          explanation: "Quá trình đẳng nhiệt có $T = \\text{const}$ nên đường biểu diễn vuông góc với trục nhiệt độ $OT$."
        },
        {
          key: "c",
          text: "Đường đẳng nhiệt trong hệ tọa độ $(V, T)$ là một đoạn thẳng song song với trục $OT$.",
          answer: false,
          explanation: "Trong hệ $(V, T)$, đường đẳng nhiệt có $T = \\text{const}$ nên phải vuông góc với trục $OT$ (song song trục $OV$)."
        },
        {
          key: "d",
          text: "Nếu áp suất của một lượng khí lí tưởng xác định tăng $2\\cdot 10^5\\text{ Pa}$ thì thể tích biến đổi $3\\text{ lít}$. Nếu áp suất của lượng khí trên tăng $5\\cdot 10^5\\text{ Pa}$ thì thể tích biến đổi $5\\text{ lít}$. Biết nhiệt độ không đổi trong các quá trình trên. Áp suất ban đầu của khối khí là $5\\cdot 10^5\\text{ Pa}$.",
          answer: false,
          explanation: "Giải hệ định luật Boyle cho ra $p_1 = 4\\cdot 10^5\\text{ Pa}$ và $V_1 = 9\\text{ lít}$, không phải $5\\cdot 10^5\\text{ Pa}$."
        }
      ],
      explanation: {
        summary: "Kết hợp nhận dạng đồ thị đường đẳng nhiệt trong các hệ tọa độ và giải hệ phương trình định luật Boyle.",
        steps: "Xét ý d), đặt $p_1$ tính theo đơn vị $10^5\\text{ Pa}$ và $V_1$ tính theo lít. Khi áp suất tăng thì thể tích giảm:<br/>• $p_1 V_1 = (p_1 + 2)(V_1 - 3) \\Rightarrow 2V_1 - 3p_1 = 6 \\quad (1)$<br/>• $p_1 V_1 = (p_1 + 5)(V_1 - 5) \\Rightarrow 5V_1 - 5p_1 = 25 \\Rightarrow V_1 = p_1 + 5 \\quad (2)$<br/>Thay $(2)$ vào $(1)$: $2(p_1 + 5) - 3p_1 = 6 \\Rightarrow p_1 = 4$ (tức $4\\cdot 10^5\\text{ Pa}$) và $V_1 = 9\\text{ lít}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Sai – d) Sai</strong>. Lưu ý quan trọng ở ý d): khi áp suất tăng thì thể tích phải GIẢM ($V_1 - 3$ và $V_1 - 5$)."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Trong các phát biểu sau đây về một lượng khí lí tưởng xác định, phát biểu nào là đúng, phát biểu nào là sai?",
      statements: [
        {
          key: "a",
          text: "Áp suất của khí tăng lên bằng cách làm tăng nhiệt độ ở thể tích không đổi, tương ứng động năng trung bình của các phân tử đã tăng theo sự tăng nhiệt độ.",
          answer: true,
          explanation: "$\\overline{E}_\\text{đ} = \\frac{3}{2}kT$ tỉ lệ thuận với $T$; khi $V$ không đổi, $T$ tăng làm động năng trung bình tăng và áp suất tăng."
        },
        {
          key: "b",
          text: "Khi giữ nhiệt độ không đổi, dù thể tích tăng, áp suất giảm nhưng động năng trung bình của các phân tử vẫn không thay đổi.",
          answer: true,
          explanation: "Động năng tịnh tiến trung bình chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$. Khi $T$ không đổi thì $\\overline{E}_\\text{đ}$ không đổi."
        },
        {
          key: "c",
          text: "Khi tốc độ của mỗi phân tử tăng lên gấp đôi, áp suất cũng tăng lên gấp đôi.",
          answer: false,
          explanation: "Theo công thức $p = \\frac{1}{3}\\mu m \\overline{v^2}$, áp suất tỉ lệ với bình phương tốc độ nên khi tốc độ tăng $2$ lần thì áp suất tăng $4$ lần."
        },
        {
          key: "d",
          text: "Áp suất của khí lí tưởng là $2{,}00\\text{ MPa}$, số phân tử khí trong $1{,}00\\text{ cm}^3$ là $4{,}84\\cdot 10^{20}$ hạt. Động năng trung bình của phân tử khí là $8{,}26\\cdot 10^{-21}\\text{ J}$.",
          answer: false,
          explanation: "Mật độ phân tử $\\mu = \\frac{4{,}84\\cdot 10^{20}}{10^{-6}} = 4{,}84\\cdot 10^{26}\\text{ m}^{-3}$. Từ $p = \\frac{2}{3}\\mu \\overline{E}_\\text{đ} \\Rightarrow \\overline{E}_\\text{đ} = \\frac{3p}{2\\mu} = \\frac{3\\cdot 2\\cdot 10^6}{2\\cdot 4{,}84\\cdot 10^{26}} \\approx 6{,}20\\cdot 10^{-21}\\text{ J} \\neq 8{,}26\\cdot 10^{-21}\\text{ J}$."
        }
      ],
      explanation: {
        summary: "Áp dụng liên hệ giữa áp suất và động năng tịnh tiến trung bình của phân tử khí lí tưởng: $p = \\frac{1}{3}\\mu m \\overline{v^2} = \\frac{2}{3}\\mu \\overline{E}_\\text{đ}$.",
        steps: "1. Đổi đơn vị ở ý d): $p = 2{,}00\\cdot 10^6\\text{ Pa}$, $V = 1{,}00\\text{ cm}^3 = 10^{-6}\\text{ m}^3 \\Rightarrow \\mu = 4{,}84\\cdot 10^{26}\\text{ m}^{-3}$.<br/>2. Tính $\\overline{E}_\\text{đ} = \\frac{3p}{2\\mu} = \\frac{3\\cdot 2{,}00\\cdot 10^6}{2\\cdot 4{,}84\\cdot 10^{26}} \\approx 6{,}20\\cdot 10^{-21}\\text{ J}$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Sai – d) Sai</strong>. Ý d) rất dễ bị lừa nếu nhớ nhầm hệ số $\\frac{2}{3}$ thành $\\frac{1}{2}$ (lúc đó $\\frac{2p}{\\mu} = 8{,}26\\cdot 10^{-21}\\text{ J}$)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Có bao nhiêu phát biểu <strong>đúng</strong> trong các phát biểu sau?<br/>1. Cho một cốc nước nóng tiếp xúc với cốc nước lạnh thì nhiệt năng truyền từ cốc nước nóng sang cốc nước lạnh.<br/>2. Kim loại là chất dẫn nhiệt rất tốt. Vào những ngày trời lạnh, nhiệt độ bên ngoài thấp hơn nhiệt độ của cơ thể nên khi sờ vào kim loại, nhiệt truyền từ cơ thể sang kim loại và bị phân tán nhanh, làm cho ta có cảm giác bị lạnh do mất nhiệt.<br/>3. Khi hai vật tiếp xúc nhau có nhiệt độ bằng nhau thì không có sự truyền nhiệt năng giữa chúng. Hai vật ở trạng thái cân bằng nhiệt.",
      answer: 3,
      displayAnswer: "3",
      unit: "phát biểu",
      explanation: {
        summary: "Xét bản chất sự truyền nhiệt và trạng thái cân bằng nhiệt.",
        steps: "• Phát biểu 1: Đúng (nhiệt tự truyền từ vật có nhiệt độ cao sang vật có nhiệt độ thấp).<br/>• Phát biểu 2: Đúng (cảm giác lạnh khi chạm vào kim loại do kim loại dẫn nhiệt nhanh, lấy nhiệt từ tay nhanh hơn gỗ/nhựa).<br/>• Phát biểu 3: Đúng (định nghĩa trạng thái cân bằng nhiệt).",
        analysis: "Đáp số: <strong>3</strong>."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Tính nhiệt lượng cần thiết để làm cho $20\\text{ kg}$ nước ở $20^\\circ\\text{C}$ chuyển hoàn toàn thành hơi ở $100^\\circ\\text{C}$. Cho nhiệt dung riêng là $4\\,180\\text{ J/(kg}\\cdot\\text{K)}$; nhiệt hóa hơi riêng của nước là $2{,}26\\cdot 10^6\\text{ J/kg}$ (tính theo $\\text{MJ}$ và làm tròn đến hàng phần mười).",
      answer: 51.9,
      tolerance: 0.1,
      displayAnswer: "51,9",
      unit: "MJ",
      explanation: {
        summary: "Tổng nhiệt lượng gồm nhiệt lượng đun sôi nước từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ và nhiệt lượng hóa hơi hoàn toàn $20\\text{ kg}$ nước ở $100^\\circ\\text{C}$.",
        steps: "1. $Q_1 = m c \\Delta t = 20 \\cdot 4\\,180 \\cdot (100 - 20) = 6\\,688\\,000\\text{ J} = 6{,}688\\text{ MJ}$.<br/>2. $Q_2 = m L = 20 \\cdot 2{,}26\\cdot 10^6 = 45\\,200\\,000\\text{ J} = 45{,}2\\text{ MJ}$.<br/>3. $Q = Q_1 + Q_2 = 6{,}688 + 45{,}2 = 51{,}888\\text{ MJ} \\approx 51{,}9\\text{ MJ}$.",
        analysis: "Đáp số: <strong>51,9</strong>. Nhớ đổi từ $\\text{J}$ sang $\\text{MJ}$ ($1\\text{ MJ} = 10^6\\text{ J}$) và làm tròn đến 1 chữ số thập phân."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một khối khí lí tưởng có nhiệt độ ở trạng thái ban đầu là $27^\\circ\\text{C}$. Sau khi đun nóng đẳng áp sao cho thể tích của khối khí tăng lên $2$ lần thì nhiệt độ của nó bằng bao nhiêu $^\\circ\\text{C}$?",
      answer: 327,
      displayAnswer: "327",
      unit: "°C",
      explanation: {
        summary: "Áp dụng định luật Charles cho quá trình đẳng áp: $T_1 = 27 + 273 = 300\\text{ K}$, $V_2 = 2V_1$.",
        steps: "$\\frac{V_2}{V_1} = \\frac{T_2}{T_1} \\Rightarrow T_2 = 2 T_1 = 2 \\cdot 300 = 600\\text{ K}$.<br/>Đổi sang độ Celsius: $t_2 = 600 - 273 = 327^\\circ\\text{C}$.",
        analysis: "Đáp số: <strong>327</strong>. Bẫy thường gặp: nhân đôi trực tiếp $27^\\circ\\text{C}$ thành $54^\\circ\\text{C}$ mà quên đổi sang thang Kelvin."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình thép chứa khí ở $77^\\circ\\text{C}$ dưới áp suất $6{,}3\\cdot 10^5\\text{ Pa}$. Làm lạnh bình tới nhiệt độ $-23^\\circ\\text{C}$ thì áp suất của khí trong bình bằng $x\\cdot 10^5\\text{ Pa}$. Giá trị của $x$ bằng bao nhiêu?",
      answer: 4.5,
      displayAnswer: "4,5",
      unit: "",
      explanation: {
        summary: "Bình thép kín nên quá trình là đẳng tích: $T_1 = 77 + 273 = 350\\text{ K}$, $T_2 = -23 + 273 = 250\\text{ K}$, $p_1 = 6{,}3\\cdot 10^5\\text{ Pa}$.",
        steps: "$\\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\Rightarrow p_2 = p_1 \\cdot \\frac{T_2}{T_1} = 6{,}3\\cdot 10^5 \\cdot \\frac{250}{350} = 4{,}5\\cdot 10^5\\text{ Pa}$.<br/>Suy ra $x = 4{,}5$.",
        analysis: "Đáp số: <strong>4,5</strong>."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Người ta thả miếng đồng $m = 0{,}5\\text{ kg}$ vào $500\\text{ g}$ nước. Miếng đồng nguội đi từ $80^\\circ\\text{C}$ đến $20^\\circ\\text{C}$. Hỏi nước nóng lên thêm bao nhiêu độ C (làm tròn đến 1 chữ số thập phân)? Lấy $c_{\\text{Cu}} = 380\\text{ J/(kg}\\cdot\\text{K)}$, $c_{\\text{H}_2\\text{O}} = 4\\,190\\text{ J/(kg}\\cdot\\text{K)}$.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Độ tăng nhiệt độ của nước $\\Delta t_{\\text{nước}}$",
          answer: 5.4,
          tolerance: 0.1,
          displayAnswer: "5,4",
          unit: "°C",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Áp dụng phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$ với $m_{\\text{Cu}} = 0{,}5\\text{ kg}$, $m_{\\text{n}} = 500\\text{ g} = 0{,}5\\text{ kg}$, $\\Delta t_{\\text{Cu}} = 80 - 20 = 60^\\circ\\text{C}$.",
        steps: "$m_{\\text{Cu}} c_{\\text{Cu}} \\Delta t_{\\text{Cu}} = m_{\\text{n}} c_{\\text{n}} \\Delta t_{\\text{n}}$<br/>$\\Rightarrow \\Delta t_{\\text{n}} = \\frac{0{,}5 \\cdot 380 \\cdot 60}{0{,}5 \\cdot 4\\,190} = \\frac{22\\,800}{4\\,190} \\approx 5{,}44^\\circ\\text{C} \\approx 5{,}4^\\circ\\text{C}$.",
        analysis: "Đáp số: <strong>5,4 °C</strong>. Vì nước có nhiệt dung riêng lớn gấp hơn 11 lần đồng nên cùng khối lượng, đồng nguội đi $60^\\circ\\text{C}$ chỉ làm nước nóng lên $5{,}4^\\circ\\text{C}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí đựng trong một xi-lanh có pit-tông chuyển động được. Các thông số trạng thái ban đầu của lượng khí này là: $2\\text{ at}$, $15\\text{ lít}$, $300\\text{ K}$. Khi pit-tông nén khí, áp suất của khí tăng lên tới $3{,}5\\text{ at}$, thể tích giảm còn $12\\text{ lít}$. Nhiệt độ của khí nén bằng bao nhiêu độ $\\text{K}$?",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "Nhiệt độ của khí nén $T_2$",
          answer: 420,
          displayAnswer: "420",
          unit: "K",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Áp dụng phương trình trạng thái khí lí tưởng $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$. Vì hai vế cùng đơn vị $\\text{at}$ và $\\text{lít}$ nên không cần đổi đơn vị.",
        steps: "$T_2 = T_1 \\cdot \\frac{p_2 V_2}{p_1 V_1} = 300 \\cdot \\frac{3{,}5 \\cdot 12}{2 \\cdot 15} = 300 \\cdot \\frac{42}{30} = 420\\text{ K}$.",
        analysis: "Đáp số: <strong>420 K</strong>."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí oxygen ở $130^\\circ\\text{C}$ dưới áp suất $10^5\\text{ N/m}^2$ được nén đẳng nhiệt đến áp suất $1{,}3\\cdot 10^5\\text{ N/m}^2$ (từ trạng thái 1 sang trạng thái 2). Cần làm lạnh đẳng tích khí (từ trạng thái 2 sang trạng thái 3) đến nhiệt độ nào để áp suất giảm bằng lúc đầu? Lấy nhiệt độ theo đơn vị $^\\circ\\text{C}$.",
      svg: '<svg viewBox="0 0 340 220" width="340" height="220" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d6-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-d6-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker></defs><line x1="55" y1="185" x2="310" y2="185" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d6-ax)"/><line x1="55" y1="185" x2="55" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d6-ax)"/><text x="316" y="189" fill="#0f172a" font-weight="600">V</text><text x="40" y="24" fill="#0f172a" font-weight="600">p</text><text x="42" y="201" fill="#334155">O</text><line x1="130" y1="58" x2="130" y2="185" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="250" y1="135" x2="250" y2="185" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="55" y1="58" x2="130" y2="58" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="55" y1="135" x2="250" y2="135" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="122" y="203" fill="#0f172a">V₂</text><text x="242" y="203" fill="#0f172a">V₁</text><text x="28" y="62" fill="#0f172a">p₂</text><text x="28" y="139" fill="#0f172a">p₁</text><path d="M 250 135 Q 170 120 130 58" fill="none" stroke="#1d4ed8" stroke-width="2.4"/><path d="M 185 112 L 177 105" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d6-cy)"/><line x1="130" y1="58" x2="130" y2="102" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d6-cy)"/><line x1="130" y1="102" x2="130" y2="135" stroke="#1d4ed8" stroke-width="2.4"/><circle cx="250" cy="135" r="4" fill="#1e3a8a"/><circle cx="130" cy="58" r="4" fill="#1e3a8a"/><circle cx="130" cy="135" r="4" fill="#1e3a8a"/><text x="258" y="133" fill="#0f172a" font-weight="700">(1)</text><text x="123" y="47" fill="#0f172a" font-weight="700">(2)</text><text x="108" y="152" fill="#0f172a" font-weight="700">(3)</text></svg>',
      subQuestions: [
        {
          id: "p4-3-a",
          label: "Nhiệt độ cuối cùng $t_3$ (theo $^\\circ\\text{C}$)",
          answer: 37,
          displayAnswer: "37",
          unit: "°C",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Trạng thái (1): $T_1 = 130 + 273 = 403\\text{ K}$, $p_1 = 10^5\\text{ Pa}$.<br/>Trạng thái (2) (nén đẳng nhiệt): $T_2 = T_1 = 403\\text{ K}$, $p_2 = 1{,}3\\cdot 10^5\\text{ Pa}$.<br/>Trạng thái (3) (làm lạnh đẳng tích): $p_3 = p_1 = 10^5\\text{ Pa}$.",
        steps: "Áp dụng định luật đẳng tích cho quá trình $(2) \\to (3)$:<br/>$\\frac{p_2}{T_2} = \\frac{p_3}{T_3} \\Rightarrow T_3 = T_2 \\cdot \\frac{p_3}{p_2} = 403 \\cdot \\frac{10^5}{1{,}3\\cdot 10^5} = 310\\text{ K}$.<br/>Đổi sang độ Celsius: $t_3 = T_3 - 273 = 310 - 273 = 37^\\circ\\text{C}$.",
        analysis: "Đáp số: <strong>37 °C</strong>. Nhớ đổi $130^\\circ\\text{C} \\to 403\\text{ K}$ trước khi chia tỉ lệ, rồi đổi ngược $310\\text{ K} \\to 37^\\circ\\text{C}$ ở bước cuối."
      }
    }
  ]
};
