window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-08"] = {
  id: "ly12-de-08",
  grade: 12,
  title: "Đề 08 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 1",
  durationMinutes: 45,
  constantsNote:
    "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Quá trình chuyển từ thể lỏng sang thể khí chỉ xảy ra ở bề mặt chất lỏng được gọi là",
      options: [
        { key: "A", text: "sự sôi." },
        { key: "B", text: "sự bay hơi." },
        { key: "C", text: "sự ngưng tụ." },
        { key: "D", text: "sự thăng hoa." }
      ],
      answer: "B",
      explanation: {
        summary: "Sự hóa hơi gồm hai hình thức là sự bay hơi (chỉ xảy ra trên bề mặt thoáng, ở mọi nhiệt độ) và sự sôi (xảy ra cả bên trong và trên bề mặt chất lỏng ở nhiệt độ sôi xác định).",
        steps: "Chuyển từ lỏng sang khí chỉ ở bề mặt chất lỏng $\\Rightarrow$ đây là định nghĩa của sự bay hơi.",
        analysis: "Chọn B. Lưu ý phân biệt: sự ngưng tụ là từ khí sang lỏng; sự thăng hoa là từ rắn trực tiếp sang khí."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Trường hợp nào sau đây nội năng của vật thay đổi do thực hiện công?",
      options: [
        { key: "A", text: "Nung nóng thanh sắt trên bếp lửa." },
        { key: "B", text: "Phơi miếng tôn ngoài nắng, miếng tôn nóng lên." },
        { key: "C", text: "Cọ xát đồng xu lên mặt sàn, đồng xu nóng lên." },
        { key: "D", text: "Thả viên nước đá vào cốc nước, nước lạnh đi." }
      ],
      answer: "C",
      explanation: {
        summary: "Có hai cách làm thay đổi nội năng: thực hiện công (có tác dụng lực làm dịch chuyển, chuyển hóa cơ năng thành nội năng) và truyền nhiệt (trao đổi trực tiếp do chênh lệch nhiệt độ).",
        steps: "Khi cọ xát đồng xu lên mặt sàn, lực ma sát thực hiện công chuyển hóa cơ năng thành nội năng làm đồng xu nóng lên.",
        analysis: "Chọn C. Các phương án A, B, D đều là quá trình truyền nhiệt (dẫn nhiệt, bức xạ nhiệt, đối lưu)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Khí trong một xilanh nhận nhiệt lượng $2{,}5\\text{ kJ}$ và dãn nở đẳng áp ở áp suất $2\\cdot 10^{5}\\text{ Pa}$, thể tích tăng từ $4\\text{ lít}$ đến $9\\text{ lít}$. Nội năng của khối khí",
      options: [
        { key: "A", text: "tăng $3{,}5\\text{ kJ}$." },
        { key: "B", text: "giảm $1{,}5\\text{ kJ}$." },
        { key: "C", text: "tăng $1{,}0\\text{ kJ}$." },
        { key: "D", text: "tăng $1{,}5\\text{ kJ}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Cho $Q = +2{,}5\\text{ kJ} = 2500\\text{ J}$ (nhận nhiệt), $p = 2\\cdot 10^{5}\\text{ Pa}$, $\\Delta V = 9 - 4 = 5\\text{ lít} = 5\\cdot 10^{-3}\\text{ m}^3$. Áp dụng định luật I nhiệt động lực học.",
        steps: "Vì khí dãn nở nên khí thực hiện công lên bên ngoài:<br>$A' = p\\Delta V = 2\\cdot 10^{5} \\cdot 5\\cdot 10^{-3} = 1000\\text{ J} = 1{,}0\\text{ kJ} \\Rightarrow A = -1{,}0\\text{ kJ}$.<br>Độ biến thiên nội năng: $\\Delta U = A + Q = -1{,}0 + 2{,}5 = +1{,}5\\text{ kJ}$.",
        analysis: "Chọn D. Bẫy thường gặp là quên dấu trừ của $A$ khi khí dãn nở (chọn nhầm $3{,}5\\text{ kJ}$) hoặc quên đổi lít sang $\\text{m}^3$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Nhiệt độ không tuyệt đối ($0\\text{ K}$) ứng với nhiệt độ nào trong thang nhiệt độ Celsius?",
      options: [
        { key: "A", text: "$-273{,}15\\,^\\circ\\text{C}$." },
        { key: "B", text: "$0\\,^\\circ\\text{C}$." },
        { key: "C", text: "$273{,}15\\,^\\circ\\text{C}$." },
        { key: "D", text: "$-100\\,^\\circ\\text{C}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Liên hệ chính xác giữa thang nhiệt độ Kelvin và thang nhiệt độ Celsius là $T(\\text{K}) = t(^\\circ\\text{C}) + 273{,}15$.",
        steps: "Thay $T = 0\\text{ K}$ vào công thức: $t = 0 - 273{,}15 = -273{,}15\\,^\\circ\\text{C}$.",
        analysis: "Chọn A. Đây là mốc thấp nhất có thể về mặt lí thuyết, tại đó động năng chuyển động nhiệt của các phân tử tiến về 0."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Biết nhiệt nóng chảy riêng của nước đá là $3{,}34\\cdot 10^{5}\\text{ J/kg}$. Nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $2\\text{ kg}$ nước đá ở $0\\,^\\circ\\text{C}$ là",
      options: [
        { key: "A", text: "$1{,}67\\cdot 10^{5}\\text{ J}$." },
        { key: "B", text: "$3{,}34\\cdot 10^{5}\\text{ J}$." },
        { key: "C", text: "$6{,}68\\cdot 10^{5}\\text{ J}$." },
        { key: "D", text: "$6{,}68\\cdot 10^{6}\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Nước đá đã ở đúng nhiệt độ nóng chảy $0\\,^\\circ\\text{C}$ nên toàn bộ nhiệt lượng cung cấp dùng để phá vỡ mạng tinh thể làm nóng chảy nước đá.",
        steps: "Áp dụng công thức $Q = \\lambda m = 3{,}34\\cdot 10^{5} \\cdot 2 = 6{,}68\\cdot 10^{5}\\text{ J}$.",
        analysis: "Chọn C. Cẩn thận bậc lũy thừa $10^5$ để tránh nhầm với đáp án D ($10^6$)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Khi nói về mô hình khí lí tưởng, phát biểu nào sau đây <strong>sai</strong>?",
      options: [
        { key: "A", text: "Các phân tử khí được coi là chất điểm." },
        { key: "B", text: "Các phân tử khí chỉ tương tác với nhau khi va chạm." },
        { key: "C", text: "Va chạm của phân tử khí với thành bình là va chạm đàn hồi." },
        { key: "D", text: "Giữa hai lần va chạm, phân tử khí chuyển động theo đường cong do lực hút giữa các phân tử." }
      ],
      answer: "D",
      explanation: {
        summary: "Trong mô hình khí lí tưởng, ta bỏ qua kích thước phân tử (coi là chất điểm) và bỏ qua lực tương tác phân tử trừ lúc va chạm.",
        steps: "Vì không có lực tương tác giữa hai lần va chạm nên theo định luật I Newton, phân tử khí lí tưởng chuyển động thẳng đều giữa hai lần va chạm liên tiếp, không phải đường cong.",
        analysis: "Chọn D là phát biểu sai. Các ý A, B, C đều là giả thiết chuẩn của mô hình khí lí tưởng."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Theo mô hình động học phân tử, áp suất chất khí lên thành bình được gây ra bởi",
      options: [
        { key: "A", text: "lực hút giữa các phân tử khí." },
        { key: "B", text: "va chạm của các phân tử khí với thành bình." },
        { key: "C", text: "trọng lượng của khối khí." },
        { key: "D", text: "lực đẩy giữa các phân tử khí." }
      ],
      answer: "B",
      explanation: {
        summary: "Các phân tử khí chuyển động hỗn loạn không ngừng và liên tục va chạm đàn hồi vào thành bình.",
        steps: "Mỗi va chạm truyền xung lực lên thành bình; số lượng phân tử cực lớn va chạm liên tục tạo ra lực ép trung bình ổn định lên một đơn vị diện tích thành bình, chính là áp suất chất khí.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hệ thức nào sau đây phù hợp với định luật Boyle?",
      options: [
        { key: "A", text: "$\\dfrac{p_1}{V_1} = \\dfrac{p_2}{V_2}$." },
        { key: "B", text: "$p_1 V_2 = p_2 V_1$." },
        { key: "C", text: "$p_1 V_1 = p_2 V_2$." },
        { key: "D", text: "$\\dfrac{p}{V} = \\text{hằng số}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Định luật Boyle mô tả quá trình đẳng nhiệt của một lượng khí xác định: áp suất tỉ lệ nghịch với thể tích.",
        steps: "$p \\sim \\dfrac{1}{V} \\Leftrightarrow pV = \\text{hằng số} \\Leftrightarrow p_1 V_1 = p_2 V_2$.",
        analysis: "Chọn C. Đáp án A, B, D đều tương ứng với tỉ lệ thuận ($p/V = \\text{const}$), hoàn toàn sai bản chất."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Trong hệ toạ độ $(V, T)$, đường đẳng áp của một lượng khí xác định là",
      options: [
        { key: "A", text: "đường thẳng mà đường kéo dài đi qua gốc toạ độ." },
        { key: "B", text: "đường thẳng song song với trục $OT$." },
        { key: "C", text: "đường hypebol." },
        { key: "D", text: "đường thẳng song song với trục $OV$." }
      ],
      answer: "A",
      explanation: {
        summary: "Theo định luật Charles, trong quá trình đẳng áp thể tích $V$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$.",
        steps: "$V = \\left(\\dfrac{nR}{p}\\right) T$. Đồ thị hàm bậc nhất $y = ax$ trong hệ $(V, T)$ là đường thẳng có đường kéo dài đi qua gốc tọa độ $O$.",
        analysis: "Chọn A. Lưu ý đoạn gần gốc $O$ vẽ nét đứt vì khí hóa lỏng trước khi đạt $0\\text{ K}$."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lượng khí ở $27\\,^\\circ\\text{C}$ có thể tích $6\\text{ lít}$. Đun nóng đẳng áp lượng khí đến $127\\,^\\circ\\text{C}$ thì thể tích của nó là",
      options: [
        { key: "A", text: "$4{,}5\\text{ lít}$." },
        { key: "B", text: "$28{,}2\\text{ lít}$." },
        { key: "C", text: "$7{,}2\\text{ lít}$." },
        { key: "D", text: "$8\\text{ lít}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Quá trình đẳng áp với $V_1 = 6\\text{ lít}$, $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$.",
        steps: "Áp dụng định luật Charles: $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\Rightarrow V_2 = V_1 \\cdot \\dfrac{T_2}{T_1} = 6 \\cdot \\dfrac{400}{300} = 8\\text{ lít}$.",
        analysis: "Chọn D. Bẫy kinh điển là quên đổi sang Kelvin (lấy $6 \\cdot 127/27 \\approx 28{,}2\\text{ lít}$ sẽ ra đáp án nhiễu B)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Phương trình trạng thái của khí lí tưởng (lượng khí xác định) là",
      options: [
        { key: "A", text: "$\\dfrac{pT}{V} = \\text{hằng số}$." },
        { key: "B", text: "$\\dfrac{pV}{T} = \\text{hằng số}$." },
        { key: "C", text: "$\\dfrac{VT}{p} = \\text{hằng số}$." },
        { key: "D", text: "$pV = \\text{hằng số}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Phương trình trạng thái kết hợp cả ba thông số $p, V, T$ của một lượng khí lí tưởng xác định.",
        steps: "$\\dfrac{pV}{T} = nR = \\text{hằng số} \\Leftrightarrow \\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$.",
        analysis: "Chọn B. Đáp án D chỉ đúng riêng cho trường hợp đẳng nhiệt."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình kín dung tích $20\\text{ lít}$ chứa khí nitrogen ($M = 28\\text{ g/mol}$) ở $27\\,^\\circ\\text{C}$, áp suất $3\\cdot 10^{5}\\text{ Pa}$. Khối lượng khí trong bình xấp xỉ bằng",
      options: [
        { key: "A", text: "$2{,}4\\text{ g}$." },
        { key: "B", text: "$33{,}7\\text{ g}$." },
        { key: "C", text: "$67{,}4\\text{ g}$." },
        { key: "D", text: "$134{,}8\\text{ g}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Dữ kiện: $V = 20\\text{ lít} = 0{,}02\\text{ m}^3$, $M = 28\\text{ g/mol}$, $T = 27 + 273 = 300\\text{ K}$, $p = 3\\cdot 10^{5}\\text{ Pa}$. Dùng phương trình Clapeyron.",
        steps: "Ta có $pV = \\dfrac{m}{M}RT \\Rightarrow m = \\dfrac{pVM}{RT} = \\dfrac{3\\cdot 10^{5} \\cdot 0{,}02 \\cdot 28}{8{,}31 \\cdot 300} = \\dfrac{168000}{2493} \\approx 67{,}39\\text{ g} \\approx 67{,}4\\text{ g}$.",
        analysis: "Chọn C. Lưu ý nếu dùng $M$ theo đơn vị $\\text{g/mol}$ thì khối lượng $m$ tính ra trực tiếp theo gam; đồng thời phải đổi $V$ sang $\\text{m}^3$ và $p$ sang $\\text{Pa}$."
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một lượng khí lí tưởng xác định ở trạng thái (1) có áp suất $1\\text{ atm}$, thể tích $6\\text{ lít}$ được nén đẳng nhiệt đến trạng thái (2) có thể tích $2\\text{ lít}$. Đồ thị biểu diễn quá trình như hình bên.",
      image: "assets/images/ly12-bo8/image1.png",
      statements: [
        {
          key: "a",
          text: "Đường biểu diễn quá trình $(1) \\to (2)$ trong hệ toạ độ $(p, V)$ là một cung hypebol.",
          answer: true,
          explanation: "Đúng. Trong quá trình đẳng nhiệt, $pV = \\text{hằng số} \\Rightarrow p = \\dfrac{\\text{const}}{V}$, đồ thị trong hệ $(p, V)$ là một nhánh (cung) hypebol."
        },
        {
          key: "b",
          text: "Trong quá trình $(1) \\to (2)$, mật độ phân tử khí giảm.",
          answer: false,
          explanation: "Sai. Số phân tử $N$ không đổi, khi nén thể tích $V$ giảm từ $6\\text{ lít}$ xuống $2\\text{ lít}$ nên mật độ phân tử $\\mu = \\dfrac{N}{V}$ tăng 3 lần."
        },
        {
          key: "c",
          text: "Áp suất khí ở trạng thái (2) là $3\\text{ atm}$.",
          answer: true,
          explanation: "Đúng. Theo định luật Boyle: $p_2 = \\dfrac{p_1 V_1}{V_2} = \\dfrac{1 \\cdot 6}{2} = 3\\text{ atm}$."
        },
        {
          key: "d",
          text: "Để áp suất khí tăng thêm $0{,}5\\text{ atm}$ so với trạng thái (1) thì phải giảm thể tích khí đi $1{,}5\\text{ lít}$.",
          answer: false,
          explanation: "Sai. Khi áp suất tăng thêm $0{,}5\\text{ atm}$ thì $p' = 1 + 0{,}5 = 1{,}5\\text{ atm} \\Rightarrow V' = \\dfrac{p_1 V_1}{p'} = \\dfrac{6}{1{,}5} = 4\\text{ lít}$. Vậy phải giảm thể tích đi $\\Delta V = 6 - 4 = 2\\text{ lít}$ (không phải $1{,}5\\text{ lít}$)."
        }
      ],
      explanation: {
        summary: "Quá trình nén đẳng nhiệt tuân theo định luật Boyle $p_1 V_1 = p_2 V_2 = 6\\text{ atm}\\cdot\\text{lít}$.",
        steps: "• Ý a): Đồ thị $p(V)$ đẳng nhiệt là cung hypebol (Đúng).<br>• Ý b): $\\mu = N/V$, $V$ giảm $\\Rightarrow \\mu$ tăng (Sai).<br>• Ý c): $p_2 = 6/2 = 3\\text{ atm}$ (Đúng).<br>• Ý d): $p' = 1{,}5\\text{ atm} \\Rightarrow V' = 6/1{,}5 = 4\\text{ lít} \\Rightarrow$ giảm $6 - 4 = 2\\text{ lít}$ (Sai).",
        analysis: "Đáp án: a) Đúng, b) Sai, c) Đúng, d) Sai. Chú ý cụm từ \"tăng thêm $0{,}5\\text{ atm}$\" nghĩa là $p' = p_1 + 0{,}5$, và \"giảm đi bao nhiêu\" là tính $\\Delta V = V_1 - V'$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình kín chứa khí oxygen ($M = 32\\text{ g/mol}$) ở nhiệt độ $27\\,^\\circ\\text{C}$, coi là khí lí tưởng.",
      statements: [
        {
          key: "a",
          text: "Các phân tử khí chuyển động hỗn loạn không ngừng; nhiệt độ càng cao thì chúng chuyển động càng nhanh.",
          answer: true,
          explanation: "Đúng. Nhiệt độ là số đo mức độ chuyển động nhiệt hỗn loạn của các phân tử."
        },
        {
          key: "b",
          text: "Động năng tịnh tiến trung bình của một phân tử khí là $6{,}21\\cdot 10^{-21}\\text{ J}$.",
          answer: true,
          explanation: "Đúng. $E_\\text{đ} = \\dfrac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$."
        },
        {
          key: "c",
          text: "Nếu tăng nhiệt độ của khí lên $327\\,^\\circ\\text{C}$ thì tốc độ căn quân phương của phân tử khí tăng $2$ lần.",
          answer: false,
          explanation: "Sai. $T_1 = 300\\text{ K}$, $T_2 = 327 + 273 = 600\\text{ K} = 2T_1$. Vì $v_\\text{rms} = \\sqrt{\\dfrac{3RT}{M}} \\propto \\sqrt{T}$ nên $v_\\text{rms}$ chỉ tăng $\\sqrt{2}$ lần."
        },
        {
          key: "d",
          text: "Tốc độ căn quân phương của phân tử oxygen ở $27\\,^\\circ\\text{C}$ xấp xỉ $483\\text{ m/s}$.",
          answer: true,
          explanation: "Đúng. $v_\\text{rms} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3 \\cdot 8{,}31 \\cdot 300}{0{,}032}} \\approx 483{,}4\\text{ m/s} \\approx 483\\text{ m/s}$."
        }
      ],
      explanation: {
        summary: "Dữ kiện: $M = 32\\text{ g/mol} = 0{,}032\\text{ kg/mol}$, $T = 27 + 273 = 300\\text{ K}$. Sử dụng công thức động năng tịnh tiến trung bình và tốc độ căn quân phương.",
        steps: "• $E_\\text{đ} = \\dfrac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$.<br>• $v_\\text{rms} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3 \\cdot 8{,}31 \\cdot 300}{0{,}032}} \\approx 483{,}4\\text{ m/s}$.<br>• Khi $T$ tăng 2 lần ($300\\text{ K} \\to 600\\text{ K}$), $v_\\text{rms}$ tăng $\\sqrt{2} \\approx 1{,}41$ lần.",
        analysis: "Đáp án: a) Đúng, b) Đúng, c) Sai, d) Đúng. Chú ý đổi $M$ sang $\\text{kg/mol}$ ($0{,}032\\text{ kg/mol}$) khi tính $v_\\text{rms}$ và không nhầm $v_\\text{rms} \\propto T$ (đúng là $\\propto \\sqrt{T}$)."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Nhiệt độ cơ thể của một người khoẻ mạnh là $37\\,^\\circ\\text{C}$. Theo thang nhiệt độ Kelvin, nhiệt độ này bằng bao nhiêu K?",
      answer: 310,
      displayAnswer: "310",
      tolerance: 0.2,
      unit: "K",
      explanation: {
        summary: "Áp dụng công thức quy đổi thang nhiệt độ Celsius sang Kelvin được cho ở đầu đề: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
        steps: "$T = 37 + 273 = 310\\text{ K}$.",
        analysis: "Đáp số: $310\\text{ K}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Cần cung cấp nhiệt lượng bao nhiêu kJ để $0{,}5\\text{ kg}$ nước đá ở $-10\\,^\\circ\\text{C}$ chuyển hoàn toàn thành nước ở $25\\,^\\circ\\text{C}$? Biết nhiệt dung riêng của nước đá là $2100\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$; nhiệt nóng chảy riêng của nước đá là $3{,}34\\cdot 10^{5}\\text{ J/kg}$.",
      answer: 230,
      displayAnswer: "230",
      tolerance: 0.5,
      unit: "kJ",
      explanation: {
        summary: "Quá trình gồm 3 giai đoạn liên tiếp: (1) Nước đá tăng từ $-10\\,^\\circ\\text{C}$ lên $0\\,^\\circ\\text{C}$; (2) Nước đá nóng chảy hoàn toàn ở $0\\,^\\circ\\text{C}$; (3) Nước lỏng tăng từ $0\\,^\\circ\\text{C}$ lên $25\\,^\\circ\\text{C}$.",
        steps: "• $Q_1 = m c_\\text{đá} \\Delta t_1 = 0{,}5 \\cdot 2100 \\cdot [0 - (-10)] = 10500\\text{ J}$.<br>• $Q_2 = \\lambda m = 3{,}34\\cdot 10^{5} \\cdot 0{,}5 = 167000\\text{ J}$.<br>• $Q_3 = m c_\\text{nước} \\Delta t_3 = 0{,}5 \\cdot 4200 \\cdot (25 - 0) = 52500\\text{ J}$.<br>• Tổng nhiệt lượng: $Q = Q_1 + Q_2 + Q_3 = 10500 + 167000 + 52500 = 230000\\text{ J} = 230\\text{ kJ}$.",
        analysis: "Đáp số: $230\\text{ kJ}$. Bẫy thường gặp là dùng nhầm $c_\\text{nước}$ cho giai đoạn làm nóng nước đá hoặc quên đổi J sang kJ."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một bình kín chứa khí ở $27\\,^\\circ\\text{C}$ và áp suất $2\\text{ atm}$. Nung nóng đẳng tích khí trong bình đến $177\\,^\\circ\\text{C}$ thì áp suất khí trong bình bằng bao nhiêu atm?",
      answer: 3,
      displayAnswer: "3",
      tolerance: 0.05,
      unit: "atm",
      explanation: {
        summary: "Quá trình đẳng tích với $T_1 = 27 + 273 = 300\\text{ K}$, $p_1 = 2\\text{ atm}$, $T_2 = 177 + 273 = 450\\text{ K}$.",
        steps: "Vì $V = \\text{const}$ nên $\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2} \\Rightarrow p_2 = p_1 \\cdot \\dfrac{T_2}{T_1} = 2 \\cdot \\dfrac{450}{300} = 3\\text{ atm}$.",
        analysis: "Đáp số: $3\\text{ atm}$. Luôn đổi nhiệt độ sang thang Kelvin trước khi lập tỉ số."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một quả bóng có dung tích $2{,}5\\text{ lít}$, ban đầu không chứa không khí. Dùng bơm đưa không khí ở áp suất $10^{5}\\text{ Pa}$, nhiệt độ $27\\,^\\circ\\text{C}$ vào bóng; mỗi lần bơm được $125\\text{ cm}^3$. Sau $40$ lần bơm, nhiệt độ khí trong bóng là $37\\,^\\circ\\text{C}$. Coi dung tích bóng không đổi. Áp suất khí trong bóng khi đó là $x\\cdot 10^{5}\\text{ Pa}$. Tìm $x$ (làm tròn đến hàng phần trăm).",
      answer: 2.07,
      displayAnswer: "2,07",
      tolerance: 0.02,
      unit: "",
      explanation: {
        summary: "Xét toàn bộ lượng không khí được bơm vào bóng sau 40 lần bơm:<br>• Trạng thái 1 (ngoài trời): $p_1 = 10^5\\text{ Pa}$, $V_1 = 40 \\cdot 125\\text{ cm}^3 = 5000\\text{ cm}^3 = 5\\text{ lít}$, $T_1 = 27 + 273 = 300\\text{ K}$.<br>• Trạng thái 2 (trong bóng): $V_2 = 2{,}5\\text{ lít}$, $T_2 = 37 + 273 = 310\\text{ K}$, áp suất $p_2$.",
        steps: "Áp dụng phương trình trạng thái khí lí tưởng:<br>$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2} \\Rightarrow p_2 = p_1 \\cdot \\dfrac{V_1 T_2}{V_2 T_1} = 10^5 \\cdot \\dfrac{5 \\cdot 310}{2{,}5 \\cdot 300} = \\dfrac{31}{15}\\cdot 10^5 \\approx 2{,}0667\\cdot 10^5\\text{ Pa}$.<br>Suy ra $x \\approx 2{,}07$.",
        analysis: "Đáp số: $2{,}07$. Chú ý đề bài có sự thay đổi nhiệt độ ($27\\,^\\circ\\text{C} \\to 37\\,^\\circ\\text{C}$) nên không được dùng định luật Boyle mà phải dùng phương trình trạng thái."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Thả một quả cầu nhôm khối lượng $0{,}2\\text{ kg}$ đã được nung nóng tới $100\\,^\\circ\\text{C}$ vào một cốc chứa $0{,}5\\text{ kg}$ nước ở $20\\,^\\circ\\text{C}$. Biết nhiệt dung riêng của nhôm là $880\\text{ J/(kg}\\cdot\\text{K)}$, của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua sự trao đổi nhiệt với cốc và môi trường. Tính nhiệt độ của hệ khi cân bằng nhiệt (làm tròn đến hàng phần trăm).",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt độ của hệ khi cân bằng nhiệt $t$",
          answer: 26.19,
          displayAnswer: "26,19",
          tolerance: 0.1,
          unit: "°C",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Quả cầu nhôm tỏa nhiệt giảm từ $t_1 = 100\\,^\\circ\\text{C}$ xuống $t$; nước thu nhiệt tăng từ $t_2 = 20\\,^\\circ\\text{C}$ lên $t$.",
        steps: "Phương trình cân bằng nhiệt $Q_\\text{tỏa} = Q_\\text{thu}$:<br>$m_1 c_1 (t_1 - t) = m_2 c_2 (t - t_2)$<br>$0{,}2 \\cdot 880 \\cdot (100 - t) = 0{,}5 \\cdot 4200 \\cdot (t - 20)$<br>$176(100 - t) = 2100(t - 20)$<br>$17600 - 176t = 2100t - 42000 \\Rightarrow 2276t = 59600 \\Rightarrow t = \\dfrac{59600}{2276} \\approx 26{,}19\\,^\\circ\\text{C}$.",
        analysis: "Vì nhiệt dung của nước ($2100\\text{ J/K}$) lớn hơn rất nhiều so với quả cầu nhôm ($176\\text{ J/K}$) nên nhiệt độ cân bằng rất gần nhiệt độ ban đầu của nước ($20\\,^\\circ\\text{C}$)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí ở trạng thái ban đầu có áp suất $1\\text{ atm}$, thể tích $15\\text{ lít}$, nhiệt độ $27\\,^\\circ\\text{C}$. Nén lượng khí này đến thể tích $5\\text{ lít}$ thì nhiệt độ của nó tăng lên tới $87\\,^\\circ\\text{C}$. Tính áp suất của khí sau khi nén.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Áp suất của khí sau khi nén $p_2$",
          answer: 3.6,
          displayAnswer: "3,6",
          tolerance: 0.05,
          unit: "atm",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Trạng thái 1: $p_1 = 1\\text{ atm}$, $V_1 = 15\\text{ lít}$, $T_1 = 27 + 273 = 300\\text{ K}$.<br>Trạng thái 2: $V_2 = 5\\text{ lít}$, $T_2 = 87 + 273 = 360\\text{ K}$, tìm $p_2$.",
        steps: "Áp dụng phương trình trạng thái khí lí tưởng:<br>$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2} \\Rightarrow p_2 = p_1 \\cdot \\dfrac{V_1 T_2}{V_2 T_1} = 1 \\cdot \\dfrac{15 \\cdot 360}{5 \\cdot 300} = 3{,}6\\text{ atm}$.",
        analysis: "Đáp số: $3{,}6\\text{ atm}$. Thể tích giảm 3 lần làm áp suất tăng 3 lần, nhiệt độ tuyệt đối tăng $1{,}2$ lần làm áp suất tăng thêm $1{,}2$ lần $\\Rightarrow 1 \\cdot 3 \\cdot 1{,}2 = 3{,}6\\text{ atm}$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình $(1) \\to (2) \\to (3) \\to (4) \\to (1)$ như hình vẽ. Biết ở trạng thái (1) khí có nhiệt độ $T_1 = 300\\text{ K}$. Tính nhiệt độ của khí ở các trạng thái (2), (3), (4) và cho biết tên gọi của từng quá trình.",
      image: "assets/images/ly12-bo8/image2.png",
      subQuestions: [
        {
          id: "p4-3a",
          label: "Nhiệt độ ở trạng thái (2): $T_2$",
          answer: 600,
          displayAnswer: "600",
          tolerance: 1,
          unit: "K",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "Nhiệt độ ở trạng thái (3): $T_3$",
          answer: 1200,
          displayAnswer: "1200",
          tolerance: 1,
          unit: "K",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "Nhiệt độ ở trạng thái (4): $T_4$",
          answer: 600,
          displayAnswer: "600",
          tolerance: 1,
          unit: "K",
          points: 0.3,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc tọa độ 4 đỉnh từ đồ thị $(p, V)$:<br>• $(1)$: $p_1 = 1\\text{ atm},\\ V_1 = 2\\text{ lít},\\ T_1 = 300\\text{ K}$.<br>• $(2)$: $p_2 = 2\\text{ atm},\\ V_2 = 2\\text{ lít}$.<br>• $(3)$: $p_3 = 2\\text{ atm},\\ V_3 = 4\\text{ lít}$.<br>• $(4)$: $p_4 = 1\\text{ atm},\\ V_4 = 4\\text{ lít}$.",
        steps: "<strong>1. Tên gọi từng quá trình:</strong><br>• $(1) \\to (2)$: <strong>Đẳng tích</strong> ($V = 2\\text{ lít}$ không đổi, $p$ tăng $\\Rightarrow$ nung nóng đẳng tích).<br>• $(2) \\to (3)$: <strong>Đẳng áp</strong> ($p = 2\\text{ atm}$ không đổi, $V$ tăng $\\Rightarrow$ dãn nở đẳng áp).<br>• $(3) \\to (4)$: <strong>Đẳng tích</strong> ($V = 4\\text{ lít}$ không đổi, $p$ giảm $\\Rightarrow$ làm lạnh đẳng tích).<br>• $(4) \\to (1)$: <strong>Đẳng áp</strong> ($p = 1\\text{ atm}$ không đổi, $V$ giảm $\\Rightarrow$ nén đẳng áp).<br><br><strong>2. Tính nhiệt độ các trạng thái:</strong><br>• $(1) \\to (2)$ đẳng tích: $\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2} \\Rightarrow T_2 = 300 \\cdot \\dfrac{2}{1} = 600\\text{ K}$.<br>• $(2) \\to (3)$ đẳng áp: $\\dfrac{V_2}{T_2} = \\dfrac{V_3}{T_3} \\Rightarrow T_3 = 600 \\cdot \\dfrac{4}{2} = 1200\\text{ K}$.<br>• $(3) \\to (4)$ đẳng tích: $\\dfrac{p_3}{T_3} = \\dfrac{p_4}{T_4} \\Rightarrow T_4 = 1200 \\cdot \\dfrac{1}{2} = 600\\text{ K}$.",
        analysis: "Kiểm tra khép kín quá trình $(4) \\to (1)$ đẳng áp: $T_1 = T_4 \\cdot \\dfrac{V_1}{V_4} = 600 \\cdot \\dfrac{2}{4} = 300\\text{ K}$ (hoàn toàn chính xác). Nhận xét thú vị: $T_2 = T_4 = 600\\text{ K}$ nên trạng thái (2) và (4) nằm trên cùng một đường đẳng nhiệt."
      }
    }
  ]
};
