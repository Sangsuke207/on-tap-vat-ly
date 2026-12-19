window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-05"] = {
  id: "ly12-de-05",
  grade: 12,
  title: "Đề 05 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: THPT Quang Trung – Đề Tham Khảo 01",
  durationMinutes: 45,
  constantsNote: "Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$. Các ý [Luyện thêm] ở Phần IV không tính vào thang điểm 10 chính thức.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Khi một viên nước đá đang nóng chảy ở áp suất khí quyển, quá trình chuyển thể của nó là",
      options: [
        { key: "A", text: "rắn sang lỏng." },
        { key: "B", text: "lỏng sang khí." },
        { key: "C", text: "khí sang lỏng." },
        { key: "D", text: "lỏng sang rắn." }
      ],
      answer: "A",
      explanation: {
        summary: "Sự nóng chảy là quá trình chuyển thể từ thể rắn sang thể lỏng khi chất rắn nhận nhiệt lượng tại nhiệt độ nóng chảy.",
        steps: "Nước đá (thể rắn) $\\xrightarrow{\\text{nóng chảy}}$ nước (thể lỏng).",
        analysis: "Chọn <strong>A</strong>. Lưu ý phân biệt: lỏng sang khí là hóa hơi, khí sang lỏng là ngưng tụ, lỏng sang rắn là đông đặc."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Trong các đại lượng sau, đại lượng nào là một dạng năng lượng của hệ vật chất?",
      options: [
        { key: "A", text: "Nhiệt độ." },
        { key: "B", text: "Thể tích." },
        { key: "C", text: "Nội năng." },
        { key: "D", text: "Áp suất." }
      ],
      answer: "C",
      explanation: {
        summary: "Nội năng là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên hệ vật chất, có đơn vị là Jun ($\\text{J}$).",
        steps: "Nhiệt độ, thể tích, áp suất là các thông số trạng thái (không phải năng lượng). Nội năng $U$ là một dạng năng lượng của hệ.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một lượng khí nhận nhiệt lượng $900\\text{ J}$ và dãn nở đẳng áp ở $150\\text{ kPa}$, thể tích tăng $4\\text{ lít}$. Độ lớn độ biến thiên nội năng của khí là",
      options: [
        { key: "A", text: "$600\\text{ J}$." },
        { key: "B", text: "$1\\,500\\text{ J}$." },
        { key: "C", text: "$900\\text{ J}$." },
        { key: "D", text: "$300\\text{ J}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Khí nhận nhiệt lượng $Q = +900\\text{ J}$ và dãn nở đẳng áp ($p = 150\\cdot 10^3\\text{ Pa}$, $\\Delta V = 4\\text{ lít} = 4\\cdot 10^{-3}\\text{ m}^3$) nên khí thực hiện công ($A < 0$).",
        steps: "Công mà khí nhận được: $A = -p\\Delta V = -150\\cdot 10^3 \\cdot 4\\cdot 10^{-3} = -600\\text{ J}$.<br/>Áp dụng định luật I nhiệt động lực học: $\\Delta U = Q + A = 900 + (-600) = 300\\text{ J}$.<br/>Suy ra $|\\Delta U| = 300\\text{ J}$.",
        analysis: "Chọn <strong>D</strong>. Bẫy thường gặp là cộng nhầm $900 + 600 = 1500\\text{ J}$ do quên quy ước dấu: khí dãn nở thực hiện công thì $A < 0$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Hai vật tiếp xúc trực tiếp và đã cân bằng nhiệt. Khi đó, chúng có cùng",
      options: [
        { key: "A", text: "nội năng." },
        { key: "B", text: "nhiệt dung riêng." },
        { key: "C", text: "nhiệt độ." },
        { key: "D", text: "khối lượng." }
      ],
      answer: "C",
      explanation: {
        summary: "Khi hai vật tiếp xúc nhiệt đạt trạng thái cân bằng nhiệt, không còn sự truyền nhiệt ròng giữa chúng và nhiệt độ của hai vật bằng nhau.",
        steps: "Điều kiện cân bằng nhiệt: $T_1 = T_2$. Nội năng, khối lượng và nhiệt dung riêng không nhất thiết bằng nhau.",
        analysis: "Chọn <strong>C</strong>."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Hai khối đồng và nhôm có cùng khối lượng, nhận cùng nhiệt lượng, không chuyển thể. Biết nhiệt dung riêng $c$ của nhôm lớn hơn $c$ của đồng. Độ tăng nhiệt độ của",
      options: [
        { key: "A", text: "đồng lớn hơn của nhôm." },
        { key: "B", text: "nhôm lớn hơn của đồng." },
        { key: "C", text: "hai khối bằng nhau." },
        { key: "D", text: "hai khối đều bằng $0$." }
      ],
      answer: "A",
      explanation: {
        summary: "Từ công thức nhiệt lượng $Q = m c \\Delta t$, với cùng khối lượng $m$ và cùng nhiệt lượng $Q$, độ tăng nhiệt độ $\\Delta t$ tỉ lệ nghịch với nhiệt dung riêng $c$.",
        steps: "$\\Delta t = \\frac{Q}{m c}$. Vì $c_{\\text{nhôm}} > c_{\\text{đồng}}$ nên $\\Delta t_{\\text{đồng}} > \\Delta t_{\\text{nhôm}}$.",
        analysis: "Chọn <strong>A</strong>. Vật có nhiệt dung riêng càng nhỏ thì càng dễ nóng lên khi nhận cùng một nhiệt lượng."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Theo mô hình động học phân tử chất khí, các phân tử khí",
      options: [
        { key: "A", text: "đứng yên khi bình kín." },
        { key: "B", text: "dao động quanh vị trí cố định." },
        { key: "C", text: "luôn chuyển động cùng hướng." },
        { key: "D", text: "chuyển động hỗn loạn không ngừng." }
      ],
      answer: "D",
      explanation: {
        summary: "Nội dung cơ bản của mô hình động học phân tử chất khí khẳng định các phân tử khí luôn chuyển động hỗn loạn, không ngừng theo mọi phương.",
        steps: "Dao động quanh vị trí cân bằng cố định là đặc trưng của chất rắn kết tinh, không phải chất khí.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Trong mô hình khí lí tưởng, tương tác giữa các phân tử được bỏ qua khi chúng",
      options: [
        { key: "A", text: "va chạm với nhau." },
        { key: "B", text: "không va chạm." },
        { key: "C", text: "va chạm với thành bình." },
        { key: "D", text: "có nhiệt độ cao." }
      ],
      answer: "B",
      explanation: {
        summary: "Trong mô hình khí lí tưởng, các phân tử được coi là chất điểm và chỉ tương tác với nhau khi va chạm (va chạm hoàn toàn đàn hồi).",
        steps: "Khi không va chạm, khoảng cách giữa các phân tử rất lớn nên lực tương tác giữa chúng được bỏ qua.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, đại lượng không đổi là",
      options: [
        { key: "A", text: "$pV$." },
        { key: "B", text: "$p/V$." },
        { key: "C", text: "$p + V$." },
        { key: "D", text: "$p^2 V$." }
      ],
      answer: "A",
      explanation: {
        summary: "Theo định luật Boyle, trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, áp suất tỉ lệ nghịch với thể tích.",
        steps: "$pV = \\text{hằng số}$.",
        analysis: "Chọn <strong>A</strong>."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Định luật Charles mô tả sự phụ thuộc của thể tích vào nhiệt độ tuyệt đối khi",
      options: [
        { key: "A", text: "thể tích và lượng khí không đổi." },
        { key: "B", text: "áp suất và lượng khí không đổi." },
        { key: "C", text: "nhiệt độ và lượng khí không đổi." },
        { key: "D", text: "áp suất và thể tích không đổi." }
      ],
      answer: "B",
      explanation: {
        summary: "Định luật Charles áp dụng cho quá trình đẳng áp của một lượng khí lí tưởng xác định.",
        steps: "Khi áp suất $p$ và khối lượng khí (số mol $n$) không đổi: $\\frac{V}{T} = \\text{hằng số}$.",
        analysis: "Chọn <strong>B</strong>."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lượng khí lí tưởng được làm nóng đẳng áp từ $300\\text{ K}$ lên $450\\text{ K}$. Thể tích của khí",
      options: [
        { key: "A", text: "tăng $150\\%$." },
        { key: "B", text: "tăng $50\\%$." },
        { key: "C", text: "giảm $50\\%$." },
        { key: "D", text: "tăng $33{,}3\\%$." }
      ],
      answer: "B",
      explanation: {
        summary: "Quá trình đẳng áp nên áp dụng định luật Charles: $V$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$.",
        steps: "$\\frac{V_2}{V_1} = \\frac{T_2}{T_1} = \\frac{450}{300} = 1{,}5$.<br/>Phần trăm thể tích tăng thêm: $\\frac{V_2 - V_1}{V_1} \\cdot 100\\% = (1{,}5 - 1)\\cdot 100\\% = 50\\%$.",
        analysis: "Chọn <strong>B</strong>. Đừng nhầm giữa \"bằng $150\\%$ ban đầu\" với \"tăng thêm $150\\%$\" (đáp án nhiễu A)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Phương trình trạng thái của một lượng khí lí tưởng xác định là",
      options: [
        { key: "A", text: "$\\frac{pT}{V} = \\text{hằng số}$." },
        { key: "B", text: "$\\frac{VT}{p} = \\text{hằng số}$." },
        { key: "C", text: "$pVT = \\text{hằng số}$." },
        { key: "D", text: "$\\frac{pV}{T} = \\text{hằng số}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Với một lượng khí lí tưởng xác định ($n = \\text{const}$), phương trình Clapeyron $pV = nRT$ cho thấy $\\frac{pV}{T} = nR = \\text{hằng số}$.",
        steps: "$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} = \\text{hằng số}$.",
        analysis: "Chọn <strong>D</strong>."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình cứng $8\\text{ lít}$ chứa helium ở $300\\text{ K}$, áp suất $249{,}3\\text{ kPa}$. Biết $M = 4\\text{ g/mol}$, $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$. Khối lượng helium trong bình là",
      options: [
        { key: "A", text: "$0{,}8\\text{ g}$." },
        { key: "B", text: "$32\\text{ g}$." },
        { key: "C", text: "$3{,}2\\text{ g}$." },
        { key: "D", text: "$2{,}4\\text{ g}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Sử dụng phương trình Clapeyron $pV = nRT = \\frac{m}{M}RT$ với đơn vị chuẩn SI: $V = 8\\cdot 10^{-3}\\text{ m}^3$, $p = 249{,}3\\cdot 10^3\\text{ Pa}$, $T = 300\\text{ K}$.",
        steps: "Số mol khí helium: $n = \\frac{pV}{RT} = \\frac{249{,}3\\cdot 10^3 \\cdot 8\\cdot 10^{-3}}{8{,}31 \\cdot 300} = \\frac{249{,}3 \\cdot 8}{2493} = 0{,}8\\text{ mol}$.<br/>Khối lượng helium: $m = n \\cdot M = 0{,}8 \\cdot 4 = 3{,}2\\text{ g}$.",
        analysis: "Chọn <strong>C</strong>. Mẹo: tích $p(\\text{kPa})\\cdot V(\\text{lít}) = p(\\text{Pa})\\cdot V(\\text{m}^3)$ vì $10^3 \\cdot 10^{-3} = 1$, giúp tính nhẩm nhanh và ít sai số."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một bơm tay chứa lượng khí lí tưởng xác định, ban đầu có thể tích $240\\text{ cm}^3$, áp suất $100\\text{ kPa}$. Nén từ từ, nhiệt độ không đổi; thể tích cuối là $160\\text{ cm}^3$. Coi áp suất ngoài là $100\\text{ kPa}$, tiết diện pit-tông $4\\text{ cm}^2$, bỏ qua ma sát.",
      statements: [
        {
          key: "a",
          text: "Trong quá trình này, áp suất tỉ lệ thuận với thể tích.",
          answer: false,
          explanation: "Nhiệt độ không đổi nên theo định luật Boyle, áp suất tỉ lệ nghịch với thể tích ($pV = \\text{const}$)."
        },
        {
          key: "b",
          text: "Quá trình nén là quá trình đẳng nhiệt.",
          answer: true,
          explanation: "Đề bài cho nén từ từ và nhiệt độ không đổi nên đây là quá trình đẳng nhiệt."
        },
        {
          key: "c",
          text: "Áp suất cuối bằng $150\\text{ kPa}$.",
          answer: true,
          explanation: "$p_2 = \\frac{p_1 V_1}{V_2} = \\frac{100 \\cdot 240}{160} = 150\\text{ kPa}$."
        },
        {
          key: "d",
          text: "Lực giữ pit-tông cân bằng ở vị trí cuối có độ lớn $60\\text{ N}$.",
          answer: false,
          explanation: "Pit-tông chịu cả áp suất khí quyển bên ngoài $p_0 = 100\\text{ kPa}$ nên $F = (p_2 - p_0)S = (150 - 100)\\cdot 10^3 \\cdot 4\\cdot 10^{-4} = 20\\text{ N} \\neq 60\\text{ N}$."
        }
      ],
      explanation: {
        summary: "Bài toán nén đẳng nhiệt trong bơm tay kết hợp điều kiện cân bằng lực trên pit-tông có xét đến áp suất khí quyển $p_0$.",
        steps: "1. Áp dụng định luật Boyle: $p_1 V_1 = p_2 V_2 \\Rightarrow p_2 = \\frac{100 \\cdot 240}{160} = 150\\text{ kPa}$.<br/>2. Các lực tác dụng lên pit-tông dọc theo trục bơm: lực đẩy của khí bên trong $p_2 S$, lực đẩy của khí quyển bên ngoài $p_0 S$ và lực giữ của tay $F$.<br/>3. Cân bằng lực: $F + p_0 S = p_2 S \\Rightarrow F = (p_2 - p_0)S = 50\\cdot 10^3 \\cdot 4\\cdot 10^{-4} = 20\\text{ N}$.",
        analysis: "Đáp án: <strong>a) Sai – b) Đúng – c) Đúng – d) Sai</strong>. Bẫy kinh điển ở ý d): nhiều bạn tính $F = p_2 S = 150\\cdot 10^3 \\cdot 4\\cdot 10^{-4} = 60\\text{ N}$ vì quên trừ áp suất khí quyển $p_0$!"
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình cứng chứa khí lí tưởng ở $300\\text{ K}$, mật độ phân tử $2{,}0\\cdot 10^{25}\\text{ m}^{-3}$. Lấy $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$.",
      statements: [
        {
          key: "a",
          text: "Áp suất khí lên thành bình do các phân tử khí va chạm vào thành bình.",
          answer: true,
          explanation: "Bản chất vi mô của áp suất chất khí là tổng hợp các xung lực do phân tử khí va chạm liên tục lên một đơn vị diện tích thành bình."
        },
        {
          key: "b",
          text: "Động năng tịnh tiến trung bình của phân tử tỉ lệ nghịch với nhiệt độ tuyệt đối.",
          answer: false,
          explanation: "Động năng tịnh tiến trung bình $\\overline{E}_\\text{đ} = \\frac{3}{2}kT$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$."
        },
        {
          key: "c",
          text: "Động năng tịnh tiến trung bình của một phân tử bằng $4{,}14\\cdot 10^{-21}\\text{ J}$.",
          answer: false,
          explanation: "$\\overline{E}_\\text{đ} = \\frac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$ (giá trị $4{,}14\\cdot 10^{-21}\\text{ J}$ là do quên nhân hệ số $\\frac{3}{2}$)."
        },
        {
          key: "d",
          text: "Nếu đưa thêm khí cùng loại vào bình để số phân tử tăng $20\\%$, đồng thời hạ nhiệt độ xuống $250\\text{ K}$, áp suất không đổi.",
          answer: true,
          explanation: "Bình cứng nên $V$ không đổi, số phân tử tăng $20\\% \\Rightarrow \\mu' = 1{,}2\\mu$. Ta có $p' = \\mu' k T' = (1{,}2\\mu) k \\cdot 250 = 300\\mu k = \\mu k T = p$."
        }
      ],
      explanation: {
        summary: "Áp dụng mô hình động học phân tử: $\\overline{E}_\\text{đ} = \\frac{3}{2}kT$ và phương trình cơ bản $p = \\mu k T$.",
        steps: "1. Động năng tịnh tiến trung bình: $\\overline{E}_\\text{đ} = \\frac{3}{2}kT = 1{,}5 \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = 6{,}21\\cdot 10^{-21}\\text{ J}$.<br/>2. Xét trạng thái mới: $\\frac{p'}{p} = \\frac{\\mu' T'}{\\mu T} = 1{,}2 \\cdot \\frac{250}{300} = 1 \\Rightarrow p' = p$.",
        analysis: "Đáp án: <strong>a) Đúng – b) Sai – c) Sai – d) Đúng</strong>. Ở ý c), nhớ kỹ hệ số $\\frac{3}{2}$ trong $\\overline{E}_\\text{đ} = \\frac{3}{2}kT$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Nhiệt độ trong tủ lạnh giảm từ $18^\\circ\\text{C}$ xuống $-6^\\circ\\text{C}$. Theo thang Kelvin, nhiệt độ giảm bao nhiêu kelvin?",
      answer: 24,
      displayAnswer: "24",
      unit: "K",
      explanation: {
        summary: "Mỗi độ chia trên thang Celsius có độ lớn bằng đúng một độ chia trên thang Kelvin nên độ biến thiên nhiệt độ ở hai thang đo là như nhau.",
        steps: "$\\Delta T = \\Delta t = t_1 - t_2 = 18 - (-6) = 24\\text{ K}$.",
        analysis: "Đáp số: <strong>24</strong>. Không cộng thêm $273$ khi tính hiệu hai nhiệt độ (độ tăng/giảm nhiệt độ)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Đun $0{,}4\\text{ kg}$ nước từ $25^\\circ\\text{C}$ đến $100^\\circ\\text{C}$ rồi làm hóa hơi $0{,}1\\text{ kg}$ nước. Bếp truyền cho nước $80\\%$ năng lượng điện tiêu thụ. Cho $c = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$, $L = 2{,}26\\cdot 10^6\\text{ J/kg}$. Điện năng tiêu thụ là bao nhiêu $\\text{kJ}$?",
      answer: 440,
      displayAnswer: "440",
      unit: "kJ",
      explanation: {
        summary: "Nhiệt lượng có ích gồm hai giai đoạn: làm nóng $0{,}4\\text{ kg}$ nước lên $100^\\circ\\text{C}$ và làm hóa hơi $0{,}1\\text{ kg}$ nước. Hiệu suất $H = 80\\% = 0{,}8$.",
        steps: "1. Nhiệt lượng làm nóng nước: $Q_1 = m c \\Delta t = 0{,}4 \\cdot 4200 \\cdot (100 - 25) = 126\\,000\\text{ J} = 126\\text{ kJ}$.<br/>2. Nhiệt lượng hóa hơi $0{,}1\\text{ kg}$ nước: $Q_2 = m_h L = 0{,}1 \\cdot 2{,}26\\cdot 10^6 = 226\\,000\\text{ J} = 226\\text{ kJ}$.<br/>3. Tổng nhiệt lượng có ích: $Q_{\\text{ích}} = 126 + 226 = 352\\text{ kJ}$.<br/>4. Điện năng tiêu thụ: $A = \\frac{Q_{\\text{ích}}}{H} = \\frac{352}{0{,}8} = 440\\text{ kJ}$.",
        analysis: "Đáp số: <strong>440</strong>. Lưu ý chỉ có $0{,}1\\text{ kg}$ nước hóa hơi (không phải toàn bộ $0{,}4\\text{ kg}$) và phải chia cho hiệu suất $0{,}8$ chứ không phải nhân."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định có thể tích $2{,}4\\text{ lít}$ ở $300\\text{ K}$. Khi làm lạnh đẳng áp, thể tích giảm $0{,}48\\text{ lít}$. Nhiệt độ cuối là bao nhiêu $\\text{K}$?",
      answer: 240,
      displayAnswer: "240",
      unit: "K",
      explanation: {
        summary: "Quá trình đẳng áp: $V_1 = 2{,}4\\text{ lít}$, $T_1 = 300\\text{ K}$, thể tích giảm $0{,}48\\text{ lít}$ nên $V_2 = 2{,}4 - 0{,}48 = 1{,}92\\text{ lít}$.",
        steps: "Áp dụng định luật Charles: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\Rightarrow T_2 = T_1 \\cdot \\frac{V_2}{V_1} = 300 \\cdot \\frac{1{,}92}{2{,}4} = 240\\text{ K}$.",
        analysis: "Đáp số: <strong>240</strong>. Cẩn thận đọc kỹ \"giảm $0{,}48\\text{ lít}$\" (tức là $\\Delta V = -0{,}48\\text{ lít}$, không phải $V_2 = 0{,}48\\text{ lít}$)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Bình cứng kín chứa khí lí tưởng. Khi nhiệt độ tăng từ $27^\\circ\\text{C}$ lên $87^\\circ\\text{C}$, áp suất tăng thêm $40\\text{ kPa}$. Áp suất tuyệt đối ban đầu của khí là bao nhiêu $\\text{kPa}$? Lấy $T = t + 273$.",
      answer: 200,
      displayAnswer: "200",
      unit: "kPa",
      explanation: {
        summary: "Bình cứng kín nên quá trình là đẳng tích: $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 87 + 273 = 360\\text{ K}$, $p_2 = p_1 + 40\\text{ kPa}$.",
        steps: "Áp dụng định luật đẳng tích: $\\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\Rightarrow \\frac{p_1}{300} = \\frac{p_1 + 40}{360}$.<br/>Suy ra $360 p_1 = 300 p_1 + 12\\,000 \\Rightarrow 60 p_1 = 12\\,000 \\Rightarrow p_1 = 200\\text{ kPa}$.",
        analysis: "Đáp số: <strong>200</strong>. Mẹo nhanh: $\\frac{\\Delta p}{p_1} = \\frac{\\Delta T}{T_1} \\Rightarrow p_1 = \\Delta p \\cdot \\frac{T_1}{\\Delta T} = 40 \\cdot \\frac{300}{60} = 200\\text{ kPa}$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Tính nhiệt lượng (theo đơn vị $\\text{kJ}$) cần cung cấp để làm nóng $0{,}5\\text{ kg}$ nước từ $20^\\circ\\text{C}$ lên $60^\\circ\\text{C}$. Biết $c = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua hao phí.",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Nhiệt lượng cần cung cấp $Q$",
          answer: 84,
          displayAnswer: "84",
          unit: "kJ",
          points: 1.0
        }
      ],
      explanation: {
        summary: "Cho $m = 0{,}5\\text{ kg}$, $t_1 = 20^\\circ\\text{C}$, $t_2 = 60^\\circ\\text{C}$, $c = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$.",
        steps: "$Q = m c (t_2 - t_1) = 0{,}5 \\cdot 4\\,200 \\cdot (60 - 20) = 84\\,000\\text{ J} = 84\\text{ kJ}$.",
        analysis: "Đáp số: <strong>84 kJ</strong>. Lưu ý đề yêu cầu đơn vị $\\text{kJ}$ nên cần chia cho $1\\,000$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí lí tưởng xác định trong xi-lanh có $p_1 = 100\\text{ kPa}$, $V_1 = 6\\text{ lít}$, $T_1 = 300\\text{ K}$. Khí được nén đến trạng thái (2) có $V_2 = 4\\text{ lít}$, $T_2 = 360\\text{ K}$.",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "a) Tính áp suất $p_2$.",
          answer: 180,
          displayAnswer: "180",
          unit: "kPa",
          points: 0.5
        },
        {
          id: "p4-2-b",
          label: "b) Từ trạng thái (2), khí biến đổi đến trạng thái (3) có $p_3 = 150\\text{ kPa}$ và $T_3 = 400\\text{ K}$. Tính $V_3$ (nhập phân số hoặc làm tròn đến 2 chữ số thập phân).",
          answer: 5.3333,
          tolerance: 0.05,
          displayAnswer: "16/3 ≈ 5,33",
          accepted: ["16/3", "5.33", "5,33", "5.3", "5,3"],
          unit: "lít",
          points: 0.5
        },
        {
          id: "p4-2-c",
          label: "c) [Luyện thêm] Tính tỉ số khối lượng riêng $\\rho_2 / \\rho_1$.",
          answer: 1.5,
          displayAnswer: "1,5",
          unit: "",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-2-d",
          label: "d) [Luyện thêm] Từ trạng thái (3), làm lạnh đẳng áp đến khi thể tích bằng $V_1 / 2$. Tính nhiệt độ cuối.",
          answer: 225,
          displayAnswer: "225",
          unit: "K",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Lượng khí xác định nên phương trình trạng thái $\\frac{pV}{T} = \\text{const}$ luôn được bảo toàn qua mọi trạng thái, đồng thời khối lượng riêng $\\rho = \\frac{m}{V}$ tỉ lệ nghịch với thể tích.",
        steps: "<strong>a)</strong> $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} \\Rightarrow p_2 = \\frac{p_1 V_1 T_2}{T_1 V_2} = \\frac{100 \\cdot 6 \\cdot 360}{300 \\cdot 4} = 180\\text{ kPa}$.<br/><strong>b)</strong> $\\frac{p_1 V_1}{T_1} = \\frac{p_3 V_3}{T_3} \\Rightarrow V_3 = \\frac{100 \\cdot 6 \\cdot 400}{300 \\cdot 150} = \\frac{16}{3} \\approx 5{,}33\\text{ lít}$.<br/><strong>c)</strong> Khối lượng khí không đổi: $\\frac{\\rho_2}{\\rho_1} = \\frac{V_1}{V_2} = \\frac{6}{4} = 1{,}5$.<br/><strong>d)</strong> Trạng thái (4) đẳng áp từ (3) với $V_4 = \\frac{V_1}{2} = 3\\text{ lít}$: $T_4 = T_3 \\cdot \\frac{V_4}{V_3} = 400 \\cdot \\frac{3}{16/3} = 225\\text{ K}$.",
        analysis: "Ở ý d), dùng giá trị chính xác $V_3 = \\frac{16}{3}\\text{ lít}$ giúp ra kết quả đẹp $T_4 = 225\\text{ K}$ không bị sai số làm tròn."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng xác định thực hiện chu trình $(1) \\to (2) \\to (3) \\to (1)$ trên đồ thị $p - V$ như hình vẽ. Biết $T_1 = 300\\text{ K}$. Đoạn $(3) \\to (1)$ là đường thẳng.",
      svg: '<svg viewBox="0 0 380 230" width="380" height="230" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;font-family:sans-serif;font-size:13px;"><defs><marker id="arr-d5-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker><marker id="arr-d5-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker></defs><line x1="60" y1="195" x2="345" y2="195" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d5-ax)"/><line x1="60" y1="195" x2="60" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d5-ax)"/><text x="352" y="199" fill="#0f172a" font-weight="600">V (lít)</text><text x="66" y="24" fill="#0f172a" font-weight="600">p (kPa)</text><text x="48" y="212" fill="#334155">0</text><line x1="160" y1="125" x2="160" y2="195" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="280" y1="55" x2="280" y2="195" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="125" x2="160" y2="125" stroke="#94a3b8" stroke-dasharray="4,4"/><line x1="60" y1="55" x2="160" y2="55" stroke="#94a3b8" stroke-dasharray="4,4"/><text x="156" y="213" fill="#0f172a">3</text><text x="276" y="213" fill="#0f172a">6</text><text x="28" y="129" fill="#0f172a">100</text><text x="28" y="59" fill="#0f172a">200</text><line x1="160" y1="125" x2="160" y2="90" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d5-cy)"/><line x1="160" y1="90" x2="160" y2="55" stroke="#1d4ed8" stroke-width="2.4"/><line x1="160" y1="55" x2="222" y2="55" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d5-cy)"/><line x1="222" y1="55" x2="280" y2="55" stroke="#1d4ed8" stroke-width="2.4"/><line x1="280" y1="55" x2="218" y2="91" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-d5-cy)"/><line x1="218" y1="91" x2="160" y2="125" stroke="#1d4ed8" stroke-width="2.4"/><circle cx="160" cy="125" r="4" fill="#1e3a8a"/><circle cx="160" cy="55" r="4" fill="#1e3a8a"/><circle cx="280" cy="55" r="4" fill="#1e3a8a"/><text x="150" y="143" fill="#0f172a" font-weight="700">(1)</text><text x="150" y="44" fill="#0f172a" font-weight="700">(2)</text><text x="286" y="48" fill="#0f172a" font-weight="700">(3)</text></svg>',
      subQuestions: [
        {
          id: "p4-3-a1",
          label: "a1) Tính nhiệt độ ở trạng thái (2) ($T_2$).",
          answer: 600,
          displayAnswer: "600",
          unit: "K",
          points: 0.25
        },
        {
          id: "p4-3-a2",
          label: "a2) Tính nhiệt độ ở trạng thái (3) ($T_3$).",
          answer: 1200,
          displayAnswer: "1200",
          unit: "K",
          points: 0.25
        },
        {
          id: "p4-3-b",
          label: "b) Tính nhiệt độ của khí tại điểm $M$ thuộc đoạn $(3) \\to (1)$ có $V_M = 4{,}5\\text{ lít}$.",
          answer: 675,
          displayAnswer: "675",
          unit: "K",
          points: 0.5
        },
        {
          id: "p4-3-c",
          label: "c) [Luyện thêm] Tính tỉ số khối lượng riêng của khí ở trạng thái (1) và (3) ($\\rho_1 / \\rho_3$).",
          answer: 2,
          displayAnswer: "2",
          unit: "",
          points: 0,
          isBonus: true
        },
        {
          id: "p4-3-d",
          label: "d) [Luyện thêm] Tính công do khí thực hiện trong quá trình $(2) \\to (3)$.",
          answer: 600,
          displayAnswer: "600",
          unit: "J",
          points: 0,
          isBonus: true
        }
      ],
      explanation: {
        summary: "Đọc từ đồ thị: (1) có $p_1 = 100\\text{ kPa}, V_1 = 3\\text{ lít}, T_1 = 300\\text{ K}$; (2) có $p_2 = 200\\text{ kPa}, V_2 = 3\\text{ lít}$; (3) có $p_3 = 200\\text{ kPa}, V_3 = 6\\text{ lít}$.",
        steps: "<strong>a)</strong> Quá trình $(1) \\to (2)$ đẳng tích: $T_2 = T_1 \\cdot \\frac{p_2}{p_1} = 300 \\cdot \\frac{200}{100} = 600\\text{ K}$.<br/>Quá trình $(2) \\to (3)$ đẳng áp: $T_3 = T_2 \\cdot \\frac{V_3}{V_2} = 600 \\cdot \\frac{6}{3} = 1\\,200\\text{ K}$.<br/><strong>b)</strong> Vì $V_M = 4{,}5\\text{ lít} = \\frac{V_1 + V_3}{2}$ nằm trên đoạn thẳng $(3) \\to (1)$ nên $M$ là trung điểm đoạn thẳng đó $\\Rightarrow p_M = \\frac{p_1 + p_3}{2} = \\frac{100 + 200}{2} = 150\\text{ kPa}$.<br/>Suy ra $T_M = T_1 \\cdot \\frac{p_M V_M}{p_1 V_1} = 300 \\cdot \\frac{150 \\cdot 4{,}5}{100 \\cdot 3} = 675\\text{ K}$.<br/><strong>c)</strong> $\\frac{\\rho_1}{\\rho_3} = \\frac{V_3}{V_1} = \\frac{6}{3} = 2$.<br/><strong>d)</strong> Quá trình $(2) \\to (3)$ là dãn nở đẳng áp nên công do khí thực hiện là $A' = p_2(V_3 - V_2) = 200\\cdot 10^3 \\cdot (6 - 3)\\cdot 10^{-3} = 600\\text{ J}$.",
        analysis: "Nhớ kiểm tra kỹ: $M$ là trung điểm đoạn $(3) \\to (1)$ nhưng $T_M = 675\\text{ K}$ KHÔNG phải trung bình cộng của $T_1 = 300\\text{ K}$ và $T_3 = 1200\\text{ K}$ (vì $T \\propto pV$ là hàm bậc hai theo $V$ dọc theo đường thẳng)."
      }
    }
  ]
};
