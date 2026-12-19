/**
 * Đề 19 – Ôn tập CKI Vật lý 12
 * Nguồn: Trường THPT Quang Trung – Đề Tham Khảo 03 (Năm học 2026–2027)
 */
window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-19"] = {
  id: "ly12-de-19",
  grade: 12,
  title: "Đề 19 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: THPT Quang Trung – Đề Tham Khảo 03",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$, hằng số khí lí tưởng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$, hằng số Boltzmann $k = 1{,}38 \\cdot 10^{-23}\\text{ J/K}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Vì sao chất rắn kết tinh có hình dạng xác định?",
      options: [
        { key: "A", text: "Các phân tử chuyển động tự do khắp vật." },
        { key: "B", text: "Các phân tử không tương tác." },
        { key: "C", text: "Các phân tử dao động quanh vị trí cân bằng cố định." },
        { key: "D", text: "Các phân tử luôn đứng yên." }
      ],
      answer: "C",
      explanation: {
        summary: "Cấu trúc mạng tinh thể của chất rắn kết tinh.",
        steps: "Trong chất rắn kết tinh, lực tương tác phân tử rất mạnh giữ cho các phân tử chỉ có thể <strong>dao động nhiệt quanh các vị trí cân bằng cố định</strong> (nút mạng tinh thể), nhờ đó chất rắn có hình dạng và thể tích xác định.",
        analysis: "Chọn <strong>C</strong>. Loại D vì các phân tử luôn chuyển động nhiệt không ngừng chứ không bao giờ đứng yên."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Nội năng của một vật gồm",
      options: [
        { key: "A", text: "động năng và thế năng của cả vật." },
        { key: "B", text: "chỉ nhiệt lượng vật nhận được." },
        { key: "C", text: "động năng nhiệt và thế năng tương tác phân tử." },
        { key: "D", text: "chỉ công do vật thực hiện." }
      ],
      answer: "C",
      explanation: {
        summary: "Định nghĩa nội năng trong nhiệt động lực học.",
        steps: "Nội năng của một vật là tổng <strong>động năng chuyển động nhiệt và thế năng tương tác giữa các phân tử</strong> cấu tạo nên vật.",
        analysis: "Chọn <strong>C</strong>. Phân biệt với <em>cơ năng</em> (động năng và thế năng vĩ mô của cả vật)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí nhận công $180\\text{ J}$. Trong cùng quá trình, nội năng tăng $70\\text{ J}$. Độ lớn nhiệt lượng trao đổi giữa khí và môi trường là",
      options: [
        { key: "A", text: "$250\\text{ J}$." },
        { key: "B", text: "$110\\text{ J}$." },
        { key: "C", text: "$180\\text{ J}$." },
        { key: "D", text: "$70\\text{ J}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Áp dụng định luật I nhiệt động lực học $\\Delta U = Q + A$.",
        steps: "• Khí nhận công: $A = +180\\text{ J}$.<br>• Nội năng tăng: $\\Delta U = +70\\text{ J}$.<br>• Suy ra nhiệt lượng: $Q = \\Delta U - A = 70 - 180 = -110\\text{ J}$ (khí tỏa ra môi trường $110\\text{ J}$).<br>• Độ lớn nhiệt lượng trao đổi: $|Q| = 110\\text{ J}$.",
        analysis: "Chọn <strong>B</strong>. Dấu âm của $Q$ cho biết khí truyền nhiệt ra ngoài."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Khi hai vật có nhiệt độ khác nhau tiếp xúc nhiệt, nhiệt tự truyền từ",
      options: [
        { key: "A", text: "vật có nhiệt độ cao sang vật có nhiệt độ thấp." },
        { key: "B", text: "vật có khối lượng lớn sang vật nhỏ." },
        { key: "C", text: "vật có nội năng lớn sang vật nhỏ." },
        { key: "D", text: "vật có nhiệt dung lớn sang vật nhỏ." }
      ],
      answer: "A",
      explanation: {
        summary: "Chiều tự diễn biến của quá trình truyền nhiệt (nguyên lí cân bằng nhiệt / định luật II nhiệt động lực học).",
        steps: "Nhiệt năng luôn tự truyền từ <strong>vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn</strong> cho đến khi hai vật cân bằng nhiệt (cùng nhiệt độ), không phụ thuộc vào khối lượng hay tổng nội năng của từng vật.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một mẫu kim loại $200\\text{ g}$ nhận $3\\,600\\text{ J}$, nhiệt độ tăng $20^\\circ\\text{C}$. Nhiệt dung riêng của kim loại là",
      options: [
        { key: "A", text: "$900\\text{ J/(kg}\\cdot\\text{K)}$." },
        { key: "B", text: "$180\\text{ J/(kg}\\cdot\\text{K)}$." },
        { key: "C", text: "$360\\text{ J/(kg}\\cdot\\text{K)}$." },
        { key: "D", text: "$90\\text{ J/(kg}\\cdot\\text{K)}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Áp dụng công thức nhiệt lượng $Q = m c \\Delta t$.",
        steps: "• Đổi $m = 200\\text{ g} = 0{,}2\\text{ kg}$.<br>• Nhiệt dung riêng: $c = \\frac{Q}{m \\Delta t} = \\frac{3\\,600}{0{,}2 \\cdot 20} = \\frac{3\\,600}{4} = 900\\text{ J/(kg}\\cdot\\text{K)}$.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Khi tăng nhiệt độ của một lượng khí, chuyển động nhiệt của các phân tử nhìn chung",
      options: [
        { key: "A", text: "chậm hơn." },
        { key: "B", text: "nhanh hơn." },
        { key: "C", text: "dừng lại." },
        { key: "D", text: "chuyển sang có hướng." }
      ],
      answer: "B",
      explanation: {
        summary: "Nhiệt độ tuyệt đối là thước đo động năng tịnh tiến trung bình của phân tử khí.",
        steps: "Vì $E_\\text{đ} = \\frac{1}{2} m \\overline{v^2} = \\frac{3}{2} k T$, khi nhiệt độ $T$ tăng thì tốc độ chuyển động nhiệt trung bình của các phân tử tăng lên, tức là chúng chuyển động <strong>nhanh hơn</strong>.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Va chạm giữa hai phân tử khí lí tưởng được coi là",
      options: [
        { key: "A", text: "va chạm mềm." },
        { key: "B", text: "va chạm đàn hồi." },
        { key: "C", text: "va chạm làm giảm tổng động năng." },
        { key: "D", text: "va chạm làm hai phân tử dính vào nhau." }
      ],
      answer: "B",
      explanation: {
        summary: "Giả thiết của mô hình khí lí tưởng.",
        steps: "Trong mô hình khí lí tưởng, các phân tử khí chỉ tương tác khi va chạm và mọi va chạm (giữa phân tử với nhau hoặc với thành bình) đều là <strong>va chạm hoàn toàn đàn hồi</strong> (bảo toàn tổng động năng).",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Đối với một lượng khí lí tưởng xác định, nếu nhiệt độ giữ không đổi, áp suất tỉ lệ",
      options: [
        { key: "A", text: "thuận với thể tích." },
        { key: "B", text: "nghịch với bình phương thể tích." },
        { key: "C", text: "thuận với bình phương thể tích." },
        { key: "D", text: "nghịch với thể tích." }
      ],
      answer: "D",
      explanation: {
        summary: "Phát biểu định luật Boyle.",
        steps: "Ở nhiệt độ không đổi, $pV = \\text{hằng số} \\Rightarrow p = \\frac{\\text{const}}{V}$, tức áp suất tỉ lệ <strong>nghịch với thể tích</strong>.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Hệ thức đúng của định luật Charles là",
      options: [
        { key: "A", text: "$V_1 T_1 = V_2 T_2$." },
        { key: "B", text: "$p_1 V_1 = p_2 V_2$." },
        { key: "C", text: "$p_1/T_1 = p_2/T_2$." },
        { key: "D", text: "$V_1/T_1 = V_2/T_2$." }
      ],
      answer: "D",
      explanation: {
        summary: "Định luật Charles mô tả quá trình đẳng áp của một lượng khí lí tưởng xác định.",
        steps: "Khi áp suất không đổi, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lượng khí lí tưởng xác định biến đổi đẳng áp. Khi nhiệt độ tuyệt đối giảm $20\\%$, khối lượng riêng của khí",
      options: [
        { key: "A", text: "tăng $25\\%$." },
        { key: "B", text: "giảm $20\\%$." },
        { key: "C", text: "tăng $20\\%$." },
        { key: "D", text: "không đổi." }
      ],
      answer: "A",
      explanation: {
        summary: "Quá trình đẳng áp: $V \\propto T$, mà khối lượng riêng $\\rho = \\frac{m}{V} \\propto \\frac{1}{V} \\propto \\frac{1}{T}$.",
        steps: "• Nhiệt độ giảm $20\\%$: $T_2 = (1 - 0{,}2) T_1 = 0{,}8 T_1$.<br>• Tỉ số khối lượng riêng: $\\frac{\\rho_2}{\\rho_1} = \\frac{V_1}{V_2} = \\frac{T_1}{T_2} = \\frac{1}{0{,}8} = 1{,}25$.<br>• Vậy khối lượng riêng <strong>tăng $25\\%$</strong>.",
        analysis: "Chọn <strong>A</strong>. Bẫy rất hay gặp: thấy $T$ giảm $20\\%$ liền đoán $\\rho$ tăng $20\\%$ (chọn nhầm C) — phải tính $\\frac{1}{0{,}8} - 1 = 0{,}25 = 25\\%$!"
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Để sử dụng hệ thức $p_1 V_1 / T_1 = p_2 V_2 / T_2$ cho cùng một chất khí lí tưởng, điều kiện cần là",
      options: [
        { key: "A", text: "áp suất không đổi." },
        { key: "B", text: "thể tích không đổi." },
        { key: "C", text: "nhiệt độ không đổi." },
        { key: "D", text: "khối lượng khí không đổi." }
      ],
      answer: "D",
      explanation: {
        summary: "Từ phương trình Clapeyron $\\frac{pV}{T} = \\frac{m}{M}R$.",
        steps: "Với cùng một chất khí ($M$ xác định), để $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$ thì điều kiện cần là <strong>khối lượng khí $m$ không đổi</strong> (lượng khí xác định, không bị rò rỉ hay bơm thêm).",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình cứng $6\\text{ lít}$ chứa hỗn hợp $0{,}8\\text{ g}$ helium và $8\\text{ g}$ neon ở $300\\text{ K}$. Coi hỗn hợp là khí lí tưởng; khối lượng mol lần lượt là $4\\text{ g/mol}$ và $20\\text{ g/mol}$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Áp suất của hỗn hợp là",
      options: [
        { key: "A", text: "$83{,}1\\text{ kPa}$." },
        { key: "B", text: "$166{,}2\\text{ kPa}$." },
        { key: "C", text: "$249{,}3\\text{ kPa}$." },
        { key: "D", text: "$498{,}6\\text{ kPa}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Với hỗn hợp các khí lí tưởng không phản ứng hóa học, áp suất tổng bằng tổng áp suất riêng phần: $p = \\frac{(n_1 + n_2)RT}{V}$.",
        steps: "• Số mol He: $n_\\text{He} = \\frac{0{,}8}{4} = 0{,}2\\text{ mol}$.<br>• Số mol Ne: $n_\\text{Ne} = \\frac{8}{20} = 0{,}4\\text{ mol}$.<br>• Tổng số mol khí: $n = n_\\text{He} + n_\\text{Ne} = 0{,}6\\text{ mol}$.<br>• Đổi $V = 6\\text{ lít} = 6\\cdot 10^{-3}\\text{ m}^3$. Áp suất hỗn hợp:<br>$$p = \\frac{n R T}{V} = \\frac{0{,}6 \\cdot 8{,}31 \\cdot 300}{6\\cdot 10^{-3}} = 249\\,300\\text{ Pa} = 249{,}3\\text{ kPa}$$",
        analysis: "Chọn <strong>C</strong>. Hai đáp án nhiễu A ($83{,}1\\text{ kPa}$) và B ($166{,}2\\text{ kPa}$) chính là áp suất riêng phần của riêng He và riêng Ne!"
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một bọt khí lí tưởng có thể tích $4\\text{ cm}^3$ ở độ sâu $15\\text{ m}$ dưới mặt nước, chuyển động lên trên. Coi lượng khí và nhiệt độ không đổi, bỏ qua sức căng mặt ngoài. Áp suất khí ở độ sâu $h$ là $p = p_0 + \\rho g h$, với $p_0 = 100\\text{ kPa}$, $\\rho = 1\\,000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$.",
      statements: [
        {
          key: "a",
          text: "Có thể áp dụng định luật Boyle cho bọt khí.",
          answer: true,
          explanation: "Đúng, vì đề cho lượng khí và nhiệt độ bọt khí không đổi."
        },
        {
          key: "b",
          text: "Đường đẳng nhiệt trong hệ tọa độ $p - V$ là một nhánh hypebol.",
          answer: true,
          explanation: "Đúng theo đồ thị của định luật Boyle $pV = \\text{hằng số}$."
        },
        {
          key: "c",
          text: "Ở độ sâu $10\\text{ m}$, bọt khí có thể tích $6\\text{ cm}^3$.",
          answer: false,
          explanation: "Sai. Ở $15\\text{ m}$: $p_1 = 250\\text{ kPa}$; ở $10\\text{ m}$: $p_2 = 200\\text{ kPa} \\Rightarrow V_2 = 4 \\cdot \\frac{250}{200} = 5\\text{ cm}^3 \\ne 6\\text{ cm}^3$."
        },
        {
          key: "d",
          text: "Khi thể tích bọt khí bằng $8\\text{ cm}^3$, nó còn cách mặt nước $5\\text{ m}$.",
          answer: false,
          explanation: "Sai. Khi $V_3 = 8\\text{ cm}^3 \\Rightarrow p_3 = \\frac{1000}{8} = 125\\text{ kPa} \\Rightarrow \\rho g h_3 = 25\\text{ kPa} \\Rightarrow h_3 = 2{,}5\\text{ m} \\ne 5\\text{ m}$."
        }
      ],
      explanation: {
        summary: "Áp suất tại độ sâu $h$ tính theo $\\text{kPa}$: $p(h) = 100 + \\frac{1000 \\cdot 10 \\cdot h}{1000} = 100 + 10h$ ($\\text{kPa}$).",
        steps: "• Tại $h_1 = 15\\text{ m}$: $p_1 = 100 + 10 \\cdot 15 = 250\\text{ kPa} \\Rightarrow p_1 V_1 = 250 \\cdot 4 = 1\\,000\\text{ kPa}\\cdot\\text{cm}^3$.<br>• Ý a), b) Đúng theo định luật Boyle.<br>• Ý c) Tại $h_2 = 10\\text{ m}$: $p_2 = 100 + 10 \\cdot 10 = 200\\text{ kPa} \\Rightarrow V_2 = \\frac{1\\,000}{200} = 5\\text{ cm}^3 \\ne 6\\text{ cm}^3$ $\\Rightarrow$ Sai.<br>• Ý d) Khi $V_3 = 8\\text{ cm}^3$: $p_3 = \\frac{1\\,000}{8} = 125\\text{ kPa} \\Rightarrow 100 + 10 h_3 = 125 \\Rightarrow h_3 = 2{,}5\\text{ m} \\ne 5\\text{ m}$ $\\Rightarrow$ Sai.",
        analysis: "Đáp án: <strong>a) Đúng – b) Đúng – c) Sai – d) Sai</strong>. Mẹo nhớ nhanh: cứ sâu thêm $10\\text{ m}$ nước thì áp suất tăng thêm khoảng $100\\text{ kPa}$ ($\\approx 1\\text{ atm}$)."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Hai bình cứng A và B chứa cùng một loại khí lí tưởng. Bình A có mật độ phân tử $3\\cdot 10^{25}\\text{ m}^{-3}$, nhiệt độ $400\\text{ K}$; bình B có mật độ phân tử $2\\cdot 10^{25}\\text{ m}^{-3}$, nhiệt độ $600\\text{ K}$. Lấy $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$. Coi không thất thoát khí khi nối thông hai bình.",
      statements: [
        {
          key: "a",
          text: "Ở cùng nhiệt độ, áp suất tỉ lệ nghịch với mật độ phân tử.",
          answer: false,
          explanation: "Sai. Theo $p = \\mu k T$, ở cùng nhiệt độ áp suất tỉ lệ thuận với mật độ phân tử."
        },
        {
          key: "b",
          text: "Động năng tịnh tiến trung bình của phân tử chỉ phụ thuộc vào khối lượng của nó.",
          answer: false,
          explanation: "Sai. $E_\\text{đ} = \\frac{3}{2} k T$ chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$, không phụ thuộc khối lượng phân tử."
        },
        {
          key: "c",
          text: "Áp suất trong bình A bằng áp suất trong bình B.",
          answer: true,
          explanation: "Đúng. $p_A = 3\\cdot 10^{25}\\cdot 400\\cdot k = 1{,}2\\cdot 10^{28}k$ và $p_B = 2\\cdot 10^{25}\\cdot 600\\cdot k = 1{,}2\\cdot 10^{28}k$ (đều bằng $165{,}6\\text{ kPa}$)."
        },
        {
          key: "d",
          text: "Nếu hai bình có thể tích bằng nhau, nối thông rồi đưa về $500\\text{ K}$ thì áp suất cân bằng lớn hơn áp suất ban đầu của bình A.",
          answer: true,
          explanation: "Đúng. Mật độ cân bằng $\\mu = \\frac{\\mu_A + \\mu_B}{2} = 2{,}5\\cdot 10^{25}\\text{ m}^{-3} \\Rightarrow p = 2{,}5\\cdot 10^{25}\\cdot 500\\cdot k = 1{,}25\\cdot 10^{28}k = 172{,}5\\text{ kPa} > 165{,}6\\text{ kPa}$."
        }
      ],
      explanation: {
        summary: "Áp dụng công thức $p = \\mu k T$ và định luật bảo toàn tổng số phân tử khi nối thông hai bình có cùng thể tích $V$.",
        steps: "• Ý a) Sai vì $p = \\mu k T$ tỉ lệ thuận với $\\mu$.<br>• Ý b) Sai vì $E_\\text{đ} = \\frac{3}{2} k T$ chỉ phụ thuộc vào $T$.<br>• Ý c) Tính $p_A = \\mu_A k T_A = 3\\cdot 10^{25} \\cdot 1{,}38\\cdot 10^{-23} \\cdot 400 = 165\\,600\\text{ Pa} = 165{,}6\\text{ kPa}$; $p_B = \\mu_B k T_B = 2\\cdot 10^{25} \\cdot 1{,}38\\cdot 10^{-23} \\cdot 600 = 165{,}6\\text{ kPa} \\Rightarrow p_A = p_B$ (Đúng).<br>• Ý d) Khi nối thông hai bình cùng thể tích $V$, tổng thể tích là $2V$, tổng số phân tử là $N = (\\mu_A + \\mu_B)V$. Mật độ cân bằng:<br>$$\\mu = \\frac{N}{2V} = \\frac{3\\cdot 10^{25} + 2\\cdot 10^{25}}{2} = 2{,}5\\cdot 10^{25}\\text{ m}^{-3}$$<br>Áp suất ở $T = 500\\text{ K}$: $p = \\mu k T = 2{,}5\\cdot 10^{25} \\cdot 1{,}38\\cdot 10^{-23} \\cdot 500 = 172{,}5\\text{ kPa} > 165{,}6\\text{ kPa}$ $\\Rightarrow$ Đúng.",
        analysis: "Đáp án: <strong>a) Sai – b) Sai – c) Đúng – d) Đúng</strong>. Ý d) rất hay và dễ bị đánh lừa trực giác: dù $p_A = p_B$ và $500\\text{ K}$ là trung bình cộng của $400\\text{ K}$ và $600\\text{ K}$, nhưng bình lạnh chứa nhiều phân tử hơn bình nóng nên khi đồng đều hóa nhiệt độ lên $500\\text{ K}$, áp suất tổng lại <em>tăng</em>!"
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Nhiệt độ cơ thể tăng từ $36{,}5^\\circ\\text{C}$ lên $39^\\circ\\text{C}$. Nhiệt độ tăng bao nhiêu $\\text{K}$?",
      answer: 2.5,
      tolerance: 0.05,
      displayAnswer: "2,5",
      unit: "K",
      explanation: {
        summary: "Độ tăng nhiệt độ trên thang Kelvin bằng đúng độ tăng nhiệt độ trên thang Celsius.",
        steps: "$$\\Delta T = \\Delta t = 39 - 36{,}5 = 2{,}5\\text{ K}$$",
        analysis: "Đáp số: <strong>2,5</strong>."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Ấm điện công suất $1\\,000\\text{ W}$ cung cấp nhiệt cho $0{,}2\\text{ kg}$ nước ở $100^\\circ\\text{C}$ trong $5\\text{ phút}$, hiệu suất $75\\%$. Biết $L = 2{,}25\\cdot 10^6\\text{ J/kg}$. Khối lượng nước hóa hơi là bao nhiêu gam?",
      answer: 100,
      tolerance: 1,
      displayAnswer: "100",
      unit: "g",
      explanation: {
        summary: "Nước đã ở sẵn $100^\\circ\\text{C}$, nhiệt lượng có ích $Q_i = H P t$ dùng hoàn toàn để hóa hơi nước.",
        steps: "• Đổi $t = 5\\text{ phút} = 300\\text{ s}$.<br>• Nhiệt lượng có ích: $Q_i = H P t = 0{,}75 \\cdot 1\\,000 \\cdot 300 = 225\\,000\\text{ J}$.<br>• Khối lượng nước hóa hơi: $m_\\text{hơi} = \\frac{Q_i}{L} = \\frac{225\\,000}{2{,}25\\cdot 10^6} = 0{,}1\\text{ kg} = 100\\text{ g}$ (nhỏ hơn $200\\text{ g}$ nước ban đầu nên hợp lí).",
        analysis: "Đáp số: <strong>100</strong>. Luôn kiểm tra $m_\\text{hơi} \\le m_\\text{ban đầu}$ để chắc chắn nước chưa hóa hơi hết."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Trong một thí nghiệm đẳng áp, thể tích khí tăng từ $150\\text{ cm}^3$ đến $180\\text{ cm}^3$ khi nhiệt độ tăng thêm $60\\text{ K}$. Nhiệt độ ban đầu là bao nhiêu $\\text{K}$?",
      answer: 300,
      tolerance: 1,
      displayAnswer: "300",
      unit: "K",
      explanation: {
        summary: "Định luật Charles cho quá trình đẳng áp: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} = \\frac{\\Delta V}{\\Delta T}$.",
        steps: "• Độ tăng thể tích: $\\Delta V = 180 - 150 = 30\\text{ cm}^3$.<br>• Suy ra nhiệt độ ban đầu: $T_1 = V_1 \\cdot \\frac{\\Delta T}{\\Delta V} = 150 \\cdot \\frac{60}{30} = 300\\text{ K}$.",
        analysis: "Đáp số: <strong>300</strong>."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một lượng khí trong bình cứng kín có áp suất tuyệt đối $160\\text{ kPa}$ ở $27^\\circ\\text{C}$. Áp kế đo áp suất dư so với áp suất khí quyển $100\\text{ kPa}$. Khi áp kế chỉ $100\\text{ kPa}$, nhiệt độ khí là bao nhiêu $^\\circ\\text{C}$? Lấy $T = t + 273$.",
      answer: 102,
      tolerance: 0.5,
      displayAnswer: "102",
      unit: "°C",
      explanation: {
        summary: "Áp suất tuyệt đối bằng áp suất khí quyển cộng áp suất dư: $p_2 = p_0 + p_\\text{dư}$.",
        steps: "• Trạng thái 1: $p_1 = 160\\text{ kPa}$, $T_1 = 27 + 273 = 300\\text{ K}$.<br>• Trạng thái 2: khi áp kế chỉ $100\\text{ kPa}$, áp suất tuyệt đối của khí là $p_2 = 100 + 100 = 200\\text{ kPa}$.<br>• Quá trình đẳng tích: $T_2 = T_1 \\cdot \\frac{p_2}{p_1} = 300 \\cdot \\frac{200}{160} = 375\\text{ K}$.<br>• Đổi sang độ Celsius: $t_2 = 375 - 273 = 102^\\circ\\text{C}$.",
        analysis: "Đáp số: <strong>102</strong>. Hai bẫy lớn cần tránh: (1) dùng thẳng $100\\text{ kPa}$ thay vì $200\\text{ kPa}$; (2) quên trừ $273$ để đổi về $^\\circ\\text{C}$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một khối nhôm có khối lượng $400\\text{ g}$, nguội từ $90^\\circ\\text{C}$ xuống $40^\\circ\\text{C}$. Tính nhiệt lượng tỏa ra ($\\text{kJ}$). Biết $c = 880\\text{ J/(kg}\\cdot\\text{K)}$.",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt lượng tỏa ra $Q_\\text{tỏa}$",
          answer: 17.6,
          tolerance: 0.1,
          displayAnswer: "17,6",
          unit: "kJ",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Tính độ lớn nhiệt lượng tỏa ra khi khối nhôm nguội đi: $Q_\\text{tỏa} = m c (t_1 - t_2)$.",
        steps: "• Đổi $m = 400\\text{ g} = 0{,}4\\text{ kg}$.<br>• $Q_\\text{tỏa} = 0{,}4 \\cdot 880 \\cdot (90 - 40) = 17\\,600\\text{ J} = 17{,}6\\text{ kJ}$.",
        analysis: "Đáp số: <strong>17,6 kJ</strong>."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí lí tưởng xác định ở trạng thái (1) có áp suất $120\\text{ kPa}$, nhiệt độ $300\\text{ K}$, khối lượng riêng $1{,}2\\text{ kg/m}^3$. Ở trạng thái (2), áp suất $160\\text{ kPa}$ và nhiệt độ $400\\text{ K}$.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "a) Tính tỉ số $V_2/V_1$",
          answer: 1,
          tolerance: 0.02,
          displayAnswer: "1",
          unit: "",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2b",
          label: "b) Ở trạng thái (3), khí có áp suất $180\\text{ kPa}$ và nhiệt độ $360\\text{ K}$. Tính tỉ số $V_3/V_1$",
          answer: 0.8,
          tolerance: 0.02,
          displayAnswer: "0,8",
          unit: "",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2c",
          label: "c) [Luyện thêm] Tính khối lượng riêng của khí ở trạng thái (3) ($\\rho_3$)",
          answer: 1.5,
          tolerance: 0.03,
          displayAnswer: "1,5",
          unit: "kg/m³",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-2d",
          label: "d) [Luyện thêm] Từ trạng thái (3), làm nóng đẳng tích đến $480\\text{ K}$. Tính áp suất cuối $p_4$",
          answer: 240,
          tolerance: 1,
          displayAnswer: "240",
          unit: "kPa",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Dùng phương trình trạng thái $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} = \\frac{p_3 V_3}{T_3}$ và $\\rho = \\frac{m}{V}$.",
        steps: "• <strong>a)</strong> $\\frac{V_2}{V_1} = \\frac{p_1}{p_2} \\cdot \\frac{T_2}{T_1} = \\frac{120}{160} \\cdot \\frac{400}{300} = \\frac{3}{4} \\cdot \\frac{4}{3} = 1$ (hai trạng thái cùng thể tích).<br>• <strong>b)</strong> $\\frac{V_3}{V_1} = \\frac{p_1}{p_3} \\cdot \\frac{T_3}{T_1} = \\frac{120}{180} \\cdot \\frac{360}{300} = \\frac{2}{3} \\cdot \\frac{6}{5} = 0{,}8$.<br>• <strong>c) [Luyện thêm]</strong> Vì $\\rho \\propto 1/V$: $\\rho_3 = \\rho_1 \\cdot \\frac{V_1}{V_3} = \\frac{1{,}2}{0{,}8} = 1{,}5\\text{ kg/m}^3$.<br>• <strong>d) [Luyện thêm]</strong> Quá trình đẳng tích từ (3) ($p_3 = 180\\text{ kPa}$, $T_3 = 360\\text{ K}$) đến $T_4 = 480\\text{ K}$: $p_4 = p_3 \\cdot \\frac{T_4}{T_3} = 180 \\cdot \\frac{480}{360} = 240\\text{ kPa}$.",
        analysis: "Ở ý c), có thể kiểm tra chéo bằng phương trình $\\frac{p_1}{\\rho_1 T_1} = \\frac{p_3}{\\rho_3 T_3} \\Rightarrow \\rho_3 = 1{,}2 \\cdot \\frac{180}{120} \\cdot \\frac{300}{360} = 1{,}5\\text{ kg/m}^3$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định biến đổi theo chu trình trên đồ thị $p - T$ như hình vẽ. Biết $V_1 = 6\\text{ lít}$. Đoạn $(1) \\to (2)$ có phần kéo dài đi qua $O$.",
      svg: "<svg viewBox='0 0 420 260' xmlns='http://www.w3.org/2000/svg' style='max-width:420px;width:100%;height:auto;display:block;margin:0 auto;font-family:system-ui,sans-serif;'><defs><marker id='ax19' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='6' markerHeight='6' orient='auto-start-reverse'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1e293b'/></marker><marker id='ar19' viewBox='0 0 10 10' refX='7' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M 0 1 L 10 5 L 0 9 z' fill='#1d4ed8'/></marker></defs><rect width='420' height='260' fill='#ffffff' rx='8'/><line x1='70' y1='220' x2='375' y2='220' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ax19)'/><line x1='70' y1='220' x2='70' y2='25' stroke='#1e293b' stroke-width='1.8' marker-end='url(#ax19)'/><text x='382' y='224' font-size='13' font-weight='600' fill='#1e293b'>T (K)</text><text x='78' y='26' font-size='13' font-weight='600' fill='#1e293b'>p (kPa)</text><text x='66' y='237' font-size='12' text-anchor='middle' fill='#334155'>0</text><line x1='220' y1='120' x2='220' y2='220' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='295' y1='120' x2='295' y2='220' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='120' x2='220' y2='120' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='70' x2='295' y2='70' stroke='#94a3b8' stroke-width='1.2' stroke-dasharray='5 4'/><line x1='70' y1='220' x2='220' y2='120' stroke='#64748b' stroke-width='1.4' stroke-dasharray='5 4'/><text x='220' y='237' font-size='12' text-anchor='middle' fill='#334155'>300</text><text x='295' y='237' font-size='12' text-anchor='middle' fill='#334155'>450</text><text x='62' y='124' font-size='12' text-anchor='end' fill='#334155'>100</text><text x='62' y='74' font-size='12' text-anchor='end' fill='#334155'>150</text><line x1='220' y1='120' x2='295' y2='70' stroke='#1d4ed8' stroke-width='2.6'/><line x1='251' y1='99' x2='263' y2='91' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar19)'/><line x1='295' y1='70' x2='295' y2='120' stroke='#1d4ed8' stroke-width='2.6'/><line x1='295' y1='88' x2='295' y2='100' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar19)'/><line x1='295' y1='120' x2='220' y2='120' stroke='#1d4ed8' stroke-width='2.6'/><line x1='265' y1='120' x2='252' y2='120' stroke='#1d4ed8' stroke-width='2.4' marker-end='url(#ar19)'/><circle cx='220' cy='120' r='4.2' fill='#1d4ed8'/><circle cx='295' cy='70' r='4.2' fill='#1d4ed8'/><circle cx='295' cy='120' r='4.2' fill='#1d4ed8'/><text x='204' y='138' font-size='13' font-weight='700' fill='#0f172a'>(1)</text><text x='304' y='66' font-size='13' font-weight='700' fill='#0f172a'>(2)</text><text x='304' y='136' font-size='13' font-weight='700' fill='#0f172a'>(3)</text></svg>",
      subQuestions: [
        {
          id: "p4-3a1",
          label: "a1) Tính thể tích khí ở trạng thái (2) ($V_2$)",
          answer: 6,
          tolerance: 0.05,
          displayAnswer: "6",
          unit: "lít",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3a2",
          label: "a2) Tính thể tích khí ở trạng thái (3) ($V_3$)",
          answer: 9,
          tolerance: 0.05,
          displayAnswer: "9",
          unit: "lít",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "b) Tính thể tích khí tại điểm M trên đoạn $(3) \\to (1)$ có $T = 375\\text{ K}$ ($V_M$)",
          answer: 7.5,
          tolerance: 0.05,
          displayAnswer: "7,5",
          unit: "lít",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-3c",
          label: "c) [Luyện thêm] Tính độ lớn công mà khí nhận được trên đoạn $(3) \\to (1)$",
          answer: 300,
          tolerance: 2,
          displayAnswer: "300",
          unit: "J",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-3d",
          label: "d) [Luyện thêm] Tính tỉ số động năng tịnh tiến trung bình của phân tử ở trạng thái (2) và (1) ($E_{\\text{đ}2}/E_{\\text{đ}1}$)",
          answer: 1.5,
          tolerance: 0.02,
          displayAnswer: "1,5",
          unit: "",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Đọc đồ thị $p - T$: (1) có $T_1 = 300\\text{ K}$, $p_1 = 100\\text{ kPa}$, $V_1 = 6\\text{ lít}$; (2) có $T_2 = 450\\text{ K}$, $p_2 = 150\\text{ kPa}$; (3) có $T_3 = 450\\text{ K}$, $p_3 = 100\\text{ kPa}$.",
        steps: "• <strong>a1)</strong> Đoạn $(1)\\to(2)$ có phần kéo dài đi qua gốc $O$ trên đồ thị $p - T$ nên là <strong>quá trình đẳng tích</strong> $\\Rightarrow V_2 = V_1 = 6\\text{ lít}$.<br>• <strong>a2)</strong> Đoạn $(2)\\to(3)$ là <strong>quá trình đẳng nhiệt</strong> ($T_3 = T_2 = 450\\text{ K}$): $V_3 = V_2 \\frac{p_2}{p_3} = 6 \\cdot \\frac{150}{100} = 9\\text{ lít}$.<br>• <strong>b)</strong> Đoạn $(3)\\to(1)$ là <strong>quá trình đẳng áp</strong> ($p = 100\\text{ kPa}$):<br>$$V_M = V_1 \\cdot \\frac{T_M}{T_1} = 6 \\cdot \\frac{375}{300} = 7{,}5\\text{ lít}$$<br>• <strong>c) [Luyện thêm]</strong> Trên đoạn $(3)\\to(1)$, khí bị nén đẳng áp ở $p = 100\\text{ kPa} = 10^5\\text{ Pa}$ từ $V_3 = 9\\text{ lít}$ về $V_1 = 6\\text{ lít}$ ($|\\Delta V| = 3\\text{ lít} = 3\\cdot 10^{-3}\\text{ m}^3$):<br>$$|A| = p \\cdot |V_1 - V_3| = 10^5 \\cdot 3\\cdot 10^{-3} = 300\\text{ J}$$<br>• <strong>d) [Luyện thêm]</strong> Vì $E_\\text{đ} = \\frac{3}{2} k T$ nên tỉ số động năng tịnh tiến trung bình bằng tỉ số nhiệt độ tuyệt đối: $\\frac{E_{\\text{đ}2}}{E_{\\text{đ}1}} = \\frac{T_2}{T_1} = \\frac{450}{300} = 1{,}5$.",
        analysis: "Nhận diện đúng 3 đẳng quá trình trên hệ tọa độ $p - T$: đường qua gốc $O$ là đẳng tích, đường thẳng đứng là đẳng nhiệt, đường nằm ngang là đẳng áp."
      }
    }
  ]
};
