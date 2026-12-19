window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-10"] = {
  id: "ly12-de-10",
  grade: 12,
  title: "Đề 10 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 3",
  durationMinutes: 45,
  constantsNote:
    "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Băng phiến (long não) để lâu trong tủ quần áo nhỏ dần rồi biến mất. Đây là hiện tượng",
      options: [
        { key: "A", text: "sự nóng chảy." },
        { key: "B", text: "sự hoá hơi." },
        { key: "C", text: "sự ngưng kết." },
        { key: "D", text: "sự thăng hoa." }
      ],
      answer: "D",
      explanation: {
        summary: "Băng phiến ở thể rắn chuyển trực tiếp sang thể khí mà không qua thể lỏng.",
        steps: "Quá trình chuyển trực tiếp từ thể rắn sang thể khí gọi là sự thăng hoa.",
        analysis: "Chọn D. Quá trình ngược lại (từ khí sang rắn trực tiếp) là sự ngưng kết."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Trong biểu thức $\\Delta U = A + Q$ của định luật I nhiệt động lực học, quy ước $Q > 0$ khi",
      options: [
        { key: "A", text: "vật truyền nhiệt lượng cho vật khác." },
        { key: "B", text: "vật nhận nhiệt lượng từ vật khác." },
        { key: "C", text: "vật nhận công từ vật khác." },
        { key: "D", text: "vật thực hiện công lên vật khác." }
      ],
      answer: "B",
      explanation: {
        summary: "Quy ước dấu định luật I nhiệt động lực học: năng lượng đi VÀO vật mang dấu dương ($+$), năng lượng đi RA khỏi vật mang dấu âm ($-$).",
        steps: "$Q > 0$: vật nhận nhiệt lượng; $Q < 0$: vật truyền nhiệt lượng. ($A > 0$: nhận công; $A < 0$: thực hiện công).",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một khối khí dãn nở đẳng áp ở áp suất $1{,}5\\cdot 10^{5}\\text{ Pa}$, thể tích tăng thêm $2\\text{ lít}$ và nội năng của khí tăng $500\\text{ J}$. Nhiệt lượng mà khối khí đã nhận là",
      options: [
        { key: "A", text: "$200\\text{ J}$." },
        { key: "B", text: "$300\\text{ J}$." },
        { key: "C", text: "$800\\text{ J}$." },
        { key: "D", text: "$500\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Khí dãn nở đẳng áp với $p = 1{,}5\\cdot 10^{5}\\text{ Pa}$, $\\Delta V = 2\\text{ lít} = 2\\cdot 10^{-3}\\text{ m}^3$, $\\Delta U = +500\\text{ J}$.",
        steps: "Khí dãn nở nên thực hiện công $A' = p\\Delta V = 1{,}5\\cdot 10^{5} \\cdot 2\\cdot 10^{-3} = 300\\text{ J} \\Rightarrow A = -300\\text{ J}$.<br>Từ $\\Delta U = A + Q \\Rightarrow Q = \\Delta U - A = 500 - (-300) = 800\\text{ J}$.",
        analysis: "Chọn C. Bản chất vật lí: nhiệt lượng cung cấp cho khí vừa dùng để tăng nội năng ($500\\text{ J}$) vừa dùng để thực hiện công đẩy pit-tông ($300\\text{ J}$), tổng cộng $800\\text{ J}$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Khi hai vật tiếp xúc nhau và có sự truyền nhiệt thì nhiệt năng truyền",
      options: [
        { key: "A", text: "từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn." },
        { key: "B", text: "từ vật có nội năng lớn hơn sang vật có nội năng nhỏ hơn." },
        { key: "C", text: "từ vật có khối lượng lớn hơn sang vật có khối lượng nhỏ hơn." },
        { key: "D", text: "từ vật có nhiệt dung riêng lớn hơn sang vật có nhiệt dung riêng nhỏ hơn." }
      ],
      answer: "A",
      explanation: {
        summary: "Chiều truyền nhiệt tự phát giữa hai vật tiếp xúc chỉ phụ thuộc vào sự chênh lệch nhiệt độ giữa chúng.",
        steps: "Nhiệt năng luôn tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn cho đến khi đạt cân bằng nhiệt.",
        analysis: "Chọn A. Bẫy thường gặp là nhầm với phương án B: một hồ nước lạnh có nội năng lớn hơn nhiều một giọt nước sôi, nhưng khi nhỏ giọt nước sôi vào hồ thì nhiệt vẫn truyền từ giọt nước sang hồ."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Biết nhiệt hoá hơi riêng của nước là $2{,}3\\cdot 10^{6}\\text{ J/kg}$. Nhiệt lượng cần cung cấp để làm $200\\text{ g}$ nước ở $100\\,^\\circ\\text{C}$ hoá hơi hoàn toàn là",
      options: [
        { key: "A", text: "$4{,}6\\cdot 10^{8}\\text{ J}$." },
        { key: "B", text: "$4{,}6\\cdot 10^{5}\\text{ J}$." },
        { key: "C", text: "$1{,}15\\cdot 10^{7}\\text{ J}$." },
        { key: "D", text: "$4{,}6\\cdot 10^{4}\\text{ J}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Nước đã ở đúng nhiệt độ sôi $100\\,^\\circ\\text{C}$, khối lượng $m = 200\\text{ g} = 0{,}2\\text{ kg}$, $L = 2{,}3\\cdot 10^{6}\\text{ J/kg}$.",
        steps: "$Q = Lm = 2{,}3\\cdot 10^{6} \\cdot 0{,}2 = 4{,}6\\cdot 10^{5}\\text{ J}$.",
        analysis: "Chọn B. Chú ý đổi $200\\text{ g} = 0{,}2\\text{ kg}$ để không chọn nhầm đáp án A ($4{,}6\\cdot 10^8\\text{ J}$)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Theo mô hình động học phân tử chất khí, phát biểu nào sau đây <strong>đúng</strong>?",
      options: [
        { key: "A", text: "Các phân tử khí đứng yên tại các vị trí cố định." },
        { key: "B", text: "Các phân tử khí chuyển động có hướng theo một chiều xác định." },
        { key: "C", text: "Lực tương tác giữa các phân tử khí rất mạnh." },
        { key: "D", text: "Chất khí gồm các phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng." }
      ],
      answer: "D",
      explanation: {
        summary: "Mô hình động học phân tử chất khí gồm 3 nội dung cốt lõi về kích thước, chuyển động hỗn loạn và va chạm.",
        steps: "Khoảng cách giữa các phân tử khí rất lớn so với kích thước mỗi phân tử nên lực tương tác rất yếu và chúng chuyển động hỗn loạn không ngừng.",
        analysis: "Chọn D. Các phương án A, B, C đều trái ngược với đặc điểm chất khí."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Khi giảm thể tích của một lượng khí ở nhiệt độ không đổi thì áp suất khí tăng vì",
      options: [
        { key: "A", text: "số va chạm của các phân tử khí lên một đơn vị diện tích thành bình trong một đơn vị thời gian tăng." },
        { key: "B", text: "các phân tử khí chuyển động nhanh hơn." },
        { key: "C", text: "động năng trung bình của các phân tử khí tăng." },
        { key: "D", text: "số phân tử khí trong bình tăng." }
      ],
      answer: "A",
      explanation: {
        summary: "Ở nhiệt độ không đổi, tốc độ trung bình và động năng trung bình của các phân tử khí không đổi; số phân tử trong bình cũng không đổi.",
        steps: "Khi giảm thể tích $V$, mật độ phân tử $\\mu = N/V$ tăng lên, làm tăng tần suất va chạm của các phân tử khí lên một đơn vị diện tích thành bình trong một đơn vị thời gian $\\Rightarrow$ áp suất tăng.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong hệ toạ độ $(p, T)$, đường đẳng nhiệt của một lượng khí xác định là",
      options: [
        { key: "A", text: "đường hypebol." },
        { key: "B", text: "đường thẳng kéo dài đi qua gốc toạ độ." },
        { key: "C", text: "đường thẳng vuông góc với trục $OT$." },
        { key: "D", text: "đường thẳng song song với trục $OT$." }
      ],
      answer: "C",
      explanation: {
        summary: "Quá trình đẳng nhiệt có $T = T_0 = \\text{hằng số}$.",
        steps: "Trên hệ trục $(p, T)$, tập hợp các điểm có hoành độ $T = T_0$ không đổi là đường thẳng vuông góc với trục $OT$ (song song với trục $Op$).",
        analysis: "Chọn C. Đáp án A là đường đẳng nhiệt trong hệ $(p, V)$; đáp án B là đường đẳng tích trong hệ $(p, T)$."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Theo định luật Charles, trong quá trình đẳng áp, thể tích của một lượng khí xác định",
      options: [
        { key: "A", text: "tỉ lệ thuận với nhiệt độ Celsius." },
        { key: "B", text: "tỉ lệ thuận với nhiệt độ tuyệt đối." },
        { key: "C", text: "tỉ lệ nghịch với nhiệt độ tuyệt đối." },
        { key: "D", text: "không phụ thuộc vào nhiệt độ." }
      ],
      answer: "B",
      explanation: {
        summary: "Nội dung định luật Charles: khi áp suất không đổi, $\\dfrac{V}{T} = \\text{hằng số}$.",
        steps: "Thể tích $V$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$ (tính bằng Kelvin).",
        analysis: "Chọn B. Rất nhiều học sinh bị bẫy bởi đáp án A (nhiệt độ Celsius $t$ chỉ có quan hệ bậc nhất $V = V_0(1 + t/273)$, không tỉ lệ thuận)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Đun nóng đẳng áp một lượng khí từ $27\\,^\\circ\\text{C}$ đến $87\\,^\\circ\\text{C}$ thì thể tích của nó tăng thêm $1{,}2\\text{ lít}$. Thể tích ban đầu của lượng khí là",
      options: [
        { key: "A", text: "$7{,}2\\text{ lít}$." },
        { key: "B", text: "$1{,}2\\text{ lít}$." },
        { key: "C", text: "$3{,}6\\text{ lít}$." },
        { key: "D", text: "$6\\text{ lít}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Quá trình đẳng áp: $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 87 + 273 = 360\\text{ K}$, $V_2 = V_1 + 1{,}2$.",
        steps: "Áp dụng định luật Charles:<br>$\\dfrac{V_1 + 1{,}2}{V_1} = \\dfrac{T_2}{T_1} = \\dfrac{360}{300} = 1{,}2 \\Rightarrow 1 + \\dfrac{1{,}2}{V_1} = 1{,}2 \\Rightarrow \\dfrac{1{,}2}{V_1} = 0{,}2 \\Rightarrow V_1 = 6\\text{ lít}$.",
        analysis: "Chọn D. Cách giải nhanh theo độ tăng tỉ đối: $\\dfrac{\\Delta V}{V_1} = \\dfrac{\\Delta T}{T_1} \\Rightarrow V_1 = \\Delta V \\cdot \\dfrac{T_1}{\\Delta T} = 1{,}2 \\cdot \\dfrac{300}{60} = 6\\text{ lít}$."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Hiện tượng nào sau đây có thể coi gần đúng là quá trình đẳng tích?",
      options: [
        { key: "A", text: "Săm xe đạp bơm căng để ngoài trời nắng gắt bị nổ." },
        { key: "B", text: "Bóp bẹp một quả bóng bay." },
        { key: "C", text: "Quả bóng bàn bị bẹp, thả vào nước nóng thì phồng lên." },
        { key: "D", text: "Bong bóng khí nổi từ đáy hồ lên mặt nước to dần." }
      ],
      answer: "A",
      explanation: {
        summary: "Quá trình đẳng tích là quá trình thể tích gần như không đổi trong khi nhiệt độ và áp suất thay đổi.",
        steps: "Săm xe đạp đã bơm căng nằm trong lốp xe có thể tích gần như cố định; khi để ngoài nắng gắt, nhiệt độ khí tăng mạnh làm áp suất tăng vượt giới hạn chịu đựng của săm gây nổ.",
        analysis: "Chọn A. Các hiện tượng B, C, D đều có sự thay đổi thể tích rất rõ rệt."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình có dung tích $5\\text{ lít}$ chứa khí ở nhiệt độ $27\\,^\\circ\\text{C}$ và áp suất $1{,}0\\cdot 10^{5}\\text{ Pa}$. Số phân tử khí trong bình xấp xỉ bằng",
      options: [
        { key: "A", text: "$1{,}21\\cdot 10^{26}$." },
        { key: "B", text: "$6{,}02\\cdot 10^{23}$." },
        { key: "C", text: "$1{,}21\\cdot 10^{23}$." },
        { key: "D", text: "$2{,}01\\cdot 10^{22}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Dữ kiện: $V = 5\\text{ lít} = 5\\cdot 10^{-3}\\text{ m}^3$, $T = 27 + 273 = 300\\text{ K}$, $p = 1{,}0\\cdot 10^{5}\\text{ Pa}$. Dùng hệ thức $pV = NkT$.",
        steps: "$N = \\dfrac{pV}{kT} = \\dfrac{1{,}0\\cdot 10^{5} \\cdot 5\\cdot 10^{-3}}{1{,}38\\cdot 10^{-23} \\cdot 300} = \\dfrac{500}{4{,}14\\cdot 10^{-21}} \\approx 1{,}208\\cdot 10^{23} \\approx 1{,}21\\cdot 10^{23}$ phân tử.",
        analysis: "Chọn C. Bẫy số mũ là quên đổi $5\\text{ lít}$ sang $5\\cdot 10^{-3}\\text{ m}^3$ (ra đáp án nhiễu A: $1{,}21\\cdot 10^{26}$)."
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một xilanh đặt nằm ngang chứa $300\\text{ cm}^3$ không khí, được đóng kín bởi pit-tông có tiết diện $20\\text{ cm}^2$. Ban đầu áp suất khí trong xilanh bằng áp suất khí quyển $10^{5}\\text{ Pa}$. Đẩy pit-tông từ từ vào trong một đoạn $5\\text{ cm}$. Coi nhiệt độ khí không đổi, bỏ qua ma sát.",
      statements: [
        {
          key: "a",
          text: "Quá trình biến đổi trạng thái của khí là quá trình đẳng nhiệt, tuân theo định luật Boyle.",
          answer: true,
          explanation: "Đúng. Pit-tông được đẩy từ từ, nhiệt độ khí không đổi và lượng khí trong xilanh kín không đổi nên tuân theo định luật Boyle."
        },
        {
          key: "b",
          text: "Thể tích khí trong xilanh sau khi đẩy pit-tông là $200\\text{ cm}^3$.",
          answer: true,
          explanation: "Đúng. Phần thể tích bị giảm là $\\Delta V = S\\cdot\\Delta l = 20 \\cdot 5 = 100\\text{ cm}^3 \\Rightarrow V_2 = 300 - 100 = 200\\text{ cm}^3$."
        },
        {
          key: "c",
          text: "Áp suất khí trong xilanh sau khi đẩy pit-tông là $2\\cdot 10^{5}\\text{ Pa}$.",
          answer: false,
          explanation: "Sai. Theo định luật Boyle: $p_2 = p_1 \\cdot \\dfrac{V_1}{V_2} = 10^{5} \\cdot \\dfrac{300}{200} = 1{,}5\\cdot 10^{5}\\text{ Pa}$."
        },
        {
          key: "d",
          text: "Lực cần tác dụng lên pit-tông để giữ nó cân bằng ở vị trí mới có độ lớn $100\\text{ N}$.",
          answer: true,
          explanation: "Đúng. Xét cân bằng pit-tông: $F + p_0 S = p_2 S \\Rightarrow F = (p_2 - p_0)S = (1{,}5\\cdot 10^5 - 10^5) \\cdot 20\\cdot 10^{-4} = 100\\text{ N}$."
        }
      ],
      explanation: {
        summary: "Bài toán pit-tông nén khí đẳng nhiệt kết hợp điều kiện cân bằng lực có tính đến áp suất khí quyển $p_0 = 10^5\\text{ Pa}$.",
        steps: "• $V_2 = V_1 - S\\Delta l = 300 - 20\\cdot 5 = 200\\text{ cm}^3$.<br>• $p_2 = 10^5 \\cdot \\dfrac{300}{200} = 1{,}5\\cdot 10^5\\text{ Pa}$.<br>• $F = (p_2 - p_0)S = 0{,}5\\cdot 10^5 \\cdot 20\\cdot 10^{-4} = 100\\text{ N}$.",
        analysis: "Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng. Lưu ý bẫy hay gặp ở ý d): nhiều bạn tính $F = p_2 S = 300\\text{ N}$ mà quên mất khí quyển bên ngoài đã đẩy phụ một lực $p_0 S = 200\\text{ N}$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình kín chứa khí helium ($M = 4\\text{ g/mol}$), coi là khí lí tưởng. Tốc độ căn quân phương của các phân tử helium trong bình là $1367\\text{ m/s}$.",
      statements: [
        {
          key: "a",
          text: "Động năng tịnh tiến trung bình của phân tử khí tỉ lệ nghịch với nhiệt độ tuyệt đối của khí.",
          answer: false,
          explanation: "Sai. Động năng tịnh tiến trung bình $E_\\text{đ} = \\dfrac{3}{2}kT$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$."
        },
        {
          key: "b",
          text: "Khối lượng của một phân tử helium xấp xỉ $6{,}64\\cdot 10^{-27}\\text{ kg}$.",
          answer: true,
          explanation: "Đúng. $m_0 = \\dfrac{M}{N_A} = \\dfrac{4\\cdot 10^{-3}}{6{,}02\\cdot 10^{23}} \\approx 6{,}645\\cdot 10^{-27}\\text{ kg} \\approx 6{,}64\\cdot 10^{-27}\\text{ kg}$."
        },
        {
          key: "c",
          text: "Động năng tịnh tiến trung bình của một phân tử helium xấp xỉ $1{,}24\\cdot 10^{-20}\\text{ J}$.",
          answer: false,
          explanation: "Sai. $E_\\text{đ} = \\dfrac{1}{2} m_0 v_\\text{rms}^2 = \\dfrac{1}{2} \\cdot 6{,}645\\cdot 10^{-27} \\cdot 1367^2 \\approx 6{,}21\\cdot 10^{-21}\\text{ J}$ (con số $1{,}24\\cdot 10^{-20}\\text{ J}$ là do quên hệ số $1/2$)."
        },
        {
          key: "d",
          text: "Nhiệt độ của khí helium trong bình xấp xỉ $27\\,^\\circ\\text{C}$.",
          answer: true,
          explanation: "Đúng. $T = \\dfrac{M v_\\text{rms}^2}{3R} = \\dfrac{4\\cdot 10^{-3} \\cdot 1367^2}{3 \\cdot 8{,}31} \\approx 299{,}8\\text{ K} \\approx 300\\text{ K} \\Rightarrow t = 300 - 273 = 27\\,^\\circ\\text{C}$."
        }
      ],
      explanation: {
        summary: "Từ $v_\\text{rms} = 1367\\text{ m/s}$ và $M = 4\\cdot 10^{-3}\\text{ kg/mol}$, suy ra khối lượng phân tử $m_0$, động năng tịnh tiến trung bình $E_\\text{đ}$ và nhiệt độ $T$.",
        steps: "• $m_0 = \\dfrac{M}{N_A} = \\dfrac{0{,}004}{6{,}02\\cdot 10^{23}} \\approx 6{,}64\\cdot 10^{-27}\\text{ kg}$.<br>• $E_\\text{đ} = \\dfrac{1}{2} m_0 v_\\text{rms}^2 \\approx 6{,}21\\cdot 10^{-21}\\text{ J}$.<br>• $T = \\dfrac{2E_\\text{đ}}{3k} = \\dfrac{2 \\cdot 6{,}21\\cdot 10^{-21}}{3 \\cdot 1{,}38\\cdot 10^{-23}} = 300\\text{ K} \\Rightarrow t = 27\\,^\\circ\\text{C}$.",
        analysis: "Đáp án: a) Sai, b) Đúng, c) Sai, d) Đúng. Ý c) là bẫy quên hệ số $1/2$ trong công thức động năng."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Cho công thức chuyển đổi $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$. Nhiệt độ trong phòng học là $25\\,^\\circ\\text{C}$. Nhiệt độ này theo thang Fahrenheit bằng bao nhiêu $^\\circ\\text{F}$?",
      answer: 77,
      displayAnswer: "77",
      tolerance: 0.2,
      unit: "°F",
      explanation: {
        summary: "Thay trực tiếp $t(^\\circ\\text{C}) = 25$ vào công thức chuyển đổi.",
        steps: "$t(^\\circ\\text{F}) = 1{,}8 \\cdot 25 + 32 = 45 + 32 = 77\\,^\\circ\\text{F}$.",
        analysis: "Đáp số: $77\\,^\\circ\\text{F}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Cần cung cấp nhiệt lượng bao nhiêu kJ để biến $100\\text{ g}$ nước đá ở $-5\\,^\\circ\\text{C}$ thành hơi nước hoàn toàn ở $100\\,^\\circ\\text{C}$? Biết nhiệt dung riêng của nước đá là $2100\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$; nhiệt nóng chảy riêng của nước đá là $3{,}34\\cdot 10^{5}\\text{ J/kg}$; nhiệt hoá hơi riêng của nước là $2{,}26\\cdot 10^{6}\\text{ J/kg}$. (Làm tròn đến phần nguyên)",
      answer: 302,
      displayAnswer: "302",
      tolerance: 0.6,
      unit: "kJ",
      explanation: {
        summary: "Quá trình gồm đủ 4 giai đoạn với $m = 100\\text{ g} = 0{,}1\\text{ kg}$:<br>(1) Đá $-5\\,^\\circ\\text{C} \\to 0\\,^\\circ\\text{C}$; (2) Đá tan hoàn toàn ở $0\\,^\\circ\\text{C}$; (3) Nước $0\\,^\\circ\\text{C} \\to 100\\,^\\circ\\text{C}$; (4) Nước hóa hơi hoàn toàn ở $100\\,^\\circ\\text{C}$.",
        steps: "• $Q_1 = 0{,}1 \\cdot 2100 \\cdot 5 = 1050\\text{ J}$.<br>• $Q_2 = 0{,}1 \\cdot 3{,}34\\cdot 10^5 = 33400\\text{ J}$.<br>• $Q_3 = 0{,}1 \\cdot 4200 \\cdot 100 = 42000\\text{ J}$.<br>• $Q_4 = 0{,}1 \\cdot 2{,}26\\cdot 10^6 = 226000\\text{ J}$.<br>• Tổng nhiệt lượng: $Q = 1050 + 33400 + 42000 + 226000 = 302450\\text{ J} = 302{,}45\\text{ kJ} \\approx 302\\text{ kJ}$.",
        analysis: "Đáp số: $302\\text{ kJ}$. Nhận xét: giai đoạn hóa hơi $Q_4$ chiếm tỉ trọng lớn nhất (gần $75\\%$ tổng nhiệt lượng)."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Nén đẳng nhiệt một lượng khí từ thể tích $12\\text{ lít}$ xuống còn $8\\text{ lít}$ thì áp suất của khí tăng thêm $0{,}6\\text{ atm}$. Áp suất ban đầu của khí là bao nhiêu atm?",
      answer: 1.2,
      displayAnswer: "1,2",
      tolerance: 0.02,
      unit: "atm",
      explanation: {
        summary: "Quá trình đẳng nhiệt với $V_1 = 12\\text{ lít}$, $V_2 = 8\\text{ lít}$, $p_2 = p_1 + 0{,}6$.",
        steps: "Áp dụng định luật Boyle:<br>$p_1 V_1 = p_2 V_2 \\Rightarrow 12 p_1 = 8(p_1 + 0{,}6)$<br>$12 p_1 = 8 p_1 + 4{,}8 \\Rightarrow 4 p_1 = 4{,}8 \\Rightarrow p_1 = 1{,}2\\text{ atm}$.",
        analysis: "Đáp số: $1{,}2\\text{ atm}$. Kiểm tra lại: $p_2 = 1{,}8\\text{ atm} \\Rightarrow 1{,}2 \\cdot 12 = 1{,}8 \\cdot 8 = 14{,}4$ (đúng)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một quả bóng thám không chứa khí helium có thể tích $5\\text{ m}^3$ khi ở mặt đất (áp suất $1\\text{ atm}$, nhiệt độ $27\\,^\\circ\\text{C}$). Khi bóng bay lên đến độ cao mà áp suất khí quyển là $0{,}5\\text{ atm}$ và nhiệt độ là $-33\\,^\\circ\\text{C}$ thì thể tích của bóng là bao nhiêu $\\text{m}^3$? Coi áp suất và nhiệt độ khí trong bóng bằng áp suất và nhiệt độ bên ngoài.",
      answer: 8,
      displayAnswer: "8",
      tolerance: 0.05,
      unit: "m³",
      explanation: {
        summary: "Trạng thái 1 (mặt đất): $V_1 = 5\\text{ m}^3$, $p_1 = 1\\text{ atm}$, $T_1 = 27 + 273 = 300\\text{ K}$.<br>Trạng thái 2 (trên cao): $p_2 = 0{,}5\\text{ atm}$, $T_2 = -33 + 273 = 240\\text{ K}$.",
        steps: "Áp dụng phương trình trạng thái khí lí tưởng:<br>$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2} \\Rightarrow V_2 = V_1 \\cdot \\dfrac{p_1 T_2}{p_2 T_1} = 5 \\cdot \\dfrac{1 \\cdot 240}{0{,}5 \\cdot 300} = 8\\text{ m}^3$.",
        analysis: "Đáp số: $8\\text{ m}^3$. Khi lên cao, dù nhiệt độ giảm làm khí có xu hướng co lại, nhưng áp suất giảm một nửa mạnh hơn nên tổng thể quả bóng vẫn phồng to lên."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một miếng sắt khối lượng $0{,}5\\text{ kg}$ ở $20\\,^\\circ\\text{C}$ nhận được nhiệt lượng $46\\text{ kJ}$. Biết nhiệt dung riêng của sắt là $460\\text{ J/(kg}\\cdot\\text{K)}$. Tính nhiệt độ của miếng sắt sau khi nhận nhiệt (bỏ qua sự toả nhiệt ra môi trường).",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt độ của miếng sắt sau khi nhận nhiệt $t_2$",
          answer: 220,
          displayAnswer: "220",
          tolerance: 0.5,
          unit: "°C",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Cho $m = 0{,}5\\text{ kg}$, $t_1 = 20\\,^\\circ\\text{C}$, $Q = 46\\text{ kJ} = 46000\\text{ J}$, $c = 460\\text{ J/(kg}\\cdot\\text{K)}$.",
        steps: "Áp dụng công thức $Q = m c (t_2 - t_1)$:<br>$t_2 - t_1 = \\dfrac{Q}{mc} = \\dfrac{46000}{0{,}5 \\cdot 460} = 200\\,^\\circ\\text{C}$.<br>$\\Rightarrow t_2 = 20 + 200 = 220\\,^\\circ\\text{C}$.",
        analysis: "Đáp số: $220\\,^\\circ\\text{C}$. Bẫy thường gặp là dừng lại ở $\\Delta t = 200\\,^\\circ\\text{C}$ mà quên cộng nhiệt độ ban đầu $20\\,^\\circ\\text{C}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một bình có dung tích $10\\text{ lít}$ chứa $16\\text{ g}$ khí oxygen ($M = 32\\text{ g/mol}$) ở nhiệt độ $27\\,^\\circ\\text{C}$. Tính áp suất của khí trong bình.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Áp suất của khí trong bình $p$ (đơn vị Pa)",
          answer: 124650,
          displayAnswer: "124650",
          tolerance: 500,
          unit: "Pa",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Cho $V = 10\\text{ lít} = 0{,}01\\text{ m}^3$, $m = 16\\text{ g}$, $M = 32\\text{ g/mol}$, $T = 27 + 273 = 300\\text{ K}$.",
        steps: "• Số mol khí oxygen: $n = \\dfrac{m}{M} = \\dfrac{16}{32} = 0{,}5\\text{ mol}$.<br>• Từ phương trình Clapeyron $pV = nRT$:<br>$p = \\dfrac{nRT}{V} = \\dfrac{0{,}5 \\cdot 8{,}31 \\cdot 300}{0{,}01} = 124650\\text{ Pa} \\approx 1{,}25\\cdot 10^{5}\\text{ Pa}$.",
        analysis: "Đáp số: $124650\\text{ Pa}$ (tương đương $124{,}65\\text{ kPa}$ hay $1{,}25\\cdot 10^5\\text{ Pa}$)."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình $(1) \\to (2) \\to (3) \\to (1)$ được biểu diễn trong hệ toạ độ $(p, T)$ như hình vẽ. Biết ở trạng thái (1) khí có thể tích $V_1 = 4\\text{ lít}$. Tính nhiệt độ $T_2$ và thể tích $V_3$; nêu tên các quá trình trong chu trình.",
      image: "assets/images/ly12-bo8/image5.png",
      subQuestions: [
        {
          id: "p4-3a",
          label: "Nhiệt độ $T_2$ ở trạng thái (2)",
          answer: 900,
          displayAnswer: "900",
          tolerance: 1,
          unit: "K",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "Thể tích $V_3$ ở trạng thái (3) (nhập phân số hoặc làm tròn đến 2 chữ số thập phân)",
          answer: 1.33,
          displayAnswer: "4/3 ≈ 1,33",
          tolerance: 0.02,
          unit: "lít",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $(p, T)$:<br>• $(1)$: $p_1 = 1\\text{ atm},\\ T_1 = 300\\text{ K},\\ V_1 = 4\\text{ lít}$.<br>• $(2)$: $p_2 = 3\\text{ atm}$, nằm trên đường thẳng kéo dài đi qua gốc $O$ từ $(1)$.<br>• $(3)$: $p_3 = 3\\text{ atm},\\ T_3 = 300\\text{ K}$.",
        steps: "<strong>1. Tên các quá trình trong chu trình:</strong><br>• $(1) \\to (2)$: <strong>Quá trình đẳng tích</strong> (đường thẳng kéo dài đi qua gốc toạ độ $O$ trong hệ $(p, T)$, nung nóng đẳng tích làm $p, T$ cùng tăng).<br>• $(2) \\to (3)$: <strong>Quá trình đẳng áp</strong> (đường thẳng nằm ngang $p = 3\\text{ atm}$ không đổi, làm lạnh đẳng áp).<br>• $(3) \\to (1)$: <strong>Quá trình đẳng nhiệt</strong> (đường thẳng đứng $T = 300\\text{ K}$ không đổi, dãn nở đẳng nhiệt).<br><br><strong>2. Tính $T_2$ và $V_3$:</strong><br>• $(1) \\to (2)$ đẳng tích ($V_2 = V_1 = 4\\text{ lít}$): $\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2} \\Rightarrow T_2 = 300 \\cdot \\dfrac{3}{1} = 900\\text{ K}$.<br>• $(2) \\to (3)$ đẳng áp: $\\dfrac{V_2}{T_2} = \\dfrac{V_3}{T_3} \\Rightarrow V_3 = 4 \\cdot \\dfrac{300}{900} = \\dfrac{4}{3} \\approx 1{,}33\\text{ lít}$.",
        analysis: "Kiểm tra lại bằng quá trình $(3) \\to (1)$ đẳng nhiệt: $p_3 V_3 = 3 \\cdot \\dfrac{4}{3} = 4 = p_1 V_1 = 1 \\cdot 4$ (khớp hoàn toàn)."
      }
    }
  ]
};
