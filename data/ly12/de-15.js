window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-15"] = {
  id: "ly12-de-15",
  grade: 12,
  title: "Đề 15 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 5",
  durationMinutes: 45,
  constantsNote: "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Điểm khác nhau cơ bản giữa sự sôi và sự bay hơi là",
      options: [
        { key: "A", text: "sự sôi chỉ xảy ra ở bề mặt chất lỏng." },
        { key: "B", text: "sự sôi xảy ra cả ở bên trong và trên bề mặt chất lỏng, ở một nhiệt độ xác định (khi áp suất không đổi)." },
        { key: "C", text: "sự sôi xảy ra ở mọi nhiệt độ." },
        { key: "D", text: "sự bay hơi chỉ xảy ra ở nhiệt độ sôi." }
      ],
      answer: "B",
      explanation: {
        summary: "So sánh hai hình thức hoá hơi: sự bay hơi và sự sôi.",
        steps: "Sự bay hơi xảy ra ở mọi nhiệt độ và chỉ diễn ra trên bề mặt thoáng của chất lỏng. Ngược lại, sự sôi xảy ra cả ở bên trong lòng chất lỏng (tạo bọt khí) lẫn trên bề mặt, và chỉ diễn ra tại một nhiệt độ sôi xác định ứng với mỗi áp suất.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Có thể làm thay đổi nội năng của một vật bằng cách",
      options: [
        { key: "A", text: "chỉ thực hiện công." },
        { key: "B", text: "chỉ truyền nhiệt." },
        { key: "C", text: "thay đổi vị trí của vật." },
        { key: "D", text: "thực hiện công hoặc truyền nhiệt." }
      ],
      answer: "D",
      explanation: {
        summary: "Hai cách làm biến đổi nội năng của một hệ nhiệt động.",
        steps: "Theo định luật I nhiệt động lực học $\\Delta U = A + Q$, nội năng của vật có thể thay đổi bằng cách thực hiện công hoặc truyền nhiệt (hoặc đồng thời cả hai).",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một khối khí nhận nhiệt lượng $100\\text{ J}$ và nội năng của nó tăng thêm $30\\text{ J}$. Công mà khối khí đã thực hiện là",
      options: [
        { key: "A", text: "$70\\text{ J}$." },
        { key: "B", text: "$130\\text{ J}$." },
        { key: "C", text: "$30\\text{ J}$." },
        { key: "D", text: "$100\\text{ J}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Cho $Q = +100\\text{ J}$, $\\Delta U = +30\\text{ J}$. Tìm công $A' = -A$ mà khối khí thực hiện.",
        steps: "Từ $\\Delta U = Q + A \\Rightarrow A = \\Delta U - Q = 30 - 100 = -70\\text{ J}$.<br>Dấu âm cho thấy khí đã thực hiện công ra bên ngoài với độ lớn $A' = 70\\text{ J}$.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Nhiệt kế thuỷ ngân hoạt động dựa trên hiện tượng",
      options: [
        { key: "A", text: "sự nóng chảy của chất rắn." },
        { key: "B", text: "sự bay hơi của chất lỏng." },
        { key: "C", text: "sự nở vì nhiệt của chất lỏng." },
        { key: "D", text: "sự dẫn điện của kim loại." }
      ],
      answer: "C",
      explanation: {
        summary: "Nguyên tắc hoạt động của nhiệt kế chất lỏng (thuỷ ngân, rượu).",
        steps: "Khi nhiệt độ thay đổi, thể tích thuỷ ngân trong bầu nhiệt kế dãn nở hoặc co lại gần như tuyến tính theo nhiệt độ, làm chiều cao cột thuỷ ngân thay đổi tương ứng trên vạch chia.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$, của đồng là $380\\text{ J/(kg}\\cdot\\text{K)}$. Cung cấp cùng một nhiệt lượng cho hai vật bằng nước và bằng đồng có cùng khối lượng thì",
      options: [
        { key: "A", text: "nước nóng lên nhiều hơn đồng." },
        { key: "B", text: "đồng nóng lên nhiều hơn nước, khoảng $11$ lần." },
        { key: "C", text: "hai vật nóng lên như nhau." },
        { key: "D", text: "đồng nóng lên ít hơn nước." }
      ],
      answer: "B",
      explanation: {
        summary: "So sánh độ tăng nhiệt độ $\\Delta t$ khi cùng $Q$ và cùng $m$.",
        steps: "Từ $Q = mc\\Delta t \\Rightarrow \\Delta t = \\frac{Q}{mc}$, suy ra $\\Delta t$ tỉ lệ nghịch với $c$.<br>Tỉ số: $\\frac{\\Delta t_{\\text{đồng}}}{\\Delta t_{\\text{nước}}} = \\frac{c_{\\text{nước}}}{c_{\\text{đồng}}} = \\frac{4200}{380} \\approx 11{,}05$ lần.",
        analysis: "Chọn B. Chất có nhiệt dung riêng càng nhỏ thì càng dễ nóng lên (và cũng dễ nguội đi)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Tốc độ chuyển động hỗn loạn của các phân tử khí phụ thuộc vào",
      options: [
        { key: "A", text: "nhiệt độ." },
        { key: "B", text: "thể tích bình." },
        { key: "C", text: "hình dạng bình." },
        { key: "D", text: "vị trí bình." }
      ],
      answer: "A",
      explanation: {
        summary: "Yếu tố quyết định tốc độ chuyển động nhiệt của phân tử khí.",
        steps: "Tốc độ căn quân phương $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ phụ thuộc vào nhiệt độ tuyệt đối $T$ (và khối lượng mol $M$ của chất khí), không phụ thuộc thể tích, hình dạng hay vị trí bình.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Gọi $\\mu$ là mật độ phân tử khí, $m$ là khối lượng một phân tử, $\\overline{v^2}$ là trung bình của bình phương tốc độ phân tử. Biểu thức áp suất chất khí theo mô hình động học phân tử là",
      options: [
        { key: "A", text: "$p = \\frac{2}{3}\\mu m \\overline{v^2}$." },
        { key: "B", text: "$p = 3\\mu m \\overline{v^2}$." },
        { key: "C", text: "$p = \\frac{1}{2}\\mu m \\overline{v^2}$." },
        { key: "D", text: "$p = \\frac{1}{3}\\mu m \\overline{v^2}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Phương trình cơ bản của thuyết động học phân tử chất khí.",
        steps: "Áp suất chất khí lí tưởng: $p = \\frac{1}{3}\\mu m \\overline{v^2} = \\frac{2}{3}\\mu E_d$ (với $E_d = \\frac{1}{2}m\\overline{v^2}$).",
        analysis: "Chọn D. Tránh nhầm hệ số $\\frac{1}{3}$ (khi viết theo $m\\overline{v^2}$) với hệ số $\\frac{2}{3}$ (khi viết theo động năng trung bình $E_d$, bẫy ở phương án A)."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Đối với một lượng khí xác định ở nhiệt độ không đổi, đồ thị biểu diễn áp suất $p$ theo nghịch đảo thể tích $\\frac{1}{V}$ là",
      options: [
        { key: "A", text: "đường hypebol." },
        { key: "B", text: "đường thẳng song song với trục hoành." },
        { key: "C", text: "đường thẳng mà đường kéo dài đi qua gốc toạ độ." },
        { key: "D", text: "đường thẳng song song với trục tung." }
      ],
      answer: "C",
      explanation: {
        summary: "Dạng đồ thị $p$ theo $\\frac{1}{V}$ của quá trình đẳng nhiệt.",
        steps: "Theo định luật Boyle: $pV = C \\Rightarrow p = C\\cdot\\left(\\frac{1}{V}\\right)$. Đây là hàm bậc nhất $y = ax$ nên đồ thị là đường thẳng có đường kéo dài đi qua gốc toạ độ.",
        analysis: "Chọn C. Tránh nhầm với đồ thị $(p, V)$ là đường hypebol (A)."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Hệ thức nào sau đây diễn tả đúng định luật Charles?",
      options: [
        { key: "A", text: "$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$." },
        { key: "B", text: "$V_1 T_1 = V_2 T_2$." },
        { key: "C", text: "$p_1 V_1 = p_2 V_2$." },
        { key: "D", text: "$\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Biểu thức định luật Charles cho quá trình đẳng áp.",
        steps: "Khi áp suất không đổi, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.",
        analysis: "Chọn A. Phương án C là định luật Boyle; D là định luật cho quá trình đẳng tích."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lượng khí đang ở $27^\\circ\\text{C}$. Để thể tích của nó tăng gấp $3$ lần khi áp suất không đổi thì phải đun nóng khí đến nhiệt độ",
      options: [
        { key: "A", text: "$81^\\circ\\text{C}$." },
        { key: "B", text: "$627^\\circ\\text{C}$." },
        { key: "C", text: "$900^\\circ\\text{C}$." },
        { key: "D", text: "$354^\\circ\\text{C}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Quá trình đẳng áp: $T_1 = 27 + 273 = 300\\text{ K}$, $V_2 = 3V_1$.",
        steps: "$T_2 = 3T_1 = 3\\cdot 300 = 900\\text{ K} \\Rightarrow t_2 = 900 - 273 = 627^\\circ\\text{C}$.",
        analysis: "Chọn B. Hai bẫy quen thuộc: nhân $27\\cdot 3 = 81^\\circ\\text{C}$ (A) và quên trừ $273$ để ra $900^\\circ\\text{C}$ (C)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khi một lượng khí lí tưởng xác định thay đổi đồng thời cả áp suất $p$, thể tích $V$ và nhiệt độ tuyệt đối $T$ thì đại lượng nào sau đây không đổi?",
      options: [
        { key: "A", text: "$\\frac{pT}{V}$." },
        { key: "B", text: "$\\frac{VT}{p}$." },
        { key: "C", text: "$pV$." },
        { key: "D", text: "$\\frac{pV}{T}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Phương trình trạng thái khí lí tưởng cho một lượng khí xác định ($n = \\text{const}$).",
        steps: "Từ $pV = nRT \\Rightarrow \\frac{pV}{T} = nR = \\text{hằng số}$.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Khối lượng riêng của khí oxygen ($M = 32\\text{ g/mol}$) ở nhiệt độ $27^\\circ\\text{C}$ và áp suất $2\\cdot 10^5\\text{ Pa}$ xấp xỉ bằng",
      options: [
        { key: "A", text: "$1{,}28\\text{ kg/m}^3$." },
        { key: "B", text: "$25{,}7\\text{ kg/m}^3$." },
        { key: "C", text: "$2{,}57\\text{ kg/m}^3$." },
        { key: "D", text: "$0{,}39\\text{ kg/m}^3$." }
      ],
      answer: "C",
      explanation: {
        summary: "Tính khối lượng riêng $\\rho = \\frac{pM}{RT}$ với $M = 0{,}032\\text{ kg/mol}$, $T = 300\\text{ K}$, $p = 2\\cdot 10^5\\text{ Pa}$.",
        steps: "Từ $pV = \\frac{m}{M}RT \\Rightarrow \\rho = \\frac{m}{V} = \\frac{pM}{RT} = \\frac{2\\cdot 10^5\\cdot 0{,}032}{8{,}31\\cdot 300} = \\frac{6400}{2493} \\approx 2{,}57\\text{ kg/m}^3$.",
        analysis: "Chọn C. Chú ý đổi $M = 32\\text{ g/mol} = 0{,}032\\text{ kg/mol}$ để kết quả ra đúng đơn vị $\\text{kg/m}^3$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Hình bên biểu diễn hai đường đẳng nhiệt ứng với nhiệt độ $T_1$ và $T_2$ của cùng một lượng khí lí tưởng trong hệ toạ độ $(p, V)$. Trạng thái A thuộc đường $T_1$, trạng thái B thuộc đường $T_2$.",
      image: "assets/images/ly12-bo8/image8.png",
      statements: [
        {
          key: "a",
          text: "Mỗi đường trên đồ thị là một đường hypebol.",
          answer: true,
          explanation: "Đúng. Trong hệ toạ độ $(p, V)$, đường đẳng nhiệt có phương trình $pV = \\text{const}$ nên là một nhánh hypebol."
        },
        {
          key: "b",
          text: "Nhiệt độ $T_1$ lớn hơn nhiệt độ $T_2$.",
          answer: false,
          explanation: "Sai. Tại cùng thể tích $V = 2\\text{ lít}$, ta có $p_B = 4{,}5\\text{ atm} > p_A = 3\\text{ atm} \\Rightarrow T_2 > T_1$."
        },
        {
          key: "c",
          text: "Trên đường $T_1$, khi thể tích khí tăng từ $2\\text{ lít}$ lên $3\\text{ lít}$ thì áp suất giảm từ $3\\text{ atm}$ xuống $1{,}5\\text{ atm}$.",
          answer: false,
          explanation: "Sai. Trên $T_1$: $pV = 3\\cdot 2 = 6\\text{ atm}\\cdot\\text{lít}$. Khi $V = 3\\text{ lít}$ thì $p = \\frac{6}{3} = 2\\text{ atm}$ (không phải $1{,}5\\text{ atm}$)."
        },
        {
          key: "d",
          text: "Nếu $T_1 = 300\\text{ K}$ thì $T_2 = 177^\\circ\\text{C}$.",
          answer: true,
          explanation: "Đúng. Cùng $V = 2\\text{ lít}$: $T_2 = T_1\\frac{p_B}{p_A} = 300\\cdot\\frac{4{,}5}{3} = 450\\text{ K} = 177^\\circ\\text{C}$."
        }
      ],
      explanation: {
        summary: "Đọc toạ độ từ hình vẽ: $A(V = 2\\text{ lít}, p = 3\\text{ atm})$ nằm trên đường $T_1$; $B(V = 2\\text{ lít}, p = 4{,}5\\text{ atm})$ nằm trên đường $T_2$.",
        steps: "• Đường đẳng nhiệt ở xa gốc toạ độ hơn có tích $pV = nRT$ lớn hơn nên nhiệt độ cao hơn: $T_2 > T_1$.<br>• Trên đường $T_1$: $p_A V_A = 3\\cdot 2 = 6\\text{ atm}\\cdot\\text{lít}$. Khi $V' = 3\\text{ lít} \\Rightarrow p' = \\frac{6}{3} = 2\\text{ atm}$.<br>• So sánh A và B (cùng $V = 2\\text{ lít}$): $\\frac{T_2}{T_1} = \\frac{p_B}{p_A} = \\frac{4{,}5}{3} = 1{,}5 \\Rightarrow T_2 = 1{,}5\\cdot 300 = 450\\text{ K} \\Rightarrow t_2 = 450 - 273 = 177^\\circ\\text{C}$.",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Sai, d) Đúng."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình chứa hỗn hợp khí hydrogen ($M = 2\\text{ g/mol}$) và khí oxygen ($M = 32\\text{ g/mol}$) ở cùng nhiệt độ $27^\\circ\\text{C}$, coi là khí lí tưởng.",
      statements: [
        {
          key: "a",
          text: "Động năng tịnh tiến trung bình của phân tử hydrogen bằng động năng tịnh tiến trung bình của phân tử oxygen.",
          answer: true,
          explanation: "Đúng. $E_d = \\frac{3}{2}kT$ chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$."
        },
        {
          key: "b",
          text: "Tốc độ căn quân phương của phân tử hydrogen lớn gấp $16$ lần của phân tử oxygen.",
          answer: false,
          explanation: "Sai. $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\Rightarrow \\frac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4$ lần."
        },
        {
          key: "c",
          text: "Động năng tịnh tiến trung bình của mỗi phân tử khí xấp xỉ $6{,}21\\cdot 10^{-21}\\text{ J}$.",
          answer: true,
          explanation: "Đúng. $E_d = \\frac{3}{2}\\cdot 1{,}38\\cdot 10^{-23}\\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$."
        },
        {
          key: "d",
          text: "Tốc độ căn quân phương của phân tử hydrogen xấp xỉ $1{,}93\\text{ km/s}$.",
          answer: true,
          explanation: "Đúng. $v_{\\text{H}_2} = \\sqrt{\\frac{3\\cdot 8{,}31\\cdot 300}{0{,}002}} \\approx 1934\\text{ m/s} \\approx 1{,}93\\text{ km/s}$."
        }
      ],
      explanation: {
        summary: "Hỗn hợp $\\text{H}_2$ ($M_1 = 0{,}002\\text{ kg/mol}$) và $\\text{O}_2$ ($M_2 = 0{,}032\\text{ kg/mol}$) ở cùng $T = 27 + 273 = 300\\text{ K}$.",
        steps: "a), c) $E_d = \\frac{3}{2}kT = 1{,}5\\cdot 1{,}38\\cdot 10^{-23}\\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$ cho cả hai loại khí.<br>b) Tỉ số tốc độ căn quân phương: $\\frac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\frac{M_{\\text{O}_2}}{M_{\\text{H}_2}}} = \\sqrt{\\frac{32}{2}} = 4$.<br>d) $v_{\\text{H}_2} = \\sqrt{\\frac{3RT}{M_{\\text{H}_2}}} = \\sqrt{\\frac{3\\cdot 8{,}31\\cdot 300}{2\\cdot 10^{-3}}} = \\sqrt{3\\,739\\,500} \\approx 1933{,}8\\text{ m/s} \\approx 1{,}93\\text{ km/s}$.",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Đúng, d) Đúng. Bẫy kinh điển ở ý b): quên lấy căn bậc hai khi lập tỉ số $M_{\\text{O}_2}/M_{\\text{H}_2} = 16$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Cho công thức $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$. Nhiệt độ một ngày hè được đo là $95^\\circ\\text{F}$. Nhiệt độ này theo thang Kelvin bằng bao nhiêu $\\text{K}$? (Lấy $T = t + 273$)",
      answer: 308,
      displayAnswer: "308",
      tolerance: 0.1,
      unit: "K",
      explanation: {
        summary: "Đổi $95^\\circ\\text{F}$ sang $^\\circ\\text{C}$, rồi cộng $273$ để ra thang Kelvin.",
        steps: "$t(^\\circ\\text{C}) = \\frac{95 - 32}{1{,}8} = \\frac{63}{1{,}8} = 35^\\circ\\text{C}$.<br>$T(\\text{K}) = 35 + 273 = 308\\text{ K}$.",
        analysis: "Đáp án: $308$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một nhiệt lượng kế bằng đồng khối lượng $0{,}1\\text{ kg}$ chứa $0{,}4\\text{ kg}$ nước ở $20^\\circ\\text{C}$. Thả vào nhiệt lượng kế một miếng kim loại khối lượng $0{,}2\\text{ kg}$ đã được nung nóng tới $100^\\circ\\text{C}$. Nhiệt độ khi cân bằng nhiệt là $24^\\circ\\text{C}$. Biết nhiệt dung riêng của đồng là $380\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua sự trao đổi nhiệt với môi trường. Nhiệt dung riêng của kim loại là bao nhiêu $\\text{J/(kg}\\cdot\\text{K)}$? (Làm tròn đến phần nguyên)",
      answer: 452,
      displayAnswer: "452",
      tolerance: 1,
      unit: "$\\text{J/(kg}\\cdot\\text{K)}$",
      explanation: {
        summary: "Cân bằng nhiệt 3 vật: đồng ($0{,}1\\text{ kg}$) và nước ($0{,}4\\text{ kg}$) cùng thu nhiệt từ $20^\\circ\\text{C}$ lên $24^\\circ\\text{C}$; miếng kim loại ($0{,}2\\text{ kg}$) toả nhiệt từ $100^\\circ\\text{C}$ xuống $24^\\circ\\text{C}$.",
        steps: "$Q_{\\text{thu}} = (m_1 c_1 + m_2 c_2)(24 - 20) = (0{,}1\\cdot 380 + 0{,}4\\cdot 4200)\\cdot 4 = 1718\\cdot 4 = 6872\\text{ J}$.<br>$Q_{\\text{tỏa}} = m_3 c_3(100 - 24) = 0{,}2\\cdot 76\\cdot c_3 = 15{,}2 c_3$.<br>Cân bằng nhiệt: $15{,}2 c_3 = 6872 \\Rightarrow c_3 = \\frac{6872}{15{,}2} \\approx 452{,}1\\text{ J/(kg}\\cdot\\text{K)} \\approx 452\\text{ J/(kg}\\cdot\\text{K)}$.",
        analysis: "Đáp án: $452$. Không bỏ sót nhiệt lượng thu vào của nhiệt lượng kế bằng đồng ($38\\cdot 4 = 152\\text{ J}$)."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Nén đẳng nhiệt một lượng khí từ thể tích $10\\text{ lít}$ xuống còn $4\\text{ lít}$. Áp suất của khí tăng lên bao nhiêu lần?",
      answer: 2.5,
      displayAnswer: "2,5",
      tolerance: 0.02,
      unit: "lần",
      explanation: {
        summary: "Áp dụng định luật Boyle cho quá trình nén đẳng nhiệt.",
        steps: "$\\frac{p_2}{p_1} = \\frac{V_1}{V_2} = \\frac{10}{4} = 2{,}5$ lần.",
        analysis: "Đáp án: $2{,}5$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình thép dung tích $50\\text{ lít}$ chứa khí hydrogen ở áp suất $5\\text{ MPa}$ và nhiệt độ $37^\\circ\\text{C}$. Dùng bình này bơm các quả bóng bay, mỗi quả sau khi bơm có thể tích $10\\text{ lít}$, áp suất $1{,}05\\cdot 10^5\\text{ Pa}$ và nhiệt độ $12^\\circ\\text{C}$. Khi áp suất khí trong bình giảm còn $1{,}05\\cdot 10^5\\text{ Pa}$ (nhiệt độ $12^\\circ\\text{C}$) thì không bơm được nữa. Hỏi bình bơm được tối đa bao nhiêu quả bóng bay?",
      answer: 213,
      displayAnswer: "213",
      tolerance: 0.1,
      unit: "quả",
      explanation: {
        summary: "Bảo toàn tổng số mol khí ban đầu trong bình thép bằng số mol khí trong $N$ quả bóng cộng số mol khí còn dư lại trong bình thép.",
        steps: "Ta có $V_0 = 50\\text{ lít}$, $p_0 = 5\\cdot 10^6\\text{ Pa}$, $T_0 = 37 + 273 = 310\\text{ K}$.<br>Sau khi bơm $N$ quả bóng ($V_b = 10\\text{ lít}$), toàn bộ khí (trong $N$ quả bóng và phần còn lại trong bình $V_0$) đều ở $p_1 = 1{,}05\\cdot 10^5\\text{ Pa}$ và $T_1 = 12 + 273 = 285\\text{ K}$.<br>Áp dụng phương trình trạng thái: $\\frac{p_0 V_0}{T_0} = \\frac{p_1(V_0 + N V_b)}{T_1}$.<br>$V_0 + N V_b = 50\\cdot\\frac{5\\cdot 10^6}{1{,}05\\cdot 10^5}\\cdot\\frac{285}{310} \\approx 2188{,}94\\text{ lít}$.<br>$N = \\frac{2188{,}94 - 50}{10} \\approx 213{,}89$.<br>Vì không đủ khí bơm đầy quả thứ $214$ nên bơm được tối đa $213$ quả bóng bay.",
        analysis: "Đáp án: $213$. Hai bẫy cực quan trọng: (1) phải trừ đi phần khí $V_0 = 50\\text{ lít}$ còn kẹt lại trong bình; (2) kết quả $213{,}89$ phải lấy phần nguyên $213$ (không làm tròn lên $214$)."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Pha $2\\text{ kg}$ nước ở $80^\\circ\\text{C}$ với $3\\text{ kg}$ nước ở $20^\\circ\\text{C}$. Bỏ qua sự trao đổi nhiệt với bình chứa và môi trường. Tính nhiệt độ của hỗn hợp khi cân bằng nhiệt.",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt độ cân bằng nhiệt $t$ của hỗn hợp",
          answer: 44,
          displayAnswer: "44",
          tolerance: 0.1,
          unit: "$^\\circ\\text{C}$",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Hai phần đều là nước (cùng nhiệt dung riêng $c$), áp dụng phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$.",
        steps: "$m_1 c(80 - t) = m_2 c(t - 20) \\Rightarrow 2(80 - t) = 3(t - 20)$<br>$160 - 2t = 3t - 60 \\Rightarrow 5t = 220 \\Rightarrow t = 44^\\circ\\text{C}$.",
        analysis: "Khi pha cùng một chất lỏng, nhiệt dung riêng $c$ triệt tiêu hai vế: $t = \\frac{m_1 t_1 + m_2 t_2}{m_1 + m_2} = \\frac{2\\cdot 80 + 3\\cdot 20}{2 + 3} = 44^\\circ\\text{C}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một bình kín chứa khí nén ở nhiệt độ $27^\\circ\\text{C}$ và áp suất $40\\text{ atm}$. Mở van cho một nửa lượng khí trong bình thoát ra ngoài, khi đó nhiệt độ khí còn lại trong bình hạ xuống còn $12^\\circ\\text{C}$. Tính áp suất khí còn lại trong bình.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Áp suất khí còn lại trong bình $p_2$",
          answer: 19,
          displayAnswer: "19",
          tolerance: 0.05,
          unit: "atm",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Bình có thể tích không đổi $V = \\text{const}$, số mol giảm một nửa ($n_2 = 0{,}5n_1$), nhiệt độ giảm từ $T_1 = 300\\text{ K}$ xuống $T_2 = 12 + 273 = 285\\text{ K}$.",
        steps: "Từ phương trình Clapeyron $pV = nRT \\Rightarrow p \\propto nT$ (do $V$ không đổi).<br>$\\frac{p_2}{p_1} = \\frac{n_2 T_2}{n_1 T_1} = \\frac{1}{2}\\cdot\\frac{285}{300} = 0{,}475$.<br>$p_2 = 40\\cdot 0{,}475 = 19\\text{ atm}$.",
        analysis: "Khi lượng khí thay đổi ($n_2 \\ne n_1$), tuyệt đối không dùng $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$ mà phải dùng $\\frac{p_1 V_1}{n_1 T_1} = \\frac{p_2 V_2}{n_2 T_2}$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình $(1) \\to (2) \\to (3) \\to (1)$ được biểu diễn trong hệ toạ độ $(V, T)$ như hình vẽ. Biết ở trạng thái $(1)$ khí có áp suất $p_1 = 2\\text{ atm}$. Tính áp suất $p_2$, thể tích $V_3$ và áp suất $p_3$.",
      image: "assets/images/ly12-bo8/image9.png",
      subQuestions: [
        {
          id: "p4-3a",
          label: "Áp suất $p_2$ ở trạng thái (2)",
          answer: 4,
          displayAnswer: "4",
          tolerance: 0.02,
          unit: "atm",
          points: 0.4,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "Thể tích $V_3$ ở trạng thái (3)",
          answer: 1.5,
          displayAnswer: "1,5",
          tolerance: 0.02,
          unit: "lít",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "Áp suất $p_3$ ở trạng thái (3)",
          answer: 4,
          displayAnswer: "4",
          tolerance: 0.02,
          unit: "atm",
          points: 0.3,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $(V, T)$: trạng thái $(1)$ có $V_1 = 3\\text{ lít}, T_1 = 300\\text{ K}, p_1 = 2\\text{ atm}$; trạng thái $(2)$ có $V_2 = 3\\text{ lít}, T_2 = 600\\text{ K}$; trạng thái $(3)$ có $T_3 = 300\\text{ K}$.",
        steps: "• Quá trình $(1) \\to (2)$ đẳng tích ($V_1 = V_2 = 3\\text{ lít}$): $\\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\Rightarrow p_2 = 2\\cdot\\frac{600}{300} = 4\\text{ atm}$.<br>• Quá trình $(2) \\to (3)$ là đoạn thẳng có đường kéo dài đi qua gốc $O$ trên hệ $(V, T)$ $\\Rightarrow$ quá trình <strong>đẳng áp</strong>, nên $p_3 = p_2 = 4\\text{ atm}$.<br>Áp dụng định luật Charles cho $(2) \\to (3)$: $V_3 = V_2\\cdot\\frac{T_3}{T_2} = 3\\cdot\\frac{300}{600} = 1{,}5\\text{ lít}$.",
        analysis: "Kiểm tra chéo trên quá trình đẳng nhiệt $(3) \\to (1)$: $p_3 V_3 = 4\\cdot 1{,}5 = 6 = p_1 V_1 = 2\\cdot 3$ (hoàn toàn chính xác)."
      }
    }
  ]
};
