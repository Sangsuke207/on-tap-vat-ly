/**
 * Đề 17 – Ôn tập CKI Vật lý 12
 * Nguồn: Trường THPT Quang Trung – Đề Tham Khảo 04 (Năm học 2026–2027)
 */
window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-17"] = {
  id: "ly12-de-17",
  grade: 12,
  title: "Đề 17 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: THPT Quang Trung – Đề Tham Khảo 04",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$, hằng số khí lí tưởng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$, hằng số Boltzmann $k = 1{,}38 \\cdot 10^{-23}\\text{ J/K}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Khi mở tủ đông, hơi nước trong không khí có thể tạo thành lớp tuyết bám trực tiếp trên bề mặt rất lạnh. Quá trình khí chuyển trực tiếp thành rắn gọi là",
      options: [
        { key: "A", text: "ngưng kết." },
        { key: "B", text: "thăng hoa." },
        { key: "C", text: "bay hơi." },
        { key: "D", text: "nóng chảy." }
      ],
      answer: "A",
      explanation: {
        summary: "Hơi nước (thể khí) chuyển trực tiếp thành lớp tuyết (thể rắn) mà không qua thể lỏng.",
        steps: "Các quá trình chuyển thể trực tiếp giữa rắn và khí:<br>• Rắn $\\rightarrow$ Khí: <strong>thăng hoa</strong>.<br>• Khí $\\rightarrow$ Rắn: <strong>ngưng kết</strong> (đôi khi còn gọi là lắng đọng).",
        analysis: "Chọn <strong>A</strong>. Lưu ý tránh nhầm lẫn giữa <em>thăng hoa</em> (rắn sang khí) và <em>ngưng kết</em> (khí sang rắn)."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Khi đun nóng nước trong cốc bằng bếp, nội năng của nước tăng chủ yếu do",
      options: [
        { key: "A", text: "truyền nhiệt." },
        { key: "B", text: "thực hiện công cơ học lên nước." },
        { key: "C", text: "nước giảm khối lượng." },
        { key: "D", text: "nước tăng áp suất." }
      ],
      answer: "A",
      explanation: {
        summary: "Đun nóng nước trên bếp làm nhiệt độ nước tăng lên nhờ năng lượng nhiệt truyền từ ngọn lửa/mâm nhiệt qua đáy cốc vào nước.",
        steps: "Có hai cách làm thay đổi nội năng của một hệ: thực hiện công ($A$) và truyền nhiệt ($Q$). Khi đun nước bằng bếp, không có ngoại lực nén cơ học đáng kể lên nước; nước nhận nhiệt lượng $Q > 0$ nên nội năng tăng chủ yếu do <strong>truyền nhiệt</strong>.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí trải qua hai giai đoạn. Giai đoạn đầu khí nhận $500\\text{ J}$ nhiệt lượng và thực hiện công $250\\text{ J}$; giai đoạn sau khí nhận công $100\\text{ J}$ và tỏa $450\\text{ J}$ nhiệt lượng. Độ lớn độ biến thiên nội năng của khí sau cả hai giai đoạn là",
      options: [
        { key: "A", text: "$600\\text{ J}$." },
        { key: "B", text: "$100\\text{ J}$." },
        { key: "C", text: "$250\\text{ J}$." },
        { key: "D", text: "$350\\text{ J}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Áp dụng định luật I nhiệt động lực học $\\Delta U = Q + A$ cho từng giai đoạn theo đúng quy ước dấu.",
        steps: "• Giai đoạn 1: Nhận nhiệt $Q_1 = +500\\text{ J}$, thực hiện công $A_1 = -250\\text{ J} \\Rightarrow \\Delta U_1 = 500 - 250 = +250\\text{ J}$.<br>• Giai đoạn 2: Nhận công $A_2 = +100\\text{ J}$, tỏa nhiệt $Q_2 = -450\\text{ J} \\Rightarrow \\Delta U_2 = -450 + 100 = -350\\text{ J}$.<br>• Tổng cả hai giai đoạn: $\\Delta U = \\Delta U_1 + \\Delta U_2 = 250 + (-350) = -100\\text{ J}$.<br>• Độ lớn độ biến thiên nội năng: $|\\Delta U| = 100\\text{ J}$.",
        analysis: "Chọn <strong>B</strong>. Chú ý dấu của $Q$ và $A$: hệ <em>nhận</em> mang dấu dương ($+$), hệ <em>tỏa nhiệt</em> hoặc <em>thực hiện công</em> mang dấu âm ($-$). Nội năng giảm $100\\text{ J}$ nên độ lớn biến thiên là $100\\text{ J}$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Một độ chia trên thang Celsius có độ lớn bằng",
      options: [
        { key: "A", text: "$273$ độ chia trên thang Kelvin." },
        { key: "B", text: "$1/100$ độ chia trên thang Kelvin." },
        { key: "C", text: "một độ chia trên thang Kelvin." },
        { key: "D", text: "$1/273$ độ chia trên thang Kelvin." }
      ],
      answer: "C",
      explanation: {
        summary: "Liên hệ giữa nhiệt độ thang Kelvin và thang Celsius là $T(\\text{K}) = t(^\\circ\\text{C}) + 273{,}15$ (gần đúng $+ 273$).",
        steps: "Xét độ chênh lệch nhiệt độ giữa hai trạng thái: $\\Delta T = T_2 - T_1 = (t_2 + 273) - (t_1 + 273) = t_2 - t_1 = \\Delta t$. Do đó, độ lớn của $1^\\circ\\text{C}$ đúng bằng $1\\text{ K}$.",
        analysis: "Chọn <strong>C</strong>. Bẫy thường gặp: nhầm giữa <em>giá trị nhiệt độ</em> ($0^\\circ\\text{C} \\approx 273\\text{ K}$) với <em>độ lớn một độ chia</em> ($\\Delta t = 1^\\circ\\text{C} \\Leftrightarrow \\Delta T = 1\\text{ K}$)."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Hai chất rắn có cùng khối lượng ở nhiệt độ nóng chảy. Nhiệt nóng chảy riêng của chất X gấp $2$ lần chất Y. Cung cấp cùng nhiệt lượng đủ để Y nóng chảy hoàn toàn. Khối lượng X nóng chảy bằng",
      options: [
        { key: "A", text: "hai lần khối lượng Y." },
        { key: "B", text: "khối lượng Y." },
        { key: "C", text: "một phần tư khối lượng Y." },
        { key: "D", text: "một nửa khối lượng Y." }
      ],
      answer: "D",
      explanation: {
        summary: "Cho $\\lambda_X = 2\\lambda_Y$, cung cấp cùng nhiệt lượng $Q$ đủ làm nóng chảy hoàn toàn khối lượng $m_Y$ của chất Y.",
        steps: "Ta có $Q = m_Y \\lambda_Y = m_X \\lambda_X \\Rightarrow m_X = m_Y \\cdot \\frac{\\lambda_Y}{\\lambda_X} = m_Y \\cdot \\frac{1}{2} = \\frac{m_Y}{2}$.",
        analysis: "Chọn <strong>D</strong>. Với cùng nhiệt lượng $Q$, khối lượng chất nóng chảy tỉ lệ nghịch với nhiệt nóng chảy riêng $\\lambda$."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Chất khí có thể dễ dàng bị nén vì",
      options: [
        { key: "A", text: "các phân tử không có khối lượng." },
        { key: "B", text: "các phân tử không chuyển động." },
        { key: "C", text: "khoảng cách giữa các phân tử lớn." },
        { key: "D", text: "kích thước phân tử giảm mạnh khi nén." }
      ],
      answer: "C",
      explanation: {
        summary: "Dựa vào mô hình cấu tạo chất ở thể khí.",
        steps: "Ở thể khí, khoảng cách giữa các phân tử rất lớn so với kích thước của chúng nên lực liên kết giữa các phân tử rất yếu và còn nhiều khoảng trống giữa các phân tử, do đó chất khí dễ dàng bị nén.",
        analysis: "Chọn <strong>C</strong>. Kích thước bản thân mỗi phân tử không đổi khi nén; ta chỉ thu hẹp khoảng cách giữa chúng."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Trong mô hình khí lí tưởng, tổng thể tích của các phân tử so với thể tích bình chứa được coi là",
      options: [
        { key: "A", text: "bằng thể tích bình." },
        { key: "B", text: "không đáng kể." },
        { key: "C", text: "lớn hơn thể tích bình." },
        { key: "D", text: "luôn chiếm một nửa thể tích bình." }
      ],
      answer: "B",
      explanation: {
        summary: "Hai giả thiết cơ bản của mô hình khí lí tưởng về kích thước và tương tác phân tử.",
        steps: "Trong mô hình khí lí tưởng, các phân tử được coi là chất điểm (kích thước rất nhỏ) nên tổng thể tích riêng của các phân tử là <strong>không đáng kể</strong> so với thể tích bình chứa.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Đồ thị $p$ theo $1/V$ của một lượng khí lí tưởng trong quá trình đẳng nhiệt là",
      options: [
        { key: "A", text: "nhánh hypebol." },
        { key: "B", text: "đường thẳng song song với trục $p$." },
        { key: "C", text: "đường thẳng có phần kéo dài qua gốc $O$." },
        { key: "D", text: "đường thẳng song song với trục $1/V$." }
      ],
      answer: "C",
      explanation: {
        summary: "Theo định luật Boyle, ở nhiệt độ không đổi $pV = \\text{hằng số}$.",
        steps: "Viết lại phương trình: $p = \\text{const} \\cdot \\left(\\frac{1}{V}\\right)$. Đây là hàm bậc nhất dạng $y = ax$ với $x = 1/V > 0$, nên đồ thị $p$ theo $1/V$ là một <strong>đường thẳng có phần kéo dài đi qua gốc tọa độ $O$</strong>.",
        analysis: "Chọn <strong>C</strong>. Đừng nhầm với đồ thị $p - V$ (là nhánh hypebol)."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Trong quá trình đẳng áp, thể tích của một lượng khí lí tưởng xác định tỉ lệ thuận với",
      options: [
        { key: "A", text: "nhiệt độ Celsius." },
        { key: "B", text: "bình phương nhiệt độ tuyệt đối." },
        { key: "C", text: "nghịch đảo nhiệt độ tuyệt đối." },
        { key: "D", text: "nhiệt độ tuyệt đối." }
      ],
      answer: "D",
      explanation: {
        summary: "Nội dung định luật Charles cho quá trình đẳng áp.",
        steps: "Trong quá trình đẳng áp của một lượng khí xác định, $\\frac{V}{T} = \\text{hằng số} \\Rightarrow V \\propto T$, tức thể tích tỉ lệ thuận với <strong>nhiệt độ tuyệt đối</strong> (tính bằng Kelvin).",
        analysis: "Chọn <strong>D</strong>. Lưu ý thể tích KHÔNG tỉ lệ thuận với nhiệt độ Celsius $t(^\\circ\\text{C})$ mà chỉ có quan hệ bậc nhất $V = V_0(1 + \\alpha t)$."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một xi-lanh tiết diện đều chứa lượng khí lí tưởng xác định. Pit-tông chuyển động không ma sát, áp suất khí không đổi. Khi nhiệt độ tăng từ $280\\text{ K}$ lên $350\\text{ K}$, chiều dài cột khí",
      options: [
        { key: "A", text: "tăng $25\\%$." },
        { key: "B", text: "tăng $70\\%$." },
        { key: "C", text: "giảm $20\\%$." },
        { key: "D", text: "tăng $20\\%$." }
      ],
      answer: "A",
      explanation: {
        summary: "Quá trình đẳng áp ($p = \\text{const}$), tiết diện $S$ đều nên thể tích $V = S \\cdot l$ tỉ lệ thuận với chiều dài cột khí $l$.",
        steps: "Theo định luật Charles: $\\frac{V_2}{V_1} = \\frac{l_2}{l_1} = \\frac{T_2}{T_1} = \\frac{350}{280} = 1{,}25$.<br>Phần trăm tăng chiều dài: $\\frac{l_2 - l_1}{l_1} \\cdot 100\\% = (1{,}25 - 1) \\cdot 100\\% = 25\\%$.",
        analysis: "Chọn <strong>A</strong>. Nhiệt độ tăng $70\\text{ K}$ so với $280\\text{ K}$ tương ứng tăng $70/280 = 25\\%$."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Các thông số trạng thái của một lượng khí lí tưởng xác định là",
      options: [
        { key: "A", text: "khối lượng, nhiệt lượng, công." },
        { key: "B", text: "áp suất, công, nội năng." },
        { key: "C", text: "thể tích, khối lượng riêng, nhiệt lượng." },
        { key: "D", text: "áp suất, thể tích, nhiệt độ." }
      ],
      answer: "D",
      explanation: {
        summary: "Trạng thái của một lượng khí lí tưởng xác định được đặc trưng bởi bộ ba thông số trạng thái.",
        steps: "Ba thông số trạng thái cơ bản của một khối khí xác định gồm: <strong>áp suất ($p$), thể tích ($V$) và nhiệt độ tuyệt đối ($T$)</strong>. Công và nhiệt lượng là các đại lượng quá trình, không phải thông số trạng thái.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình cứng thể tích $5\\text{ lít}$ chứa khí oxygen ở $300\\text{ K}$, áp suất $199{,}44\\text{ kPa}$. Bơm thêm $3{,}2\\text{ g}$ oxygen vào bình rồi làm nóng đến $450\\text{ K}$. Biết $M = 32\\text{ g/mol}$, $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Áp suất cuối là",
      options: [
        { key: "A", text: "$299{,}16\\text{ kPa}$." },
        { key: "B", text: "$373{,}95\\text{ kPa}$." },
        { key: "C", text: "$224{,}37\\text{ kPa}$." },
        { key: "D", text: "$448{,}74\\text{ kPa}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Bình cứng ($V = 5\\text{ lít} = 5\\cdot 10^{-3}\\text{ m}^3$ không đổi), có bơm thêm khí nên số mol thay đổi. Áp dụng phương trình Clapeyron $pV = nRT$.",
        steps: "• Số mol oxygen ban đầu: $n_1 = \\frac{p_1 V}{R T_1} = \\frac{199{,}44\\cdot 10^3 \\cdot 5\\cdot 10^{-3}}{8{,}31 \\cdot 300} = \\frac{997{,}2}{2493} = 0{,}4\\text{ mol}$.<br>• Số mol bơm thêm: $\\Delta n = \\frac{\\Delta m}{M} = \\frac{3{,}2}{32} = 0{,}1\\text{ mol}$.<br>• Tổng số mol lúc sau: $n_2 = n_1 + \\Delta n = 0{,}4 + 0{,}1 = 0{,}5\\text{ mol}$.<br>• Áp suất cuối ở $T_2 = 450\\text{ K}$: $p_2 = \\frac{n_2 R T_2}{V} = \\frac{0{,}5 \\cdot 8{,}31 \\cdot 450}{5\\cdot 10^{-3}} = 373\\,950\\text{ Pa} = 373{,}95\\text{ kPa}$.",
        analysis: "Chọn <strong>B</strong>. Có thể kiểm tra nhanh bằng tỉ lệ: $p_2 = p_1 \\cdot \\frac{n_2}{n_1} \\cdot \\frac{T_2}{T_1} = 199{,}44 \\cdot \\frac{0{,}5}{0{,}4} \\cdot \\frac{450}{300} = 373{,}95\\text{ kPa}$. Sai lầm hay gặp là quên đổi $5\\text{ lít} = 5\\cdot 10^{-3}\\text{ m}^3$ hoặc quên cộng thêm số mol $\\Delta n$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Trong thí nghiệm khảo sát định luật Boyle, lượng khí lí tưởng xác định trong xi-lanh được giữ ở nhiệt độ không đổi. Khi thể tích bằng $50\\text{ cm}^3$, áp suất tuyệt đối bằng $120\\text{ kPa}$.",
      statements: [
        {
          key: "a",
          text: "Khi đo ở nhiệt độ không đổi, tích $pV$ của lượng khí là hằng số.",
          answer: true,
          explanation: "Đúng theo định luật Boyle: $p_1 V_1 = p_2 V_2 = 120 \\cdot 50 = 6\\,000\\text{ kPa}\\cdot\\text{cm}^3$."
        },
        {
          key: "b",
          text: "Đồ thị $V$ theo $1/p$ là một nhánh hypebol.",
          answer: false,
          explanation: "Sai. Vì $V = \\text{const}\\cdot(1/p)$ nên đồ thị $V$ theo $1/p$ là đường thẳng có phần kéo dài đi qua gốc tọa độ $O$."
        },
        {
          key: "c",
          text: "Khi áp suất bằng $200\\text{ kPa}$, thể tích khí là $40\\text{ cm}^3$.",
          answer: false,
          explanation: "Sai. $V = \\frac{p_1 V_1}{p} = \\frac{120 \\cdot 50}{200} = 30\\text{ cm}^3 \\ne 40\\text{ cm}^3$."
        },
        {
          key: "d",
          text: "Nếu nén khí làm thể tích giảm $40\\%$ so với ban đầu, sau đó nén tiếp làm thể tích giảm $25\\%$ so với lần nén thứ nhất, áp suất cuối xấp xỉ $266{,}67\\text{ kPa}$.",
          answer: true,
          explanation: "Đúng. $V' = 0{,}6 V_1 = 30\\text{ cm}^3$; $V'' = 0{,}75 V' = 22{,}5\\text{ cm}^3 \\Rightarrow p'' = \\frac{6000}{22{,}5} = \\frac{800}{3} \\approx 266{,}67\\text{ kPa}$."
        }
      ],
      explanation: {
        summary: "Quá trình đẳng nhiệt của lượng khí lí tưởng xác định có $p_1 V_1 = 120 \\cdot 50 = 6\\,000\\text{ kPa}\\cdot\\text{cm}^3$.",
        steps: "• Ý a) Đúng vì $T = \\text{const} \\Rightarrow pV = \\text{const}$.<br>• Ý b) Sai vì $V$ tỉ lệ thuận với $1/p$, đồ thị là đường thẳng kéo dài qua gốc $O$.<br>• Ý c) Sai vì $V_2 = \\frac{6\\,000}{200} = 30\\text{ cm}^3$.<br>• Ý d) Nén lần 1 giảm $40\\%$: $V' = (1 - 0{,}4)V_1 = 0{,}6 \\cdot 50 = 30\\text{ cm}^3$. Nén lần 2 giảm $25\\%$ <em>so với lần 1</em>: $V'' = (1 - 0{,}25)V' = 0{,}75 \\cdot 30 = 22{,}5\\text{ cm}^3$. Áp suất cuối: $p'' = \\frac{p_1 V_1}{V''} = \\frac{6\\,000}{22{,}5} = \\frac{800}{3} \\approx 266{,}67\\text{ kPa}$ $\\Rightarrow$ Đúng.",
        analysis: "Đáp án: <strong>a) Đúng – b) Sai – c) Sai – d) Đúng</strong>. Bẫy ở ý d): hai lần giảm phần trăm liên tiếp là nhân hệ số $0{,}6 \\times 0{,}75 = 0{,}45$, KHÔNG phải trừ cộng $1 - 0{,}4 - 0{,}25 = 0{,}35$!"
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình cứng $4\\text{ lít}$ chứa khí lí tưởng có $4\\cdot 10^{22}$ phân tử ở nhiệt độ $300\\text{ K}$. Lấy $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$.",
      statements: [
        {
          key: "a",
          text: "Ở nhiệt độ không đổi, áp suất tỉ lệ nghịch với mật độ phân tử.",
          answer: false,
          explanation: "Sai. Theo $p = \\mu k T$, khi $T$ không đổi thì áp suất tỉ lệ thuận với mật độ phân tử $\\mu$."
        },
        {
          key: "b",
          text: "Động năng tịnh tiến trung bình của phân tử khí tỉ lệ thuận với nhiệt độ tuyệt đối.",
          answer: true,
          explanation: "Đúng, vì $E_\\text{đ} = \\frac{3}{2} k T$."
        },
        {
          key: "c",
          text: "Mật độ phân tử trong bình bằng $10^{25}\\text{ m}^{-3}$.",
          answer: true,
          explanation: "Đúng. $\\mu_1 = \\frac{N_1}{V} = \\frac{4\\cdot 10^{22}}{4\\cdot 10^{-3}} = 10^{25}\\text{ m}^{-3}$."
        },
        {
          key: "d",
          text: "Nếu đưa thêm $2\\cdot 10^{22}$ phân tử khí cùng loại vào bình rồi hạ nhiệt độ xuống $240\\text{ K}$, áp suất tăng $50\\%$ so với ban đầu.",
          answer: false,
          explanation: "Sai. $N_2 = 6\\cdot 10^{22} = 1{,}5 N_1$ và $T_2 = 240\\text{ K} = 0{,}8 T_1 \\Rightarrow \\frac{p_2}{p_1} = 1{,}5 \\cdot 0{,}8 = 1{,}2$, tức áp suất chỉ tăng $20\\%$."
        }
      ],
      explanation: {
        summary: "Sử dụng công thức áp suất theo mật độ phân tử $p = \\mu k T$ với $\\mu = \\frac{N}{V}$ và động năng tịnh tiến trung bình $E_\\text{đ} = \\frac{3}{2} k T$.",
        steps: "• Ý a) Sai vì $p = \\mu k T \\Rightarrow p \\propto \\mu$ khi $T$ không đổi.<br>• Ý b) Đúng vì $E_\\text{đ} = \\frac{3}{2} k T$ tỉ lệ thuận với $T$.<br>• Ý c) Đổi $V = 4\\text{ lít} = 4\\cdot 10^{-3}\\text{ m}^3 \\Rightarrow \\mu_1 = \\frac{4\\cdot 10^{22}}{4\\cdot 10^{-3}} = 10^{25}\\text{ m}^{-3}$ $\\Rightarrow$ Đúng.<br>• Ý d) Khi thêm $2\\cdot 10^{22}$ phân tử, $N_2 = 4\\cdot 10^{22} + 2\\cdot 10^{22} = 6\\cdot 10^{22}$ phân tử. Vì $V$ không đổi: $\\frac{p_2}{p_1} = \\frac{N_2 T_2}{N_1 T_1} = \\frac{6\\cdot 10^{22}}{4\\cdot 10^{22}} \\cdot \\frac{240}{300} = 1{,}5 \\cdot 0{,}8 = 1{,}2$. Áp suất tăng $20\\%$ (chứ không phải $50\\%$) $\\Rightarrow$ Sai.",
        analysis: "Đáp án: <strong>a) Sai – b) Đúng – c) Đúng – d) Sai</strong>. Ý d) kiểm tra việc kết hợp đồng thời hai biến đổi: số phân tử tăng $50\\%$ nhưng nhiệt độ giảm $20\\%$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một nhiệt kế Celsius bị sai lệch, chỉ $2^\\circ\\text{C}$ trong nước đá đang tan và $102^\\circ\\text{C}$ trong hơi nước đang sôi ở áp suất chuẩn. Thang chia tuyến tính. Khi nhiệt kế chỉ $32^\\circ\\text{C}$, nhiệt độ thực của vật là bao nhiêu $\\text{K}$? Lấy $T = t + 273$.",
      answer: 303,
      tolerance: 0.5,
      displayAnswer: "303",
      unit: "K",
      explanation: {
        summary: "Nhiệt kế tuyến tính bị dịch điểm $0$: chỉ $2^\\circ\\text{C}$ ứng với $0^\\circ\\text{C}$ thực và $102^\\circ\\text{C}$ ứng với $100^\\circ\\text{C}$ thực.",
        steps: "Do thang chia tuyến tính, ta lập tỉ số khoảng chia:<br>$$\\frac{t_\\text{đo} - 2}{102 - 2} = \\frac{t_\\text{thực} - 0}{100 - 0} \\Rightarrow \\frac{32 - 2}{100} = \\frac{t_\\text{thực}}{100} \\Rightarrow t_\\text{thực} = 30^\\circ\\text{C}$$<br>Đổi sang thang Kelvin:<br>$$T = t_\\text{thực} + 273 = 30 + 273 = 303\\text{ K}$$",
        analysis: "Đáp số: <strong>303</strong>. Đọc thật kỹ đơn vị đề hỏi là <strong>K</strong> (không phải $^\\circ\\text{C}$)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một thiết bị làm hóa hơi $150\\text{ g}$ nước đang sôi ở $100^\\circ\\text{C}$ trong $6\\text{ phút}$. Công suất điện là $1\\,200\\text{ W}$. Lấy $L = 2{,}304\\cdot 10^6\\text{ J/kg}$. Hiệu suất truyền năng lượng cho sự hóa hơi là bao nhiêu phần trăm?",
      answer: 80,
      tolerance: 0.5,
      displayAnswer: "80",
      unit: "%",
      explanation: {
        summary: "Nước đã ở sẵn $100^\\circ\\text{C}$ nên toàn bộ nhiệt lượng có ích chỉ dùng để hóa hơi $m = 0{,}15\\text{ kg}$ nước.",
        steps: "• Nhiệt lượng có ích: $Q_i = m L = 0{,}15 \\cdot 2{,}304\\cdot 10^6 = 345\\,600\\text{ J}$.<br>• Điện năng tiêu thụ trong $t = 6\\text{ phút} = 360\\text{ s}$: $A = P t = 1\\,200 \\cdot 360 = 432\\,000\\text{ J}$.<br>• Hiệu suất: $H = \\frac{Q_i}{A} \\cdot 100\\% = \\frac{345\\,600}{432\\,000} \\cdot 100\\% = 80\\%$.",
        analysis: "Đáp số: <strong>80</strong>. Lưu ý đổi đơn vị $150\\text{ g} = 0{,}15\\text{ kg}$ và $6\\text{ phút} = 360\\text{ s}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Cột khí lí tưởng trong một ống có tiết diện đều dài $18\\text{ cm}$ ở $27^\\circ\\text{C}$. Đun nóng đẳng áp đến $127^\\circ\\text{C}$. Chiều dài cột khí tăng thêm bao nhiêu $\\text{cm}$? Lấy $T = t + 273$.",
      answer: 6,
      tolerance: 0.1,
      displayAnswer: "6",
      unit: "cm",
      explanation: {
        summary: "Quá trình đẳng áp với ống tiết diện đều nên chiều dài $l$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$.",
        steps: "• Đổi nhiệt độ: $T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 127 + 273 = 400\\text{ K}$.<br>• Theo định luật Charles: $\\frac{l_2}{l_1} = \\frac{T_2}{T_1} \\Rightarrow l_2 = 18 \\cdot \\frac{400}{300} = 24\\text{ cm}$.<br>• Độ tăng chiều dài cột khí: $\\Delta l = l_2 - l_1 = 24 - 18 = 6\\text{ cm}$.",
        analysis: "Đáp số: <strong>6</strong>. Bẫy thường gặp: điền nhầm $24\\text{ cm}$ (chiều dài cuối) thay vì $6\\text{ cm}$ (chiều dài <em>tăng thêm</em>)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một bình cứng kín chứa khí lí tưởng. Khi nhiệt độ lần lượt là $300\\text{ K}$ và $360\\text{ K}$, áp suất tuyệt đối tăng thêm $30\\text{ kPa}$. Muốn áp suất bằng $225\\text{ kPa}$, cần đưa khí đến nhiệt độ bao nhiêu $\\text{K}$?",
      answer: 450,
      tolerance: 1,
      displayAnswer: "450",
      unit: "K",
      explanation: {
        summary: "Bình cứng kín nên thể tích và lượng khí không đổi (quá trình đẳng tích): $\\frac{p}{T} = \\text{hằng số}$.",
        steps: "• Áp dụng tính chất dãy tỉ số bằng nhau cho quá trình đẳng tích:<br>$$\\frac{p_1}{T_1} = \\frac{p_2}{T_2} = \\frac{p_2 - p_1}{T_2 - T_1} = \\frac{30}{360 - 300} = 0{,}5\\text{ kPa/K}$$<br>(Suy ra $p_1 = 150\\text{ kPa}$, $p_2 = 180\\text{ kPa}$).<br>• Khi $p_3 = 225\\text{ kPa}$: $T_3 = \\frac{p_3}{0{,}5} = \\frac{225}{0{,}5} = 450\\text{ K}$.",
        analysis: "Đáp số: <strong>450</strong>. Dùng tỉ số $\\frac{\\Delta p}{\\Delta T} = \\frac{p}{T}$ giúp giải cực nhanh mà không cần tìm ẩn trung gian."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Tính nhiệt lượng ($\\text{kJ}$) cần cung cấp để làm nóng chảy hoàn toàn $180\\text{ g}$ thiếc đang ở nhiệt độ nóng chảy. Biết $\\lambda = 6{,}0\\cdot 10^4\\text{ J/kg}$. Bỏ qua hao phí.",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt lượng cần cung cấp $Q$",
          answer: 10.8,
          tolerance: 0.1,
          displayAnswer: "10,8",
          unit: "kJ",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Thiếc đã ở sẵn nhiệt độ nóng chảy nên chỉ cần cung cấp nhiệt lượng nóng chảy $Q = m\\lambda$.",
        steps: "• Đổi đơn vị: $m = 180\\text{ g} = 0{,}18\\text{ kg}$.<br>• Nhiệt lượng cần cung cấp: $Q = m \\lambda = 0{,}18 \\cdot 6{,}0\\cdot 10^4 = 10\\,800\\text{ J} = 10{,}8\\text{ kJ}$.",
        analysis: "Đáp số: <strong>10,8 kJ</strong>. Chú ý đổi từ $\\text{J}$ sang $\\text{kJ}$ (chia cho $1\\,000$)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí lí tưởng xác định có $p_1 = 90\\text{ kPa}$, $V_1 = 4\\text{ lít}$, $T_1 = 270\\text{ K}$.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "a) Khi nén khí tới $V_2 = 3\\text{ lít}$ và $T_2 = 360\\text{ K}$, áp suất $p_2$ bằng bao nhiêu?",
          answer: 160,
          tolerance: 0.5,
          displayAnswer: "160",
          unit: "kPa",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2b",
          label: "b) Khi khí ở trạng thái (3) có áp suất $120\\text{ kPa}$ và thể tích $5\\text{ lít}$, nhiệt độ $T_3$ bằng bao nhiêu?",
          answer: 450,
          tolerance: 1,
          displayAnswer: "450",
          unit: "K",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2c",
          label: "c) [Luyện thêm] Khối lượng riêng ở trạng thái (3) bằng bao nhiêu lần ở trạng thái (1) ($\\rho_3/\\rho_1$)?",
          answer: 0.8,
          tolerance: 0.02,
          displayAnswer: "0,8",
          unit: "lần",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-2d",
          label: "d) [Luyện thêm] Từ trạng thái (3), làm lạnh đẳng tích tới $300\\text{ K}$. Tính áp suất cuối $p_4$.",
          answer: 80,
          tolerance: 0.5,
          displayAnswer: "80",
          unit: "kPa",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Áp dụng phương trình trạng thái khí lí tưởng $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} = \\frac{p_3 V_3}{T_3}$ và công thức khối lượng riêng $\\rho = \\frac{m}{V}$.",
        steps: "• <strong>a)</strong> $p_2 = p_1 \\cdot \\frac{V_1}{V_2} \\cdot \\frac{T_2}{T_1} = 90 \\cdot \\frac{4}{3} \\cdot \\frac{360}{270} = 160\\text{ kPa}$.<br>• <strong>b)</strong> $T_3 = T_1 \\cdot \\frac{p_3 V_3}{p_1 V_1} = 270 \\cdot \\frac{120 \\cdot 5}{90 \\cdot 4} = 270 \\cdot \\frac{5}{3} = 450\\text{ K}$.<br>• <strong>c) [Luyện thêm]</strong> Khối lượng khí không đổi nên $\\frac{\\rho_3}{\\rho_1} = \\frac{V_1}{V_3} = \\frac{4}{5} = 0{,}8$.<br>• <strong>d) [Luyện thêm]</strong> Quá trình đẳng tích từ trạng thái (3) ($p_3 = 120\\text{ kPa}$, $T_3 = 450\\text{ K}$) tới $T_4 = 300\\text{ K}$: $p_4 = p_3 \\cdot \\frac{T_4}{T_3} = 120 \\cdot \\frac{300}{450} = 80\\text{ kPa}$.",
        analysis: "Ở ý c), không cần dùng công thức dài dòng theo $p, T$ vì thể tích $V_1 = 4\\text{ lít}$ và $V_3 = 5\\text{ lít}$ đã biết trực tiếp, suy ngay ra $\\rho_3/\\rho_1 = V_1/V_3 = 0{,}8$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định thực hiện chu trình trên đồ thị $p - V$ như hình vẽ. Biết $T_1 = 320\\text{ K}$. Đoạn $(1) \\to (2)$ là đường đẳng nhiệt.",
      svg: "<svg viewBox='0 0 420 260' xmlns='http://www.w3.org/2000/svg' style='max-width:420px;width:100%;height:auto;display:block;margin:0 auto;font-family:system-ui,sans-serif;'><defs><marker id='ax17' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/></marker><marker id='ar17' viewBox='0 0 10 10' refX='7' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1d4ed8'/></marker></defs><rect width='420' height='260' fill='#ffffff' rx='8'/><line x1='70' y1='220' x2='375' y2='220' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ax17)'/><line x1='70' y1='220' x2='70' y2='25' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ax17)'/><text x='382' y='224' font-size='13' font-weight='600' fill='#1e293b'>V (lít)</text><text x='78' y='26' font-size='13' font-weight='600' fill='#1e293b'>p (kPa)</text><text x='66' y='237' font-size='12' text-anchor='middle' fill='#334155'>0</text><line x1='180' y1='65' x2='180' y2='220' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='310' y1='145' x2='310' y2='220' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='145' x2='310' y2='145' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><text x='180' y='237' font-size='12' text-anchor='middle' fill='#334155'>2</text><text x='310' y='237' font-size='12' text-anchor='middle' fill='#334155'>4</text><text x='62' y='149' font-size='12' text-anchor='end' fill='#334155'>150</text><path d='M 310 145 Q 235 122 180 65' fill='none' stroke='#1d4ed8' stroke-width='2.6'/><path d='M 248 119 L 236 112' fill='none' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar17)'/><line x1='180' y1='65' x2='310' y2='65' stroke='#1d4ed8' stroke-width='2.6'/><line x1='240' y1='65' x2='254' y2='65' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar17)'/><line x1='310' y1='65' x2='310' y2='145' stroke='#1d4ed8' stroke-width='2.6'/><line x1='310' y1='100' x2='310' y2='114' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar17)'/><circle cx='310' cy='145' r='4.2' fill='#1d4ed8'/><circle cx='180' cy='65' r='4.2' fill='#1d4ed8'/><circle cx='310' cy='65' r='4.2' fill='#1d4ed8'/><text x='320' y='158' font-size='13' font-weight='700' fill='#0f172a'>(1)</text><text x='166' y='52' font-size='13' font-weight='700' fill='#0f172a'>(2)</text><text x='318' y='54' font-size='13' font-weight='700' fill='#0f172a'>(3)</text></svg>",
      subQuestions: [
        {
          id: "p4-3a1",
          label: "a1) Tính áp suất ở trạng thái (2) ($p_2$)",
          answer: 300,
          tolerance: 1,
          displayAnswer: "300",
          unit: "kPa",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3a2",
          label: "a2) Tính nhiệt độ ở trạng thái (3) ($T_3$)",
          answer: 640,
          tolerance: 2,
          displayAnswer: "640",
          unit: "K",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3b1",
          label: "b1) Tính áp suất tại điểm M trên đoạn $(1) \\to (2)$ có thể tích $3\\text{ lít}$ ($p_M$)",
          answer: 200,
          tolerance: 1,
          displayAnswer: "200",
          unit: "kPa",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3b2",
          label: "b2) Tính độ tăng áp suất từ (1) đến M ($\\Delta p = p_M - p_1$)",
          answer: 50,
          tolerance: 0.5,
          displayAnswer: "50",
          unit: "kPa",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "c) [Luyện thêm] Tính công do khí thực hiện trong quá trình $(2) \\to (3)$",
          answer: 600,
          tolerance: 2,
          displayAnswer: "600",
          unit: "J",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-3d",
          label: "d) [Luyện thêm] Trong quá trình $(3) \\to (1)$, nhiệt độ giảm bao nhiêu $\\text{K}$?",
          answer: 320,
          tolerance: 1,
          displayAnswer: "320",
          unit: "K",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $p - V$: (1) có $V_1 = 4\\text{ lít}$, $p_1 = 150\\text{ kPa}$, $T_1 = 320\\text{ K}$. $(1)\\to(2)$ nén đẳng nhiệt về $V_2 = 2\\text{ lít}$; $(2)\\to(3)$ dãn nở đẳng áp tới $V_3 = 4\\text{ lít}$; $(3)\\to(1)$ làm lạnh đẳng tích về $p_1 = 150\\text{ kPa}$.",
        steps: "• <strong>a1)</strong> Quá trình $(1)\\to(2)$ đẳng nhiệt: $p_2 = p_1 \\frac{V_1}{V_2} = 150 \\cdot \\frac{4}{2} = 300\\text{ kPa}$.<br>• <strong>a2)</strong> Quá trình $(2)\\to(3)$ đẳng áp ($p_3 = p_2 = 300\\text{ kPa}$, $T_2 = T_1 = 320\\text{ K}$): $T_3 = T_2 \\frac{V_3}{V_2} = 320 \\cdot \\frac{4}{2} = 640\\text{ K}$.<br>• <strong>b1)</strong> Điểm M nằm trên đường đẳng nhiệt $(1)\\to(2)$ có $V_M = 3\\text{ lít}$: $p_M = \\frac{p_1 V_1}{V_M} = \\frac{150 \\cdot 4}{3} = 200\\text{ kPa}$.<br>• <strong>b2)</strong> Độ tăng áp suất: $\\Delta p = p_M - p_1 = 200 - 150 = 50\\text{ kPa}$.<br>• <strong>c) [Luyện thêm]</strong> Quá trình $(2)\\to(3)$ là dãn nở đẳng áp ở $p_2 = 300\\text{ kPa} = 3\\cdot 10^5\\text{ Pa}$, $\\Delta V = 4 - 2 = 2\\text{ lít} = 2\\cdot 10^{-3}\\text{ m}^3$: $A' = p_2 \\Delta V = 3\\cdot 10^5 \\cdot 2\\cdot 10^{-3} = 600\\text{ J}$.<br>• <strong>d) [Luyện thêm]</strong> Từ (3) về (1), nhiệt độ giảm: $\\Delta T_\\text{giảm} = T_3 - T_1 = 640 - 320 = 320\\text{ K}$.",
        analysis: "Lưu ý ở ý c) phải đổi đơn vị về chuẩn SI ($1\\text{ kPa} = 10^3\\text{ Pa}$, $1\\text{ lít} = 10^{-3}\\text{ m}^3$) để công ra đơn vị $\\text{J}$ (mẹo nhanh: $1\\text{ kPa}\\cdot\\text{lít} = 1\\text{ J}$)."
      }
    }
  ]
};
