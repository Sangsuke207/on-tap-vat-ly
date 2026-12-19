window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-11"] = {
  id: "ly12-de-11",
  grade: 12,
  title: "Đề 11 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 6",
  durationMinutes: 45,
  constantsNote:
    "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Nội dung nào sau đây <strong>không</strong> thuộc mô hình động học phân tử về cấu tạo chất?",
      options: [
        { key: "A", text: "Các chất được cấu tạo từ các hạt riêng biệt là phân tử." },
        { key: "B", text: "Các phân tử chuyển động càng nhanh thì nhiệt độ của vật càng thấp." },
        { key: "C", text: "Các phân tử chuyển động hỗn loạn không ngừng." },
        { key: "D", text: "Giữa các phân tử có lực hút và lực đẩy." }
      ],
      answer: "B",
      explanation: {
        summary: "Theo mô hình động học phân tử, tốc độ chuyển động nhiệt của các phân tử càng lớn thì nhiệt độ của vật càng cao.",
        steps: "Phát biểu B nói \"nhiệt độ càng thấp\" là hoàn toàn ngược với bản chất vật lí.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Hệ thức $\\Delta U = A + Q$ với $A > 0$ và $Q < 0$ diễn tả quá trình vật",
      options: [
        { key: "A", text: "nhận công và truyền nhiệt lượng ra bên ngoài." },
        { key: "B", text: "nhận công và nhận nhiệt lượng." },
        { key: "C", text: "thực hiện công và nhận nhiệt lượng." },
        { key: "D", text: "thực hiện công và truyền nhiệt lượng ra bên ngoài." }
      ],
      answer: "A",
      explanation: {
        summary: "Quy ước dấu của định luật I nhiệt động lực học: $A > 0$ là vật nhận công; $Q < 0$ là vật truyền nhiệt ra ngoài.",
        steps: "$A > 0, Q < 0 \\Rightarrow$ vật nhận công và truyền nhiệt lượng ra bên ngoài.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một khối khí nhận nhiệt lượng $800\\text{ J}$ và dãn nở đẳng áp ở áp suất $2\\cdot 10^{5}\\text{ Pa}$, thể tích tăng từ $1{,}5\\text{ lít}$ đến $3{,}5\\text{ lít}$. Nội năng của khối khí",
      options: [
        { key: "A", text: "tăng $1200\\text{ J}$." },
        { key: "B", text: "giảm $400\\text{ J}$." },
        { key: "C", text: "tăng $400\\text{ J}$." },
        { key: "D", text: "tăng $800\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Cho $Q = +800\\text{ J}$, $p = 2\\cdot 10^{5}\\text{ Pa}$, $\\Delta V = 3{,}5 - 1{,}5 = 2\\text{ lít} = 2\\cdot 10^{-3}\\text{ m}^3$.",
        steps: "Khí dãn nở nên thực hiện công $A' = p\\Delta V = 2\\cdot 10^{5} \\cdot 2\\cdot 10^{-3} = 400\\text{ J} \\Rightarrow A = -400\\text{ J}$.<br>Độ biến thiên nội năng: $\\Delta U = A + Q = -400 + 800 = +400\\text{ J}$.",
        analysis: "Chọn C. Khí nhận $800\\text{ J}$ nhiệt lượng, dùng $400\\text{ J}$ để sinh công dãn nở nên nội năng còn lại tăng $400\\text{ J}$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Nhiệt độ của một vật càng cao thì",
      options: [
        { key: "A", text: "khối lượng của vật càng lớn." },
        { key: "B", text: "các phân tử cấu tạo nên vật càng đứng yên." },
        { key: "C", text: "khoảng cách giữa các phân tử càng nhỏ." },
        { key: "D", text: "các phân tử cấu tạo nên vật chuyển động nhiệt càng nhanh." }
      ],
      answer: "D",
      explanation: {
        summary: "Nhiệt độ tuyệt đối tỉ lệ thuận với động năng chuyển động nhiệt trung bình của các phân tử.",
        steps: "Nhiệt độ vật càng cao $\\Rightarrow$ các phân tử cấu tạo nên vật chuyển động nhiệt càng nhanh.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Biết nhiệt hoá hơi riêng của nước là $2{,}26\\cdot 10^{6}\\text{ J/kg}$. Nhiệt lượng $1{,}13\\cdot 10^{6}\\text{ J}$ có thể làm hoá hơi hoàn toàn bao nhiêu nước ở $100\\,^\\circ\\text{C}$?",
      options: [
        { key: "A", text: "$0{,}5\\text{ kg}$." },
        { key: "B", text: "$2\\text{ kg}$." },
        { key: "C", text: "$0{,}25\\text{ kg}$." },
        { key: "D", text: "$5\\text{ kg}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Nước đang ở nhiệt độ sôi $100\\,^\\circ\\text{C}$, áp dụng công thức $Q = Lm$.",
        steps: "$m = \\dfrac{Q}{L} = \\dfrac{1{,}13\\cdot 10^{6}}{2{,}26\\cdot 10^{6}} = 0{,}5\\text{ kg}$.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Phát biểu nào sau đây <strong>không đúng</strong> với mô hình động học phân tử chất khí?",
      options: [
        { key: "A", text: "Chất khí được cấu tạo từ các phân tử có kích thước rất nhỏ." },
        { key: "B", text: "Các phân tử khí chuyển động hỗn loạn không ngừng." },
        { key: "C", text: "Các phân tử khí luôn chuyển động thẳng đều theo một hướng xác định." },
        { key: "D", text: "Khi chuyển động, các phân tử khí va chạm với nhau và với thành bình." }
      ],
      answer: "C",
      explanation: {
        summary: "Các phân tử khí chuyển động hỗn loạn theo mọi phương và liên tục đổi hướng khi va chạm.",
        steps: "Phát biểu C nói \"luôn chuyển động thẳng đều theo một hướng xác định\" là sai.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Khi đun nóng khí trong một bình kín (mật độ phân tử không đổi) thì áp suất khí tăng vì",
      options: [
        { key: "A", text: "số phân tử khí trong bình tăng lên." },
        { key: "B", text: "các phân tử khí chuyển động nhanh hơn nên va chạm vào thành bình mạnh hơn và thường xuyên hơn." },
        { key: "C", text: "khoảng cách giữa các phân tử khí tăng lên." },
        { key: "D", text: "các phân tử khí hút nhau mạnh hơn." }
      ],
      answer: "B",
      explanation: {
        summary: "Bình kín có thể tích $V$ và số phân tử $N$ không đổi nên mật độ phân tử $\\mu$ không đổi.",
        steps: "Khi đun nóng, nhiệt độ tăng làm các phân tử chuyển động nhanh hơn, động năng lớn hơn, nên chúng va chạm vào thành bình mạnh hơn và với tần suất lớn hơn $\\Rightarrow$ áp suất tăng.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Định luật Boyle áp dụng cho quá trình biến đổi trạng thái của",
      options: [
        { key: "A", text: "một lượng khí bất kì khi áp suất không đổi." },
        { key: "B", text: "một lượng khí xác định khi thể tích không đổi." },
        { key: "C", text: "một lượng khí bất kì khi nhiệt độ thay đổi." },
        { key: "D", text: "một lượng khí xác định khi nhiệt độ không đổi." }
      ],
      answer: "D",
      explanation: {
        summary: "Định luật Boyle ($pV = \\text{const}$) chỉ đúng khi khối lượng khí (số mol) xác định và nhiệt độ không đổi.",
        steps: "Áp dụng cho một lượng khí xác định trong quá trình đẳng nhiệt.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Trong hệ toạ độ $(p, T)$, đường đẳng tích của một lượng khí xác định là",
      options: [
        { key: "A", text: "đường thẳng mà đường kéo dài đi qua gốc toạ độ." },
        { key: "B", text: "đường hypebol." },
        { key: "C", text: "đường thẳng song song với trục $OT$." },
        { key: "D", text: "đường thẳng song song với trục $Op$." }
      ],
      answer: "A",
      explanation: {
        summary: "Trong quá trình đẳng tích, áp suất tỉ lệ thuận với nhiệt độ tuyệt đối: $p = \\left(\\dfrac{nR}{V}\\right)T$.",
        steps: "Đồ thị $p(T)$ là đường thẳng mà đường kéo dài đi qua gốc toạ độ $O$.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lượng khí ở $0\\,^\\circ\\text{C}$ có thể tích $5\\text{ lít}$. Đun nóng đẳng áp lượng khí đến $273\\,^\\circ\\text{C}$ thì thể tích của nó là",
      options: [
        { key: "A", text: "$2{,}5\\text{ lít}$." },
        { key: "B", text: "$5\\text{ lít}$." },
        { key: "C", text: "$10\\text{ lít}$." },
        { key: "D", text: "$15\\text{ lít}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Quá trình đẳng áp với $T_1 = 0 + 273 = 273\\text{ K}$, $V_1 = 5\\text{ lít}$, $T_2 = 273 + 273 = 546\\text{ K}$.",
        steps: "$V_2 = V_1 \\cdot \\dfrac{T_2}{T_1} = 5 \\cdot \\dfrac{546}{273} = 10\\text{ lít}$.",
        analysis: "Chọn C. Khi nhiệt độ tuyệt đối tăng gấp đôi ($273\\text{ K} \\to 546\\text{ K}$) thì thể tích tăng gấp đôi."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khinh khí cầu bay lên được là nhờ khi đốt nóng không khí bên trong khí cầu (áp suất gần như không đổi) thì khối lượng riêng của không khí bên trong",
      options: [
        { key: "A", text: "tăng." },
        { key: "B", text: "không đổi." },
        { key: "C", text: "tăng rồi giảm." },
        { key: "D", text: "giảm." }
      ],
      answer: "D",
      explanation: {
        summary: "Từ phương trình Clapeyron: $\\rho = \\dfrac{pM}{RT}$. Khi áp suất $p$ không đổi, khối lượng riêng $\\rho$ tỉ lệ nghịch với nhiệt độ tuyệt đối $T$.",
        steps: "Đốt nóng làm $T$ tăng $\\Rightarrow$ không khí dãn nở thoát bớt ra ngoài $\\Rightarrow$ khối lượng riêng $\\rho$ bên trong khí cầu giảm nhỏ hơn không khí lạnh bên ngoài, tạo lực đẩy Archimedes nâng khí cầu bay lên.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình chứa khí ở $27\\,^\\circ\\text{C}$ và áp suất $2\\text{ atm}$. Mở van cho khí thoát ra, sau đó áp suất khí trong bình còn $1{,}6\\text{ atm}$ và nhiệt độ là $15\\,^\\circ\\text{C}$. Phần trăm khối lượng khí đã thoát ra khỏi bình xấp xỉ bằng",
      options: [
        { key: "A", text: "$20\\%$." },
        { key: "B", text: "$16{,}7\\%$." },
        { key: "C", text: "$83{,}3\\%$." },
        { key: "D", text: "$25\\%$." }
      ],
      answer: "B",
      explanation: {
        summary: "Thể tích bình $V$ không đổi. Trạng thái 1: $p_1 = 2\\text{ atm},\\ T_1 = 300\\text{ K}$. Trạng thái 2: $p_2 = 1{,}6\\text{ atm},\\ T_2 = 15 + 273 = 288\\text{ K}$.",
        steps: "Từ $pV = \\dfrac{m}{M}RT \\Rightarrow \\dfrac{m_2}{m_1} = \\dfrac{p_2 T_1}{p_1 T_2} = \\dfrac{1{,}6 \\cdot 300}{2 \\cdot 288} = \\dfrac{480}{576} = \\dfrac{5}{6} \\approx 83{,}33\\%$.<br>Phần trăm khối lượng khí đã thoát ra: $\\dfrac{\\Delta m}{m_1} = 1 - \\dfrac{5}{6} = \\dfrac{1}{6} \\approx 16{,}7\\%$.",
        analysis: "Chọn B. Bẫy thường gặp: đáp án C ($83{,}3\\%$) là phần trăm khí CÒN LẠI; đáp án A ($20\\%$) là nếu quên xét sự giảm nhiệt độ."
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Hình bên là đồ thị biểu diễn sự phụ thuộc của áp suất $p$ theo nghịch đảo thể tích $1/V$ của một lượng khí lí tưởng xác định khi nhiệt độ không đổi.",
      image: "assets/images/ly12-bo8/image10.png",
      statements: [
        {
          key: "a",
          text: "Đồ thị cho thấy áp suất của khí tỉ lệ nghịch với thể tích của khí.",
          answer: true,
          explanation: "Đúng. Đường thẳng đi qua gốc toạ độ trong hệ $(p, 1/V)$ chứng tỏ $p$ tỉ lệ thuận với $1/V$, tức là $p$ tỉ lệ nghịch với $V$."
        },
        {
          key: "b",
          text: "Tích $pV$ của lượng khí này bằng $2\\text{ atm}\\cdot\\text{lít}$.",
          answer: true,
          explanation: "Đúng. Từ đồ thị, tại $\\dfrac{1}{V} = 0{,}5\\text{ lít}^{-1} \\Rightarrow V = 2\\text{ lít}$ thì $p = 1\\text{ atm}$. Do đó $pV = 1 \\cdot 2 = 2\\text{ atm}\\cdot\\text{lít}$."
        },
        {
          key: "c",
          text: "Khi thể tích khí là $4\\text{ lít}$ thì áp suất khí là $2\\text{ atm}$.",
          answer: false,
          explanation: "Sai. Vì $pV = 2\\text{ atm}\\cdot\\text{lít}$ không đổi nên khi $V = 4\\text{ lít}$ thì $p = \\dfrac{2}{4} = 0{,}5\\text{ atm}$."
        },
        {
          key: "d",
          text: "Nếu nhiệt độ của khí là $27\\,^\\circ\\text{C}$ thì lượng khí này có xấp xỉ $0{,}081\\text{ mol}$ (lấy $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$).",
          answer: true,
          explanation: "Đúng. Đổi $pV = 2 \\cdot 1{,}013\\cdot 10^5 \\cdot 10^{-3} = 202{,}6\\text{ J}$. Số mol $n = \\dfrac{pV}{RT} = \\dfrac{202{,}6}{8{,}31 \\cdot 300} \\approx 0{,}0813\\text{ mol} \\approx 0{,}081\\text{ mol}$."
        }
      ],
      explanation: {
        summary: "Đồ thị $p$ theo $1/V$ là đường thẳng qua gốc $O$ và đi qua điểm $(1/V = 0{,}5\\text{ lít}^{-1};\\ p = 1\\text{ atm})$.",
        steps: "• Độ dốc của đường thẳng chính là tích $pV = \\dfrac{p}{1/V} = \\dfrac{1}{0{,}5} = 2\\text{ atm}\\cdot\\text{lít}$.<br>• Khi $V = 4\\text{ lít} \\Rightarrow p = 2/4 = 0{,}5\\text{ atm}$.<br>• $n = \\dfrac{pV}{RT} = \\dfrac{2 \\cdot 1{,}013\\cdot 10^5 \\cdot 10^{-3}}{8{,}31 \\cdot 300} \\approx 0{,}081\\text{ mol}$.",
        analysis: "Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng. Cẩn thận đọc đúng trục hoành là $1/V$ (không phải $V$)."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình kín chứa khí lí tưởng ở nhiệt độ $27\\,^\\circ\\text{C}$, mật độ phân tử khí là $2{,}5\\cdot 10^{25}\\text{ phân tử/m}^3$.",
      statements: [
        {
          key: "a",
          text: "Động năng tịnh tiến trung bình của phân tử khí phụ thuộc vào cả nhiệt độ và loại khí.",
          answer: false,
          explanation: "Sai. $E_\\text{đ} = \\dfrac{3}{2}kT$ chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$, hoàn toàn không phụ thuộc vào loại khí."
        },
        {
          key: "b",
          text: "Động năng tịnh tiến trung bình của một phân tử khí xấp xỉ $6{,}21\\cdot 10^{-21}\\text{ J}$.",
          answer: true,
          explanation: "Đúng. $E_\\text{đ} = \\dfrac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$."
        },
        {
          key: "c",
          text: "Áp suất khí trong bình xấp xỉ $1{,}55\\cdot 10^{5}\\text{ Pa}$.",
          answer: false,
          explanation: "Sai. $p = \\dfrac{2}{3}\\mu E_\\text{đ} = \\mu k T = 2{,}5\\cdot 10^{25} \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 1{,}035\\cdot 10^{5}\\text{ Pa}$ (con số $1{,}55\\cdot 10^5\\text{ Pa}$ là bẫy quên hệ số $2/3$)."
        },
        {
          key: "d",
          text: "Nếu đun nóng khí đến $327\\,^\\circ\\text{C}$ (thể tích bình không đổi) thì áp suất khí xấp xỉ $2{,}07\\cdot 10^{5}\\text{ Pa}$.",
          answer: true,
          explanation: "Đúng. $T_2 = 327 + 273 = 600\\text{ K} = 2T_1$. Vì đẳng tích nên $p_2 = 2p_1 = 2 \\cdot 1{,}035\\cdot 10^{5} = 2{,}07\\cdot 10^{5}\\text{ Pa}$."
        }
      ],
      explanation: {
        summary: "Dữ kiện: $T_1 = 300\\text{ K}$, $\\mu = 2{,}5\\cdot 10^{25}\\text{ m}^{-3}$. Sử dụng liên hệ $E_\\text{đ} = \\dfrac{3}{2}kT$ và $p = \\mu kT = \\dfrac{2}{3}\\mu E_\\text{đ}$.",
        steps: "• $E_\\text{đ} = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$.<br>• $p_1 = 2{,}5\\cdot 10^{25} \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 1{,}035\\cdot 10^{5}\\text{ Pa}$.<br>• Khi $T_2 = 600\\text{ K} = 2T_1$ (đẳng tích) $\\Rightarrow p_2 = 2p_1 = 2{,}07\\cdot 10^{5}\\text{ Pa}$.",
        analysis: "Đáp án: a) Sai, b) Đúng, c) Sai, d) Đúng. Ý c) là bẫy quên nhân hệ số $2/3$ khi tính $p$ từ $\\mu$ và $E_\\text{đ}$."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Nhiệt độ nóng chảy của thiếc là $232\\,^\\circ\\text{C}$. Nhiệt độ này theo thang Kelvin bằng bao nhiêu K? (Lấy $T = t + 273$)",
      answer: 505,
      displayAnswer: "505",
      tolerance: 0.2,
      unit: "K",
      explanation: {
        summary: "Áp dụng công thức chuyển đổi $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
        steps: "$T = 232 + 273 = 505\\text{ K}$.",
        analysis: "Đáp số: $505\\text{ K}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Thả một cục nước đá ở $0\\,^\\circ\\text{C}$ có khối lượng $m$ vào một cốc chứa $400\\text{ g}$ nước ở $30\\,^\\circ\\text{C}$. Khi cân bằng nhiệt, nước đá tan hết và nhiệt độ của nước là $10\\,^\\circ\\text{C}$. Biết nhiệt nóng chảy riêng của nước đá là $3{,}34\\cdot 10^{5}\\text{ J/kg}$, nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua sự trao đổi nhiệt với cốc và môi trường. Giá trị của $m$ là bao nhiêu gam? (Làm tròn đến phần nguyên)",
      answer: 89,
      displayAnswer: "89",
      tolerance: 0.6,
      unit: "g",
      explanation: {
        summary: "Nước đá ở $0\\,^\\circ\\text{C}$ thu nhiệt để tan hoàn toàn rồi tăng nhiệt độ từ $0\\,^\\circ\\text{C}$ lên $10\\,^\\circ\\text{C}$; $0{,}4\\text{ kg}$ nước tỏa nhiệt giảm từ $30\\,^\\circ\\text{C}$ xuống $10\\,^\\circ\\text{C}$.",
        steps: "Phương trình cân bằng nhiệt $Q_\\text{thu} = Q_\\text{tỏa}$:<br>$m\\lambda + mc(10 - 0) = m_2 c(30 - 10)$<br>$m(3{,}34\\cdot 10^5 + 4200 \\cdot 10) = 0{,}4 \\cdot 4200 \\cdot 20$<br>$376000\\,m = 33600 \\Rightarrow m = \\dfrac{33600}{376000} \\approx 0{,}08936\\text{ kg} = 89{,}36\\text{ g} \\approx 89\\text{ g}$.",
        analysis: "Đáp số: $89\\text{ g}$. Chú ý đổi từ kg sang gam theo yêu cầu của đề bài."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Khi đun nóng đẳng tích một lượng khí thêm $1\\,^\\circ\\text{C}$ thì áp suất khí tăng thêm $\\dfrac{1}{350}$ áp suất ban đầu. Nhiệt độ ban đầu của khí là bao nhiêu K?",
      answer: 350,
      displayAnswer: "350",
      tolerance: 0.5,
      unit: "K",
      explanation: {
        summary: "Trong quá trình đẳng tích, $p$ tỉ lệ thuận với $T$, nên độ tăng tỉ đối của áp suất bằng độ tăng tỉ đối của nhiệt độ tuyệt đối.",
        steps: "Vì $\\Delta T = \\Delta t = 1\\text{ K}$ và $\\dfrac{\\Delta p}{p_1} = \\dfrac{1}{350}$, ta có:<br>$\\dfrac{\\Delta p}{p_1} = \\dfrac{\\Delta T}{T_1} \\Rightarrow \\dfrac{1}{350} = \\dfrac{1}{T_1} \\Rightarrow T_1 = 350\\text{ K}$.",
        analysis: "Đáp số: $350\\text{ K}$. Đây là dạng bài toán nhanh rất hay gặp trong đề thi trắc nghiệm."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình thuỷ tinh hở miệng chứa không khí ở $27\\,^\\circ\\text{C}$. Đun nóng bình đến $127\\,^\\circ\\text{C}$, áp suất khí quyển không đổi; bỏ qua sự nở vì nhiệt của bình. Lượng không khí đã thoát ra khỏi bình bằng bao nhiêu phần trăm lượng không khí ban đầu?",
      answer: 25,
      displayAnswer: "25",
      tolerance: 0.2,
      unit: "%",
      explanation: {
        summary: "Bình hở miệng nên áp suất khí trong bình luôn bằng áp suất khí quyển $p = \\text{const}$, thể tích bình $V = \\text{const}$.",
        steps: "Từ phương trình Clapeyron $pV = \\dfrac{m}{M}RT \\Rightarrow mT = \\text{hằng số}$.<br>Với $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$:<br>$\\dfrac{m_2}{m_1} = \\dfrac{T_1}{T_2} = \\dfrac{300}{400} = 0{,}75 = 75\\%$.<br>Lượng khí đã thoát ra: $\\dfrac{\\Delta m}{m_1} = 100\\% - 75\\% = 25\\%$.",
        analysis: "Đáp số: $25\\%$. Nhớ lấy $100\\% - 75\\% = 25\\%$ vì đề hỏi lượng khí ĐÃ THOÁT RA."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Dùng một bếp điện có công suất $1000\\text{ W}$, hiệu suất $80\\%$ để đun $3\\text{ lít}$ nước từ $30\\,^\\circ\\text{C}$ đến khi sôi ($100\\,^\\circ\\text{C}$). Biết nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$, khối lượng riêng của nước là $1000\\text{ kg/m}^3$. Tính nhiệt lượng nước cần thu vào và thời gian đun.",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt lượng nước cần thu vào $Q_i$ (đơn vị kJ)",
          answer: 882,
          displayAnswer: "882",
          tolerance: 1,
          unit: "kJ",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-1b",
          label: "Thời gian đun nước $t$ (đơn vị giây)",
          answer: 1102.5,
          displayAnswer: "1102,5",
          tolerance: 1,
          unit: "s",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Khối lượng nước $m = \\rho V = 1000 \\cdot 3\\cdot 10^{-3} = 3\\text{ kg}$, $\\Delta t = 100 - 30 = 70\\,^\\circ\\text{C}$, $P = 1000\\text{ W}$, $H = 0{,}8$.",
        steps: "• Nhiệt lượng có ích nước cần thu vào:<br>$Q_i = m c \\Delta t = 3 \\cdot 4200 \\cdot 70 = 882000\\text{ J} = 882\\text{ kJ}$.<br>• Nhiệt lượng toàn phần bếp điện tỏa ra:<br>$Q_\\text{tp} = \\dfrac{Q_i}{H} = \\dfrac{882000}{0{,}8} = 1102500\\text{ J}$.<br>• Thời gian đun sôi nước:<br>$t = \\dfrac{Q_\\text{tp}}{P} = \\dfrac{1102500}{1000} = 1102{,}5\\text{ s}$ (tương đương $18\\text{ phút } 22{,}5\\text{ giây}$).",
        analysis: "Chú ý đặt đúng vị trí hiệu suất $H$: vì có hao phí nên $Q_\\text{tp} > Q_i \\Rightarrow Q_\\text{tp} = Q_i / H$ (không phải nhân $H$)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Ở điều kiện tiêu chuẩn ($0\\,^\\circ\\text{C}$; $1\\text{ atm}$), khí oxygen có khối lượng riêng $1{,}43\\text{ kg/m}^3$. Tính khối lượng khí oxygen đựng trong một bình kín dung tích $10\\text{ lít}$ ở áp suất $150\\text{ atm}$ và nhiệt độ $0\\,^\\circ\\text{C}$.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Khối lượng khí oxygen trong bình $m$",
          answer: 2.145,
          displayAnswer: "2,145",
          tolerance: 0.02,
          unit: "kg",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Khí ở hai trạng thái có cùng nhiệt độ $0\\,^\\circ\\text{C}$ ($T = \\text{const}$) nên khối lượng riêng tỉ lệ thuận với áp suất.",
        steps: "• Khối lượng riêng của khí oxygen ở $150\\text{ atm},\\ 0\\,^\\circ\\text{C}$:<br>$\\rho = \\rho_0 \\cdot \\dfrac{p}{p_0} = 1{,}43 \\cdot \\dfrac{150}{1} = 214{,}5\\text{ kg/m}^3$.<br>• Đổi thể tích bình: $V = 10\\text{ lít} = 10\\cdot 10^{-3}\\text{ m}^3 = 0{,}01\\text{ m}^3$.<br>• Khối lượng khí trong bình: $m = \\rho V = 214{,}5 \\cdot 0{,}01 = 2{,}145\\text{ kg}$.",
        analysis: "Đáp số: $2{,}145\\text{ kg}$. Cách khác: tính thể tích khí tương đương ở ĐKTC là $V_0 = V \\cdot p/p_0 = 1500\\text{ lít} = 1{,}5\\text{ m}^3 \\Rightarrow m = 1{,}43 \\cdot 1{,}5 = 2{,}145\\text{ kg}$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình $(1) \\to (2) \\to (3) \\to (4) \\to (1)$ được biểu diễn trong hệ toạ độ $(p, T)$ như hình vẽ. Biết ở trạng thái (1) khí có thể tích $V_1 = 2\\text{ lít}$. Tính thể tích $V_2$, nhiệt độ $T_3, T_4$ và vẽ lại chu trình trong hệ toạ độ $(p, V)$.",
      image: "assets/images/ly12-bo8/image11.png",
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
          label: "Nhiệt độ $T_3$ ở trạng thái (3)",
          answer: 1200,
          displayAnswer: "1200",
          tolerance: 1,
          unit: "K",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "Nhiệt độ $T_4$ ở trạng thái (4)",
          answer: 600,
          displayAnswer: "600",
          tolerance: 1,
          unit: "K",
          points: 0.3,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $(p, T)$:<br>• $(1)$: $p_1 = 1\\text{ atm},\\ T_1 = 200\\text{ K},\\ V_1 = 2\\text{ lít}$.<br>• $(1) \\to (2)$: nằm ngang $\\Rightarrow$ <strong>đẳng áp</strong> ($p_2 = 1\\text{ atm}$), $T_2 = 400\\text{ K}$.<br>• $(2) \\to (3)$: đường thẳng kéo dài đi qua gốc $O$ $\\Rightarrow$ <strong>đẳng tích</strong> ($V_3 = V_2$), $p_3 = 3\\text{ atm}$.<br>• $(3) \\to (4)$: nằm ngang $\\Rightarrow$ <strong>đẳng áp</strong> ($p_4 = 3\\text{ atm}$).<br>• $(4) \\to (1)$: đường thẳng kéo dài đi qua gốc $O$ $\\Rightarrow$ <strong>đẳng tích</strong> ($V_4 = V_1 = 2\\text{ lít}$).",
        steps: "<strong>1. Tính $V_2, T_3, T_4$:</strong><br>• $(1) \\to (2)$ đẳng áp: $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\Rightarrow V_2 = 2 \\cdot \\dfrac{400}{200} = 4\\text{ lít}$.<br>• $(2) \\to (3)$ đẳng tích: $\\dfrac{p_2}{T_2} = \\dfrac{p_3}{T_3} \\Rightarrow T_3 = 400 \\cdot \\dfrac{3}{1} = 1200\\text{ K}$.<br>• $(4) \\to (1)$ đẳng tích: $\\dfrac{p_1}{T_1} = \\dfrac{p_4}{T_4} \\Rightarrow T_4 = 200 \\cdot \\dfrac{3}{1} = 600\\text{ K}$ (kiểm tra lại qua $(3) \\to (4)$ đẳng áp: $T_4 = T_3 \\cdot \\dfrac{V_4}{V_3} = 1200 \\cdot \\dfrac{2}{4} = 600\\text{ K}$, hoàn toàn khớp).<br><br><strong>2. Vẽ lại chu trình trong hệ toạ độ $(p, V)$:</strong><br>• Chu trình là một <strong>hình chữ nhật</strong> với 4 đỉnh: $(1)(V = 2\\text{ lít};\\ p = 1\\text{ atm})$, $(2)(4\\text{ lít};\\ 1\\text{ atm})$, $(3)(4\\text{ lít};\\ 3\\text{ atm})$, $(4)(2\\text{ lít};\\ 3\\text{ atm})$.<br>• Đoạn $(1) \\to (2)$ nằm ngang sang phải; $(2) \\to (3)$ thẳng đứng lên trên; $(3) \\to (4)$ nằm ngang sang trái; $(4) \\to (1)$ thẳng đứng xuống dưới (chu trình chạy <strong>ngược chiều kim đồng hồ</strong>).",
        analysis: "Nhận diện nhanh các đường đẳng tích qua gốc $O$ trong hệ $(p, T)$ giúp tính trực tiếp $T_3, T_4$ rất gọn và dễ dàng chuyển sang hệ $(p, V)$ thành hình chữ nhật chuẩn."
      }
    }
  ]
};
