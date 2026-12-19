window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-12"] = {
  id: "ly12-de-12",
  grade: 12,
  title: "Đề 12 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 7",
  durationMinutes: 45,
  constantsNote: "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Đặc điểm nào sau đây là của chất ở thể khí?",
      options: [
        { key: "A", text: "Các phân tử sắp xếp có trật tự chặt chẽ." },
        { key: "B", text: "Có thể tích riêng xác định." },
        { key: "C", text: "Lực tương tác giữa các phân tử rất yếu, các phân tử chuyển động hỗn loạn tự do." },
        { key: "D", text: "Các phân tử dao động quanh vị trí cân bằng cố định." }
      ],
      answer: "C",
      explanation: {
        summary: "Xác định đặc trưng cấu trúc phân tử của chất ở thể khí theo mô hình động học phân tử.",
        steps: "Ở thể khí, khoảng cách giữa các phân tử rất lớn so với kích thước của chúng nên lực tương tác phân tử rất yếu; các phân tử chuyển động hỗn loạn hoàn toàn tự do về mọi phía, không có hình dạng và thể tích riêng.",
        analysis: "Chọn C. Các phương án A, D là đặc điểm của thể rắn kết tinh; B là đặc điểm của thể rắn và thể lỏng."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Nhiệt lượng là",
      options: [
        { key: "A", text: "phần nội năng mà vật nhận thêm được hay mất bớt đi trong quá trình truyền nhiệt." },
        { key: "B", text: "phần cơ năng mà vật nhận được khi thực hiện công." },
        { key: "C", text: "tổng động năng của các phân tử cấu tạo nên vật." },
        { key: "D", text: "năng lượng mà vật có được do chuyển động." }
      ],
      answer: "A",
      explanation: {
        summary: "Nhắc lại định nghĩa chuẩn của nhiệt lượng trong nhiệt động lực học.",
        steps: "Nhiệt lượng $Q$ là số đo độ biến thiên nội năng của vật chỉ xảy ra do quá trình truyền nhiệt (không có thực hiện công): $Q = \\Delta U$ khi $A = 0$.",
        analysis: "Chọn A. Cần tránh nhầm lẫn nhiệt lượng với nội năng (tổng động năng và thế năng tương tác phân tử) hoặc động năng (D)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một viên đạn chì khối lượng $10\\text{ g}$ đang bay với tốc độ $200\\text{ m/s}$ thì cắm vào một tấm gỗ và nằm yên trong đó. Coi $50\\%$ động năng của viên đạn chuyển thành nội năng làm viên đạn nóng lên. Biết nhiệt dung riêng của chì là $130\\text{ J/(kg}\\cdot\\text{K)}$. Nhiệt độ của viên đạn tăng thêm xấp xỉ",
      options: [
        { key: "A", text: "$153{,}8^\\circ\\text{C}$." },
        { key: "B", text: "$38{,}5^\\circ\\text{C}$." },
        { key: "C", text: "$7{,}69^\\circ\\text{C}$." },
        { key: "D", text: "$76{,}9^\\circ\\text{C}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Đổi đơn vị $m = 10\\text{ g} = 0{,}01\\text{ kg}$, $v = 200\\text{ m/s}$, $c = 130\\text{ J/(kg}\\cdot\\text{K)}$. $50\\%$ động năng chuyển thành nhiệt làm nóng viên đạn.",
        steps: "Động năng ban đầu: $W_d = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 0{,}01\\cdot 200^2 = 200\\text{ J}$.<br>Phần năng lượng làm nóng viên đạn: $Q = 0{,}5 W_d = 100\\text{ J}$.<br>Ta có $Q = mc\\Delta t \\Rightarrow \\Delta t = \\frac{Q}{mc} = \\frac{100}{0{,}01\\cdot 130} = \\frac{100}{1{,}3} \\approx 76{,}9^\\circ\\text{C}$.",
        analysis: "Chọn D. Bẫy thường gặp: quên nhân hệ số $50\\%$ (ra $153{,}8^\\circ\\text{C}$, phương án A) hoặc quên đổi $10\\text{ g}$ sang $\\text{kg}$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong thang nhiệt độ Celsius, nhiệt độ $0^\\circ\\text{C}$ và $100^\\circ\\text{C}$ lần lượt tương ứng với",
      options: [
        { key: "A", text: "nhiệt độ sôi của nước và nhiệt độ nóng chảy của nước đá (ở áp suất tiêu chuẩn)." },
        { key: "B", text: "nhiệt độ nóng chảy của nước đá và nhiệt độ sôi của nước (ở áp suất tiêu chuẩn)." },
        { key: "C", text: "nhiệt độ không tuyệt đối và nhiệt độ sôi của nước." },
        { key: "D", text: "nhiệt độ phòng và nhiệt độ sôi của nước." }
      ],
      answer: "B",
      explanation: {
        summary: "Hai mốc chuẩn xây dựng thang nhiệt độ Celsius ở áp suất tiêu chuẩn ($1\\text{ atm}$).",
        steps: "Thang Celsius chọn mốc $0^\\circ\\text{C}$ là nhiệt độ nước đá tinh khiết đang tan và mốc $100^\\circ\\text{C}$ là nhiệt độ nước tinh khiết đang sôi ở áp suất tiêu chuẩn.",
        analysis: "Chọn B. Chú ý thứ tự 'lần lượt' trong câu hỏi để không chọn nhầm phương án A bị đảo ngược."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Để làm nóng chảy hoàn toàn $500\\text{ g}$ một chất rắn ở nhiệt độ nóng chảy cần cung cấp nhiệt lượng $1{,}25\\cdot 10^5\\text{ J}$. Nhiệt nóng chảy riêng của chất đó là",
      options: [
        { key: "A", text: "$6{,}25\\cdot 10^4\\text{ J/kg}$." },
        { key: "B", text: "$2{,}5\\cdot 10^2\\text{ J/kg}$." },
        { key: "C", text: "$2{,}5\\cdot 10^5\\text{ J/kg}$." },
        { key: "D", text: "$1{,}25\\cdot 10^5\\text{ J/kg}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Cho $m = 500\\text{ g} = 0{,}5\\text{ kg}$, $Q = 1{,}25\\cdot 10^5\\text{ J}$. Tính nhiệt nóng chảy riêng $\\lambda$.",
        steps: "Áp dụng công thức $Q = \\lambda m \\Rightarrow \\lambda = \\frac{Q}{m} = \\frac{1{,}25\\cdot 10^5}{0{,}5} = 2{,}5\\cdot 10^5\\text{ J/kg}$.",
        analysis: "Chọn C. Lỗi sai hay gặp: không đổi $500\\text{ g} = 0{,}5\\text{ kg}$ sẽ ra nhầm $2{,}5\\cdot 10^2\\text{ J/kg}$ (phương án B)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Trong thí nghiệm Brown, các hạt phấn hoa chuyển động hỗn loạn không ngừng là do",
      options: [
        { key: "A", text: "các phân tử nước chuyển động hỗn loạn, va chạm không cân bằng vào hạt phấn hoa." },
        { key: "B", text: "giữa các hạt phấn hoa có lực hút mạnh." },
        { key: "C", text: "hạt phấn hoa tự chuyển động vì là vật sống." },
        { key: "D", text: "có các dòng nước chảy theo một hướng xác định." }
      ],
      answer: "A",
      explanation: {
        summary: "Giải thích bản chất vật lý của chuyển động Brown.",
        steps: "Các phân tử nước chuyển động nhiệt hỗn loạn không ngừng và va chạm vào hạt phấn hoa từ mọi phía. Tại mỗi thời điểm, tổng lực va chạm từ các phía không cân bằng nên đẩy hạt phấn hoa đổi hướng liên tục.",
        analysis: "Chọn A. Chuyển động Brown là bằng chứng thực nghiệm trực tiếp chứng tỏ các phân tử chuyển động hỗn loạn không ngừng."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Theo mô hình động học phân tử, nhiệt độ tuyệt đối của chất khí tỉ lệ thuận với",
      options: [
        { key: "A", text: "khối lượng của mỗi phân tử khí." },
        { key: "B", text: "động năng tịnh tiến trung bình của phân tử khí." },
        { key: "C", text: "số phân tử khí trong bình." },
        { key: "D", text: "thể tích của bình chứa." }
      ],
      answer: "B",
      explanation: {
        summary: "Mối liên hệ giữa nhiệt độ tuyệt đối $T$ và động năng tịnh tiến trung bình $E_d$ của phân tử khí lí tưởng.",
        steps: "Ta có công thức $E_d = \\frac{3}{2}kT$, trong đó $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$ là hằng số Boltzmann. Do đó $T$ tỉ lệ thuận với $E_d$.",
        analysis: "Chọn B. Động năng tịnh tiến trung bình chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$, không phụ thuộc vào bản chất hay khối lượng phân tử khí."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong quá trình đẳng nhiệt của một lượng khí xác định, nếu áp suất của khí tăng $3$ lần thì thể tích của khí",
      options: [
        { key: "A", text: "tăng $3$ lần." },
        { key: "B", text: "tăng $9$ lần." },
        { key: "C", text: "giảm $9$ lần." },
        { key: "D", text: "giảm $3$ lần." }
      ],
      answer: "D",
      explanation: {
        summary: "Áp dụng định luật Boyle cho quá trình đẳng nhiệt.",
        steps: "Khi nhiệt độ không đổi: $pV = \\text{hằng số}$, nên $p$ tỉ lệ nghịch với $V$. Khi $p$ tăng $3$ lần thì $V$ giảm $3$ lần.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Trong hệ toạ độ $(V, T)$, đường đẳng tích của một lượng khí xác định là",
      options: [
        { key: "A", text: "đường thẳng song song với trục $OT$." },
        { key: "B", text: "đường thẳng mà đường kéo dài đi qua gốc toạ độ." },
        { key: "C", text: "đường hypebol." },
        { key: "D", text: "đường thẳng song song với trục $OV$." }
      ],
      answer: "A",
      explanation: {
        summary: "Nhận dạng đồ thị quá trình đẳng tích ($V = \\text{hằng số}$) trong hệ trục $(V, T)$.",
        steps: "Vì thể tích $V$ không đổi khi nhiệt độ $T$ thay đổi, tập hợp các điểm $(T, V)$ nằm trên một đường thẳng vuông góc với trục $OV$, tức song song với trục $OT$.",
        analysis: "Chọn A. Bẫy quen thuộc: nhầm với đường đẳng áp trong $(V, T)$ (là đường thẳng kéo dài qua gốc toạ độ, phương án B)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một bình kín chứa khí ở áp suất $2\\cdot 10^5\\text{ Pa}$ và nhiệt độ $27^\\circ\\text{C}$. Làm lạnh đẳng tích khí trong bình đến $-33^\\circ\\text{C}$ thì áp suất khí là",
      options: [
        { key: "A", text: "$2{,}5\\cdot 10^5\\text{ Pa}$." },
        { key: "B", text: "$0{,}4\\cdot 10^5\\text{ Pa}$." },
        { key: "C", text: "$1{,}6\\cdot 10^5\\text{ Pa}$." },
        { key: "D", text: "$2{,}4\\cdot 10^5\\text{ Pa}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Quá trình đẳng tích: $p_1 = 2\\cdot 10^5\\text{ Pa}$, $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = -33 + 273 = 240\\text{ K}$.",
        steps: "Áp dụng định luật đẳng tích $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$:<br>$p_2 = p_1\\cdot\\frac{T_2}{T_1} = 2\\cdot 10^5\\cdot\\frac{240}{300} = 1{,}6\\cdot 10^5\\text{ Pa}$.",
        analysis: "Chọn C. Luôn nhớ đổi nhiệt độ sang thang Kelvin trước khi lập tỉ số."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Phương trình Clapeyron đối với $n$ mol khí lí tưởng là",
      options: [
        { key: "A", text: "$pV = \\frac{RT}{n}$." },
        { key: "B", text: "$pV = nRT$." },
        { key: "C", text: "$p = nRTV$." },
        { key: "D", text: "$pT = nRV$." }
      ],
      answer: "B",
      explanation: {
        summary: "Nhận diện dạng đúng của phương trình Clapeyron.",
        steps: "Phương trình Clapeyron liên hệ các thông số trạng thái của $n$ mol khí lí tưởng: $pV = nRT$.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Bình A dung tích $2\\text{ lít}$ chứa khí ở áp suất $3\\text{ atm}$; bình B dung tích $4\\text{ lít}$ chứa cùng loại khí ở áp suất $1{,}5\\text{ atm}$; nhiệt độ hai bình như nhau. Nối hai bình bằng một ống nhỏ (thể tích không đáng kể), nhiệt độ không đổi. Áp suất khí sau khi cân bằng là",
      options: [
        { key: "A", text: "$2{,}25\\text{ atm}$." },
        { key: "B", text: "$4{,}5\\text{ atm}$." },
        { key: "C", text: "$1{,}5\\text{ atm}$." },
        { key: "D", text: "$2\\text{ atm}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Nối thông hai bình ở cùng nhiệt độ $T = \\text{const}$: $V_A = 2\\text{ lít}, p_A = 3\\text{ atm}$; $V_B = 4\\text{ lít}, p_B = 1{,}5\\text{ atm}$.",
        steps: "Bảo toàn số mol khí: $n = n_A + n_B \\Rightarrow \\frac{p(V_A + V_B)}{RT} = \\frac{p_A V_A}{RT} + \\frac{p_B V_B}{RT}$.<br>Rút gọn $RT$: $p = \\frac{p_A V_A + p_B V_B}{V_A + V_B} = \\frac{3\\cdot 2 + 1{,}5\\cdot 4}{2 + 4} = \\frac{12}{6} = 2\\text{ atm}$.",
        analysis: "Chọn D. Bẫy phổ biến: lấy trung bình cộng $(3 + 1{,}5)/2 = 2{,}25\\text{ atm}$ (phương án A) — sai vì hai bình có thể tích khác nhau."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một nhóm học sinh đo thể tích của một lượng khí xác định ở các nhiệt độ khác nhau trong khi giữ áp suất khí không đổi. Kết quả được ghi trong bảng sau:",
      tableHtml: '<table class="data-table"><thead><tr><th>$t\\,(^\\circ\\text{C})$</th><th>$27$</th><th>$47$</th><th>$67$</th><th>$87$</th></tr></thead><tbody><tr><td><strong>$V\\,(\\text{cm}^3)$</strong></td><td>$30{,}0$</td><td>$32{,}0$</td><td>$34{,}0$</td><td>$36{,}0$</td></tr></tbody></table>',
      statements: [
        {
          key: "a",
          text: "Thí nghiệm trên khảo sát quá trình đẳng áp của lượng khí.",
          answer: true,
          explanation: "Đúng vì áp suất khí được giữ không đổi khi thay đổi nhiệt độ và đo thể tích."
        },
        {
          key: "b",
          text: "Thể tích của lượng khí tỉ lệ thuận với nhiệt độ Celsius.",
          answer: false,
          explanation: "Sai. Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối $T(\\text{K})$, không tỉ lệ thuận với $t(^\\circ\\text{C})$ (vì $30/27 \\ne 36/87$)."
        },
        {
          key: "c",
          text: "Tỉ số giữa thể tích $V$ và nhiệt độ tuyệt đối $T$ của lượng khí xấp xỉ $0{,}1\\text{ cm}^3/\\text{K}$.",
          answer: true,
          explanation: "Đúng. Với $T = t + 273$ ta có $T = 300; 320; 340; 360\\text{ K}$ nên $\\frac{V}{T} = \\frac{30}{300} = \\frac{36}{360} = 0{,}1\\text{ cm}^3/\\text{K}$."
        },
        {
          key: "d",
          text: "Nếu tiếp tục đun nóng khí (áp suất không đổi) đến $177^\\circ\\text{C}$ thì thể tích khí tăng thêm $9\\text{ cm}^3$ so với khi ở $87^\\circ\\text{C}$.",
          answer: true,
          explanation: "Đúng. Tại $177^\\circ\\text{C}$ có $T = 450\\text{ K} \\Rightarrow V = 0{,}1\\cdot 450 = 45\\text{ cm}^3$; tăng thêm $45 - 36 = 9\\text{ cm}^3$."
        }
      ],
      explanation: {
        summary: "Phân tích số liệu thực nghiệm kiểm chứng định luật Charles ($p = \\text{const}$).",
        steps: "Chuyển các nhiệt độ sang thang Kelvin: $T_1 = 300\\text{ K}$, $T_2 = 320\\text{ K}$, $T_3 = 340\\text{ K}$, $T_4 = 360\\text{ K}$.<br>Kiểm tra tỉ số: $\\frac{V}{T} = \\frac{30{,}0}{300} = \\frac{32{,}0}{320} = \\frac{34{,}0}{340} = \\frac{36{,}0}{360} = 0{,}1\\text{ cm}^3/\\text{K}$.<br>Ở $t_5 = 177^\\circ\\text{C} \\Rightarrow T_5 = 450\\text{ K} \\Rightarrow V_5 = 0{,}1\\cdot 450 = 45\\text{ cm}^3 \\Rightarrow \\Delta V = 45 - 36 = 9\\text{ cm}^3$.",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Đúng, d) Đúng. Lưu ý bẫy kinh điển ở ý b): định luật Charles là $V \\propto T(\\text{K})$, không phải $V \\propto t(^\\circ\\text{C})$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình kín có dung tích $2\\text{ lít}$ chứa $6{,}4\\text{ g}$ khí oxygen ($M = 32\\text{ g/mol}$) ở nhiệt độ $27^\\circ\\text{C}$, coi là khí lí tưởng.",
      statements: [
        {
          key: "a",
          text: "Lượng khí trong bình là $0{,}2\\text{ mol}$.",
          answer: true,
          explanation: "Đúng. $n = \\frac{m}{M} = \\frac{6{,}4}{32} = 0{,}2\\text{ mol}$."
        },
        {
          key: "b",
          text: "Số phân tử khí oxygen trong bình xấp xỉ $1{,}2\\cdot 10^{23}$ phân tử.",
          answer: true,
          explanation: "Đúng. $N = n N_A = 0{,}2\\cdot 6{,}02\\cdot 10^{23} = 1{,}204\\cdot 10^{23} \\approx 1{,}2\\cdot 10^{23}$ phân tử."
        },
        {
          key: "c",
          text: "Áp suất khí trong bình xấp xỉ $1{,}25\\cdot 10^5\\text{ Pa}$.",
          answer: false,
          explanation: "Sai. $p = \\frac{nRT}{V} = \\frac{0{,}2\\cdot 8{,}31\\cdot 300}{2\\cdot 10^{-3}} \\approx 2{,}49\\cdot 10^5\\text{ Pa}$."
        },
        {
          key: "d",
          text: "Tổng động năng tịnh tiến của các phân tử khí trong bình xấp xỉ $748\\text{ J}$.",
          answer: true,
          explanation: "Đúng. $W_{\\text{đ}} = \\frac{3}{2}nRT = 1{,}5\\cdot 0{,}2\\cdot 8{,}31\\cdot 300 = 747{,}9\\text{ J} \\approx 748\\text{ J}$."
        }
      ],
      explanation: {
        summary: "Cho $V = 2\\text{ lít} = 2\\cdot 10^{-3}\\text{ m}^3$, $m = 6{,}4\\text{ g}$, $M = 32\\text{ g/mol}$, $T = 27 + 273 = 300\\text{ K}$.",
        steps: "a) $n = \\frac{m}{M} = \\frac{6{,}4}{32} = 0{,}2\\text{ mol}$.<br>b) $N = n N_A = 0{,}2\\cdot 6{,}02\\cdot 10^{23} \\approx 1{,}2\\cdot 10^{23}$ phân tử.<br>c) $p = \\frac{nRT}{V} = \\frac{0{,}2\\cdot 8{,}31\\cdot 300}{2\\cdot 10^{-3}} = 2{,}493\\cdot 10^5\\text{ Pa} \\approx 2{,}49\\cdot 10^5\\text{ Pa}$.<br>d) $W_{\\text{đ tổng}} = N\\cdot\\frac{3}{2}kT = \\frac{3}{2}nRT = 1{,}5\\cdot 0{,}2\\cdot 8{,}31\\cdot 300 = 747{,}9\\text{ J} \\approx 748\\text{ J}$.",
        analysis: "Kết quả: a) Đúng, b) Đúng, c) Sai, d) Đúng. Ý c) cố tình chia thêm 2 để gây nhiễu."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Nitrogen lỏng sôi ở nhiệt độ $77\\text{ K}$. Nhiệt độ này theo thang Celsius bằng bao nhiêu $^\\circ\\text{C}$? (Lấy $T = t + 273$)",
      answer: -196,
      displayAnswer: "-196",
      tolerance: 0.1,
      unit: "$^\\circ\\text{C}$",
      explanation: {
        summary: "Đổi nhiệt độ từ thang Kelvin ($T = 77\\text{ K}$) sang thang Celsius.",
        steps: "$t = T - 273 = 77 - 273 = -196^\\circ\\text{C}$.",
        analysis: "Đáp án: $-196$. Chú ý dấu trừ vì $77\\text{ K}$ thấp hơn $273\\text{ K}$ ($0^\\circ\\text{C}$)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Dùng một ấm điện có công suất $1000\\text{ W}$, hiệu suất $90\\%$ để đun $1{,}5\\text{ kg}$ nước ở $25^\\circ\\text{C}$. Biết nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$, nhiệt hoá hơi riêng của nước là $2{,}26\\cdot 10^6\\text{ J/kg}$. Thời gian cần thiết để đun sôi nước và làm $20\\%$ lượng nước đó hoá hơi là bao nhiêu phút? (Làm tròn đến hàng phần mười)",
      answer: 21.3,
      displayAnswer: "21,3",
      tolerance: 0.1,
      unit: "phút",
      explanation: {
        summary: "Gồm 2 giai đoạn thu nhiệt: đun $1{,}5\\text{ kg}$ nước từ $25^\\circ\\text{C}$ lên $100^\\circ\\text{C}$, rồi hoá hơi $m_h = 0{,}2\\cdot 1{,}5 = 0{,}3\\text{ kg}$ nước.",
        steps: "Nhiệt lượng đun sôi: $Q_1 = mc\\Delta t = 1{,}5\\cdot 4200\\cdot(100 - 25) = 472\\,500\\text{ J}$.<br>Nhiệt lượng hoá hơi $20\\%$: $Q_2 = m_h L = 0{,}3\\cdot 2{,}26\\cdot 10^6 = 678\\,000\\text{ J}$.<br>Tổng nhiệt lượng có ích: $Q_{\\text{ích}} = 472\\,500 + 678\\,000 = 1\\,150\\,500\\text{ J}$.<br>Thời gian đun: $\\tau = \\frac{Q_{\\text{ích}}}{H\\cdot P} = \\frac{1\\,150\\,500}{0{,}9\\cdot 1000} \\approx 1278{,}33\\text{ s} \\approx 21{,}3\\text{ phút}$.",
        analysis: "Đáp án: $21{,}3$. Lưu ý chia cho hiệu suất $H = 0{,}9$ (không nhân $0{,}9$) và đổi đơn vị từ giây sang phút."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một lượng khí đang ở $27^\\circ\\text{C}$. Phải làm lạnh đẳng áp lượng khí đến nhiệt độ bao nhiêu $^\\circ\\text{C}$ để thể tích của nó giảm đi $\\frac{1}{3}$ so với ban đầu?",
      answer: -73,
      displayAnswer: "-73",
      tolerance: 0.1,
      unit: "$^\\circ\\text{C}$",
      explanation: {
        summary: "Quá trình đẳng áp, $T_1 = 27 + 273 = 300\\text{ K}$. Thể tích giảm đi $\\frac{1}{3}$ nghĩa là $V_2 = V_1 - \\frac{1}{3}V_1 = \\frac{2}{3}V_1$.",
        steps: "Theo định luật Charles: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\Rightarrow T_2 = T_1\\cdot\\frac{V_2}{V_1} = 300\\cdot\\frac{2}{3} = 200\\text{ K}$.<br>Đổi sang $^\\circ\\text{C}$: $t_2 = 200 - 273 = -73^\\circ\\text{C}$.",
        analysis: "Đáp án: $-73$. Bẫy cực hay gặp: đọc nhầm 'giảm đi $1/3$' thành 'giảm còn $1/3$' (sẽ ra $T_2 = 100\\text{ K} = -173^\\circ\\text{C}$)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một quả bóng bay chứa khí helium có thể tích $4\\text{ lít}$ ở mặt đất, nơi có áp suất $1\\text{ atm}$ và nhiệt độ $27^\\circ\\text{C}$. Bóng sẽ bị nổ khi thể tích của nó đạt $6\\text{ lít}$. Khi bóng bay lên cao, nơi có nhiệt độ $7^\\circ\\text{C}$ thì áp suất khí quyển nhỏ nhất mà bóng chưa bị nổ là bao nhiêu $\\text{atm}$? Coi áp suất khí trong bóng bằng áp suất khí quyển bên ngoài. (Làm tròn đến hàng phần trăm)",
      answer: 0.62,
      displayAnswer: "0,62",
      tolerance: 0.01,
      unit: "atm",
      explanation: {
        summary: "Phương trình trạng thái khí lí tưởng tại giới hạn sắp nổ: $V_1 = 4\\text{ lít}, p_1 = 1\\text{ atm}, T_1 = 300\\text{ K}$; $V_2 = 6\\text{ lít}, T_2 = 7 + 273 = 280\\text{ K}$.",
        steps: "Ta có $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} \\Rightarrow p_2 = p_1\\cdot\\frac{V_1}{V_2}\\cdot\\frac{T_2}{T_1} = 1\\cdot\\frac{4}{6}\\cdot\\frac{280}{300} = \\frac{28}{45} \\approx 0{,}62\\text{ atm}$.",
        analysis: "Đáp án: $0{,}62$. Nếu áp suất khí quyển giảm thấp hơn $0{,}62\\text{ atm}$, thể tích bóng vượt quá $6\\text{ lít}$ và bóng sẽ nổ."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Thả một miếng đồng khối lượng $300\\text{ g}$ ở $100^\\circ\\text{C}$ vào một cốc chứa $250\\text{ g}$ nước ở $25^\\circ\\text{C}$. Biết nhiệt dung riêng của đồng là $380\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua sự trao đổi nhiệt với cốc và môi trường. Tính nhiệt độ của hệ khi cân bằng nhiệt (làm tròn đến 2 chữ số thập phân).",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt độ cân bằng nhiệt $t$ của hệ",
          answer: 32.35,
          displayAnswer: "32,35",
          tolerance: 0.1,
          unit: "$^\\circ\\text{C}$",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Miếng đồng toả nhiệt: $m_1 = 0{,}3\\text{ kg}, c_1 = 380\\text{ J/(kg}\\cdot\\text{K)}, t_1 = 100^\\circ\\text{C}$. Nước thu nhiệt: $m_2 = 0{,}25\\text{ kg}, c_2 = 4200\\text{ J/(kg}\\cdot\\text{K)}, t_2 = 25^\\circ\\text{C}$.",
        steps: "Phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$:<br>$m_1 c_1 (t_1 - t) = m_2 c_2 (t - t_2)$<br>$0{,}3\\cdot 380\\cdot(100 - t) = 0{,}25\\cdot 4200\\cdot(t - 25)$<br>$114(100 - t) = 1050(t - 25) \\Rightarrow 11400 - 114t = 1050t - 26250$<br>$1164t = 37650 \\Rightarrow t = \\frac{37650}{1164} \\approx 32{,}35^\\circ\\text{C}$.",
        analysis: "Nhiệt độ cân bằng nằm gần $25^\\circ\\text{C}$ hơn vì nhiệt dung $m_2 c_2 = 1050\\text{ J/K}$ của nước lớn gấp gần $10$ lần nhiệt dung $m_1 c_1 = 114\\text{ J/K}$ của miếng đồng."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một bình kín dung tích $20\\text{ lít}$ chứa khí helium ($M = 4\\text{ g/mol}$) ở nhiệt độ $27^\\circ\\text{C}$ và áp suất $2\\text{ atm}$. Tính khối lượng khí helium trong bình (lấy $1\\text{ atm} = 1{,}013\\cdot 10^5\\text{ Pa}$, làm tròn đến hàng phần mười theo đơn vị gam).",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Khối lượng khí helium trong bình $m$",
          answer: 6.5,
          displayAnswer: "6,5",
          tolerance: 0.05,
          unit: "g",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đổi về đơn vị SI: $V = 20\\text{ lít} = 0{,}02\\text{ m}^3$, $T = 27 + 273 = 300\\text{ K}$, $p = 2\\cdot 1{,}013\\cdot 10^5 = 2{,}026\\cdot 10^5\\text{ Pa}$, $M = 4\\text{ g/mol}$.",
        steps: "Áp dụng phương trình Clapeyron $pV = \\frac{m}{M}RT$:<br>$m = \\frac{pVM}{RT} = \\frac{2{,}026\\cdot 10^5\\cdot 0{,}02\\cdot 4}{8{,}31\\cdot 300} = \\frac{16208}{2493} \\approx 6{,}50\\text{ g}$.",
        analysis: "Lưu ý phải đổi áp suất sang $\\text{Pa}$ và thể tích sang $\\text{m}^3$ khi dùng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình $(1) \\to (2) \\to (3) \\to (1)$ được biểu diễn trong hệ toạ độ $(p, V)$ như hình vẽ, trong đó $(3) \\to (1)$ là quá trình đẳng nhiệt. Biết nhiệt độ ở trạng thái $(1)$ là $T_1 = 300\\text{ K}$. Tính nhiệt độ $T_2$, áp suất $p_3$ và nêu tên các quá trình $(1) \\to (2)$, $(2) \\to (3)$.",
      image: "assets/images/ly12-bo8/image12.png",
      subQuestions: [
        {
          id: "p4-3a",
          label: "Nhiệt độ $T_2$ ở trạng thái (2)",
          answer: 900,
          displayAnswer: "900",
          tolerance: 1,
          unit: "K",
          points: 0.4,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "Áp suất $p_3$ ở trạng thái (3)",
          answer: 1,
          displayAnswer: "1",
          tolerance: 0.02,
          unit: "atm",
          points: 0.4,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "Tên gọi quá trình $(1) \\to (2)$",
          answer: "Đẳng áp",
          displayAnswer: "Đẳng áp",
          accepted: ["đẳng áp", "dãn nở đẳng áp", "giãn nở đẳng áp", "quá trình đẳng áp", "đun nóng đẳng áp"],
          unit: "",
          points: 0.1,
          isBonus: false
        },
        {
          id: "p4-3d",
          label: "Tên gọi quá trình $(2) \\to (3)$",
          answer: "Đẳng tích",
          displayAnswer: "Đẳng tích",
          accepted: ["đẳng tích", "làm lạnh đẳng tích", "quá trình đẳng tích"],
          unit: "",
          points: 0.1,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc toạ độ từ đồ thị $(p, V)$: trạng thái $(1)$ có $p_1 = 3\\text{ atm}, V_1 = 2\\text{ lít}, T_1 = 300\\text{ K}$; trạng thái $(2)$ có $p_2 = 3\\text{ atm}, V_2 = 6\\text{ lít}$; trạng thái $(3)$ có $V_3 = 6\\text{ lít}, T_3 = T_1 = 300\\text{ K}$.",
        steps: "• Quá trình $(1) \\to (2)$: đường thẳng nằm ngang vuông góc trục $Op$ ($p = 3\\text{ atm}$ không đổi), $V$ tăng $\\Rightarrow$ quá trình <strong>đẳng áp</strong>.<br>Theo định luật Charles: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\Rightarrow T_2 = T_1\\cdot\\frac{V_2}{V_1} = 300\\cdot\\frac{6}{2} = 900\\text{ K}$.<br>• Quá trình $(2) \\to (3)$: đường thẳng đứng vuông góc trục $OV$ ($V = 6\\text{ lít}$ không đổi), $p$ giảm $\\Rightarrow$ quá trình <strong>đẳng tích</strong>.<br>• Quá trình $(3) \\to (1)$ đẳng nhiệt ($T_3 = T_1 = 300\\text{ K}$). Áp dụng định luật Boyle: $p_3 V_3 = p_1 V_1 \\Rightarrow p_3 = \\frac{3\\cdot 2}{6} = 1\\text{ atm}$.",
        analysis: "Kiểm tra chéo trên nhánh đẳng tích $(2) \\to (3)$: $\\frac{p_3}{T_3} = \\frac{1}{300} = \\frac{3}{900} = \\frac{p_2}{T_2}$ (hoàn toàn nhất quán)."
      }
    }
  ]
};
