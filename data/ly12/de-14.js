window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly12-de-14"] = {
  id: "ly12-de-14",
  grade: 12,
  title: "Đề 14 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 8 Đề CKI – Đề số 4",
  durationMinutes: 45,
  constantsNote: "Cho biết: $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$; $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$; $N_A = 6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$; $T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $1\\text{ atm} = 1{,}013\\cdot 10^{5}\\text{ Pa}$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Tính chất nào sau đây là của chất ở thể lỏng?",
      options: [
        { key: "A", text: "Có thể tích riêng xác định nhưng không có hình dạng riêng." },
        { key: "B", text: "Có hình dạng riêng và thể tích riêng xác định." },
        { key: "C", text: "Không có thể tích riêng và không có hình dạng riêng." },
        { key: "D", text: "Rất dễ nén, luôn chiếm toàn bộ thể tích bình chứa." }
      ],
      answer: "A",
      explanation: {
        summary: "Phân biệt tính chất vĩ mô của các thể rắn, lỏng, khí.",
        steps: "Chất lỏng khó nén nên có thể tích riêng xác định, nhưng các phân tử có thể trượt lên nhau nên chất lỏng không có hình dạng riêng mà mang hình dạng phần bình chứa nó.",
        analysis: "Chọn A. Phương án B là của thể rắn; C và D là của thể khí."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Khi nhiệt độ của một vật tăng lên thì",
      options: [
        { key: "A", text: "thế năng tương tác giữa các phân tử luôn giảm, nội năng của vật giảm." },
        { key: "B", text: "nội năng của vật giảm." },
        { key: "C", text: "động năng của các phân tử cấu tạo nên vật tăng, nội năng của vật tăng." },
        { key: "D", text: "khối lượng của vật tăng." }
      ],
      answer: "C",
      explanation: {
        summary: "Mối quan hệ giữa nhiệt độ, động năng phân tử và nội năng của vật.",
        steps: "Khi nhiệt độ tăng, các phân tử chuyển động nhiệt nhanh hơn nên tổng động năng phân tử tăng, dẫn đến nội năng của vật tăng.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Truyền cho khí trong một xilanh nhiệt lượng $6\\cdot 10^6\\text{ J}$ thì khí nở ra, đẩy pit-tông làm thể tích tăng thêm $0{,}5\\text{ m}^3$. Biết áp suất khí không đổi và bằng $8\\cdot 10^6\\text{ Pa}$. Nội năng của khí",
      options: [
        { key: "A", text: "giảm $2\\cdot 10^6\\text{ J}$." },
        { key: "B", text: "tăng $2\\cdot 10^6\\text{ J}$." },
        { key: "C", text: "tăng $10\\cdot 10^6\\text{ J}$." },
        { key: "D", text: "giảm $10\\cdot 10^6\\text{ J}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Áp dụng định luật I nhiệt động lực học $\\Delta U = Q + A$ với khí nhận nhiệt ($Q > 0$) và dãn nở sinh công ($A < 0$).",
        steps: "Khí nhận nhiệt: $Q = +6\\cdot 10^6\\text{ J}$.<br>Khí dãn nở đẳng áp nên thực hiện công $A' = p\\Delta V = 8\\cdot 10^6\\cdot 0{,}5 = 4\\cdot 10^6\\text{ J} \\Rightarrow A = -4\\cdot 10^6\\text{ J}$.<br>Độ biến thiên nội năng: $\\Delta U = Q + A = 6\\cdot 10^6 - 4\\cdot 10^6 = +2\\cdot 10^6\\text{ J}$ (nội năng tăng $2\\cdot 10^6\\text{ J}$).",
        analysis: "Chọn B. Bẫy quy ước dấu: nếu cộng nhầm $6 + 4 = 10$ sẽ rơi vào phương án C."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Ở áp suất tiêu chuẩn, nhiệt độ của nước đá đang tan trong thang Kelvin xấp xỉ bằng",
      options: [
        { key: "A", text: "$0\\text{ K}$." },
        { key: "B", text: "$100\\text{ K}$." },
        { key: "C", text: "$373\\text{ K}$." },
        { key: "D", text: "$273\\text{ K}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Đổi nhiệt độ nước đá đang tan ($0^\\circ\\text{C}$) sang thang Kelvin.",
        steps: "$T = t + 273 = 0 + 273 = 273\\text{ K}$ (chính xác là $273{,}15\\text{ K}$).",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Cung cấp nhiệt lượng $8400\\text{ J}$ cho $200\\text{ g}$ một chất lỏng thì nhiệt độ của nó tăng thêm $10^\\circ\\text{C}$. Nhiệt dung riêng của chất lỏng đó là",
      options: [
        { key: "A", text: "$4200\\text{ J/(kg}\\cdot\\text{K)}$." },
        { key: "B", text: "$420\\text{ J/(kg}\\cdot\\text{K)}$." },
        { key: "C", text: "$42000\\text{ J/(kg}\\cdot\\text{K)}$." },
        { key: "D", text: "$840\\text{ J/(kg}\\cdot\\text{K)}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Cho $Q = 8400\\text{ J}$, $m = 200\\text{ g} = 0{,}2\\text{ kg}$, $\\Delta t = 10^\\circ\\text{C}$. Tìm $c$.",
        steps: "Từ $Q = mc\\Delta t \\Rightarrow c = \\frac{Q}{m\\Delta t} = \\frac{8400}{0{,}2\\cdot 10} = 4200\\text{ J/(kg}\\cdot\\text{K)}$.",
        analysis: "Chọn A. Giá trị $4200\\text{ J/(kg}\\cdot\\text{K)}$ cũng chính là nhiệt dung riêng quen thuộc của nước."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Khí lí tưởng là chất khí trong đó các phân tử",
      options: [
        { key: "A", text: "có thể tích riêng đáng kể và luôn hút nhau." },
        { key: "B", text: "được coi là chất điểm và chỉ tương tác với nhau khi va chạm." },
        { key: "C", text: "đứng yên khi nhiệt độ không đổi." },
        { key: "D", text: "luôn đẩy nhau với lực rất lớn." }
      ],
      answer: "B",
      explanation: {
        summary: "Nêu đúng các giả thiết của mô hình khí lí tưởng.",
        steps: "Trong mô hình khí lí tưởng, các phân tử được xem là chất điểm (bỏ qua thể tích riêng) và chỉ tương tác với nhau khi va chạm đàn hồi.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Đơn vị nào sau đây <strong>không phải</strong> là đơn vị của áp suất?",
      options: [
        { key: "A", text: "$\\text{Pa}$." },
        { key: "B", text: "$\\text{atm}$." },
        { key: "C", text: "$\\text{N}\\cdot\\text{m}$." },
        { key: "D", text: "$\\text{mmHg}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Nhận diện đơn vị đo áp suất.",
        steps: "Áp suất $p = \\frac{F}{S}$ có đơn vị là $\\text{N/m}^2$ ($\\text{Pa}$), $\\text{atm}$, $\\text{mmHg}$, $\\text{bar}$... Còn $\\text{N}\\cdot\\text{m}$ là đơn vị của công ($\\text{J}$) hoặc mômen lực.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Quá trình biến đổi trạng thái của một lượng khí xác định trong đó nhiệt độ được giữ không đổi gọi là quá trình",
      options: [
        { key: "A", text: "đẳng tích." },
        { key: "B", text: "đẳng áp." },
        { key: "C", text: "đoạn nhiệt." },
        { key: "D", text: "đẳng nhiệt." }
      ],
      answer: "D",
      explanation: {
        summary: "Định nghĩa quá trình đẳng nhiệt.",
        steps: "Quá trình biến đổi trạng thái mà nhiệt độ $T$ được giữ không đổi gọi là quá trình đẳng nhiệt.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Hình bên là đồ thị biểu diễn hai đường đẳng áp của cùng một lượng khí xác định trong hệ toạ độ $(V, T)$. Mối quan hệ đúng giữa $p_1$ và $p_2$ là",
      image: "assets/images/ly12-bo8/image6.png",
      options: [
        { key: "A", text: "$p_1 > p_2$." },
        { key: "B", text: "$p_1 < p_2$." },
        { key: "C", text: "$p_1 = p_2$." },
        { key: "D", text: "$p_1 \\ge p_2$." }
      ],
      answer: "B",
      explanation: {
        summary: "So sánh áp suất hai đường đẳng áp trên đồ thị $(V, T)$.",
        steps: "Từ $pV = nRT \\Rightarrow V = \\left(\\frac{nR}{p}\\right)T$. Đường $p_1$ nằm phía trên nên có hệ số góc lớn hơn: $\\frac{nR}{p_1} > \\frac{nR}{p_2} \\Rightarrow p_1 < p_2$.<br>Cách nhanh: kẻ đường thẳng đứng $T = \\text{const}$ cắt hai đường, ta thấy $V_1 > V_2$; theo định luật Boyle ($pV = \\text{const}$) suy ra $p_1 < p_2$.",
        analysis: "Chọn B. Bẫy trực giác: nhiều học sinh thấy đường $p_1$ nằm cao hơn nên đoán nhầm $p_1 > p_2$."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Áp suất khí trong lốp xe máy là $2\\text{ atm}$ khi nhiệt độ là $25^\\circ\\text{C}$. Giữa trưa nắng, nhiệt độ khí trong lốp là $50^\\circ\\text{C}$. Coi thể tích lốp không đổi, áp suất khí trong lốp lúc này xấp xỉ bằng",
      options: [
        { key: "A", text: "$2{,}17\\text{ atm}$." },
        { key: "B", text: "$4{,}00\\text{ atm}$." },
        { key: "C", text: "$1{,}85\\text{ atm}$." },
        { key: "D", text: "$2{,}50\\text{ atm}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Quá trình đẳng tích: $p_1 = 2\\text{ atm}$, $T_1 = 25 + 273 = 298\\text{ K}$, $T_2 = 50 + 273 = 323\\text{ K}$.",
        steps: "$p_2 = p_1\\cdot\\frac{T_2}{T_1} = 2\\cdot\\frac{323}{298} \\approx 2{,}17\\text{ atm}$.",
        analysis: "Chọn A. Bẫy quen thuộc: dùng độ C chia $50/25 = 2$ rồi nhân ra $4{,}00\\text{ atm}$ (phương án B)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Xét một lượng khí lí tưởng xác định. Hệ thức nào sau đây <strong>không phù hợp</strong> với phương trình trạng thái của khí lí tưởng?",
      options: [
        { key: "A", text: "$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$." },
        { key: "B", text: "$\\frac{pV}{T} = \\text{hằng số}$." },
        { key: "C", text: "$pV$ tỉ lệ thuận với $T$." },
        { key: "D", text: "$\\frac{p_1 V_2}{T_1} = \\frac{p_2 V_1}{T_2}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Kiểm tra các cách viết tương đương của phương trình trạng thái khí lí tưởng.",
        steps: "Phương trình trạng thái chuẩn là $\\frac{pV}{T} = \\text{hằng số} \\Leftrightarrow \\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$ và $pV \\propto T$. Hệ thức D bị tráo nhầm chỉ số $V_1$ và $V_2$.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một bình có dung tích $8{,}31\\text{ lít}$ chứa $11\\text{ g}$ một chất khí ở nhiệt độ $27^\\circ\\text{C}$, áp suất $0{,}75\\cdot 10^5\\text{ Pa}$. Chất khí trong bình là",
      options: [
        { key: "A", text: "$\\text{O}_2$ ($M = 32\\text{ g/mol}$)." },
        { key: "B", text: "$\\text{N}_2$ ($M = 28\\text{ g/mol}$)." },
        { key: "C", text: "$\\text{CO}_2$ ($M = 44\\text{ g/mol}$)." },
        { key: "D", text: "$\\text{H}_2$ ($M = 2\\text{ g/mol}$)." }
      ],
      answer: "C",
      explanation: {
        summary: "Tính khối lượng mol $M$ từ phương trình Clapeyron: $V = 8{,}31\\cdot 10^{-3}\\text{ m}^3$, $m = 11\\text{ g}$, $T = 300\\text{ K}$, $p = 0{,}75\\cdot 10^5\\text{ Pa}$.",
        steps: "Số mol khí: $n = \\frac{pV}{RT} = \\frac{0{,}75\\cdot 10^5\\cdot 8{,}31\\cdot 10^{-3}}{8{,}31\\cdot 300} = \\frac{75}{300} = 0{,}25\\text{ mol}$.<br>Khối lượng mol: $M = \\frac{m}{n} = \\frac{11}{0{,}25} = 44\\text{ g/mol} \\Rightarrow \\text{CO}_2$.",
        analysis: "Chọn C."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một quả bóng có dung tích $2\\text{ lít}$, ban đầu chứa không khí ở áp suất $1\\text{ atm}$. Dùng bơm tay, mỗi lần bơm đưa được $100\\text{ cm}^3$ không khí ở áp suất $1\\text{ atm}$ vào bóng. Coi nhiệt độ không khí không đổi và dung tích quả bóng không đổi.",
      statements: [
        {
          key: "a",
          text: "Có thể áp dụng định luật Boyle cho lượng khí gồm khí có sẵn trong bóng và khí được bơm vào.",
          answer: true,
          explanation: "Đúng. Xét chung toàn bộ lượng khí có sẵn trong bóng và lượng khí sẽ bơm vào như một khối khí xác định ở nhiệt độ không đổi."
        },
        {
          key: "b",
          text: "Sau $10$ lần bơm, tổng thể tích không khí (đo ở áp suất $1\\text{ atm}$) đã được đưa vào bóng là $1\\text{ lít}$.",
          answer: true,
          explanation: "Đúng. $V_{\\text{bơm}} = 10\\cdot 100\\text{ cm}^3 = 1000\\text{ cm}^3 = 1\\text{ lít}$."
        },
        {
          key: "c",
          text: "Sau $10$ lần bơm, áp suất khí trong bóng là $2\\text{ atm}$.",
          answer: false,
          explanation: "Sai. Tổng thể tích ở $1\\text{ atm}$ là $V_1 = 2 + 1 = 3\\text{ lít}$. Nén vào bóng $2\\text{ lít}$: $p = \\frac{1\\cdot 3}{2} = 1{,}5\\text{ atm}$."
        },
        {
          key: "d",
          text: "Để áp suất khí trong bóng đạt $3\\text{ atm}$ thì cần bơm $40$ lần.",
          answer: true,
          explanation: "Đúng. $1\\cdot(2 + 0{,}1N) = 3\\cdot 2 = 6 \\Rightarrow 0{,}1N = 4 \\Rightarrow N = 40$ lần."
        }
      ],
      explanation: {
        summary: "Bài toán bơm bóng đẳng nhiệt có sẵn khí ban đầu trong bóng: $V = 2\\text{ lít}$, $v = 0{,}1\\text{ lít}$, $p_0 = 1\\text{ atm}$.",
        steps: "Phương trình Boyle cho $N$ lần bơm: $p_0(V + Nv) = pV \\Rightarrow p = p_0\\left(1 + \\frac{Nv}{V}\\right)$.<br>• Với $N = 10$: $V_{\\text{bơm}} = 10\\cdot 0{,}1 = 1\\text{ lít}$; $p = 1\\cdot(1 + 1/2) = 1{,}5\\text{ atm}$.<br>• Với $p = 3\\text{ atm}$: $1 + \\frac{0{,}1N}{2} = 3 \\Rightarrow 0{,}05N = 2 \\Rightarrow N = 40$ lần.",
        analysis: "Kết quả: a) Đúng, b) Đúng, c) Sai, d) Đúng. Lưu ý đừng quên lượng khí $V = 2\\text{ lít}$ có sẵn ban đầu trong bóng!"
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một bình kín có thể tích $10\\text{ lít}$ chứa $3{,}01\\cdot 10^{23}$ phân tử khí nitrogen ở nhiệt độ $27^\\circ\\text{C}$, coi là khí lí tưởng.",
      statements: [
        {
          key: "a",
          text: "Lượng khí trong bình là $0{,}5\\text{ mol}$.",
          answer: true,
          explanation: "Đúng. $n = \\frac{N}{N_A} = \\frac{3{,}01\\cdot 10^{23}}{6{,}02\\cdot 10^{23}} = 0{,}5\\text{ mol}$."
        },
        {
          key: "b",
          text: "Áp suất khí trong bình xấp xỉ $2{,}49\\cdot 10^5\\text{ Pa}$.",
          answer: false,
          explanation: "Sai. $p = \\frac{nRT}{V} = \\frac{0{,}5\\cdot 8{,}31\\cdot 300}{0{,}01} \\approx 1{,}25\\cdot 10^5\\text{ Pa}$."
        },
        {
          key: "c",
          text: "Tổng động năng tịnh tiến của các phân tử khí trong bình xấp xỉ $3{,}74\\text{ kJ}$.",
          answer: false,
          explanation: "Sai. $W_{\\text{đ}} = \\frac{3}{2}nRT = 1{,}5\\cdot 0{,}5\\cdot 8{,}31\\cdot 300 \\approx 1870\\text{ J} = 1{,}87\\text{ kJ}$."
        },
        {
          key: "d",
          text: "Nếu giữ nguyên thể tích và tăng nhiệt độ khí thêm $100^\\circ\\text{C}$ thì áp suất khí xấp xỉ $1{,}66\\cdot 10^5\\text{ Pa}$.",
          answer: true,
          explanation: "Đúng. $T_2 = 300 + 100 = 400\\text{ K} \\Rightarrow p_2 = p_1\\frac{400}{300} = 1{,}2465\\cdot 10^5\\cdot\\frac{4}{3} \\approx 1{,}66\\cdot 10^5\\text{ Pa}$."
        }
      ],
      explanation: {
        summary: "Cho $V = 0{,}01\\text{ m}^3$, $N = 3{,}01\\cdot 10^{23}$, $T_1 = 300\\text{ K}$.",
        steps: "a) $n = \\frac{3{,}01\\cdot 10^{23}}{6{,}02\\cdot 10^{23}} = 0{,}5\\text{ mol}$.<br>b) $p_1 = \\frac{nRT_1}{V} = \\frac{0{,}5\\cdot 8{,}31\\cdot 300}{0{,}01} = 1{,}2465\\cdot 10^5\\text{ Pa} \\approx 1{,}25\\cdot 10^5\\text{ Pa}$.<br>c) $W_{\\text{đ tổng}} = \\frac{3}{2}nRT_1 = 1869{,}75\\text{ J} \\approx 1{,}87\\text{ kJ}$.<br>d) Tăng thêm $100^\\circ\\text{C}$ ứng với $\\Delta T = 100\\text{ K} \\Rightarrow T_2 = 400\\text{ K}$. Đẳng tích: $p_2 = 1{,}2465\\cdot 10^5\\cdot\\frac{400}{300} = 1{,}662\\cdot 10^5\\text{ Pa} \\approx 1{,}66\\cdot 10^5\\text{ Pa}$.",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Sai, d) Đúng. Ý b) và c) đều bị nhân đôi so với kết quả đúng (bẫy quên hệ số $n = 0{,}5\\text{ mol}$)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một ngày mùa đông ở Sa Pa, nhiệt độ ngoài trời là $-2^\\circ\\text{C}$. Nhiệt độ này theo thang Kelvin bằng bao nhiêu $\\text{K}$? (Lấy $T = t + 273$)",
      answer: 271,
      displayAnswer: "271",
      tolerance: 0.1,
      unit: "K",
      explanation: {
        summary: "Đổi $t = -2^\\circ\\text{C}$ sang thang Kelvin.",
        steps: "$T = -2 + 273 = 271\\text{ K}$.",
        analysis: "Đáp án: $271$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Dẫn $20\\text{ g}$ hơi nước ở $100^\\circ\\text{C}$ vào một bình chứa $500\\text{ g}$ nước ở $15^\\circ\\text{C}$. Biết nhiệt hoá hơi riêng của nước là $2{,}26\\cdot 10^6\\text{ J/kg}$, nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua sự trao đổi nhiệt với bình và môi trường. Nhiệt độ của nước khi cân bằng nhiệt là bao nhiêu $^\\circ\\text{C}$? (Làm tròn đến phần nguyên)",
      answer: 39,
      displayAnswer: "39",
      tolerance: 0.2,
      unit: "$^\\circ\\text{C}$",
      explanation: {
        summary: "Hơi nước $m_1 = 0{,}02\\text{ kg}$ ở $100^\\circ\\text{C}$ ngưng tụ hoàn toàn thành nước $100^\\circ\\text{C}$ rồi nguội xuống $t$; nước lạnh $m_2 = 0{,}5\\text{ kg}$ tăng từ $15^\\circ\\text{C}$ lên $t$.",
        steps: "$Q_{\\text{tỏa}} = m_1 L + m_1 c(100 - t) = 0{,}02\\cdot 2{,}26\\cdot 10^6 + 0{,}02\\cdot 4200(100 - t) = 45200 + 84(100 - t) = 53600 - 84t$.<br>$Q_{\\text{thu}} = m_2 c(t - 15) = 0{,}5\\cdot 4200(t - 15) = 2100t - 31500$.<br>Cân bằng nhiệt: $53600 - 84t = 2100t - 31500 \\Rightarrow 2184t = 85100 \\Rightarrow t \\approx 38{,}97^\\circ\\text{C} \\approx 39^\\circ\\text{C}$.",
        analysis: "Đáp án: $39$. Lỗi hay gặp: quên phần nhiệt toả ra khi nước vừa ngưng tụ ở $100^\\circ\\text{C}$ hạ xuống nhiệt độ cân bằng $t$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Đun nóng đẳng tích một lượng khí ở $27^\\circ\\text{C}$ sao cho áp suất của nó tăng lên $1{,}5$ lần. Nhiệt độ của khí sau khi đun nóng là bao nhiêu $^\\circ\\text{C}$?",
      answer: 177,
      displayAnswer: "177",
      tolerance: 0.1,
      unit: "$^\\circ\\text{C}$",
      explanation: {
        summary: "Quá trình đẳng tích, $T_1 = 27 + 273 = 300\\text{ K}$, $p_2 = 1{,}5p_1$.",
        steps: "$T_2 = T_1\\cdot\\frac{p_2}{p_1} = 300\\cdot 1{,}5 = 450\\text{ K} \\Rightarrow t_2 = 450 - 273 = 177^\\circ\\text{C}$.",
        analysis: "Đáp án: $177$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một phòng học có kích thước $8\\text{ m} \\times 5\\text{ m} \\times 4\\text{ m}$, thông với bên ngoài. Buổi sáng, không khí trong phòng có nhiệt độ $17^\\circ\\text{C}$, áp suất $76\\text{ cmHg}$; buổi trưa nhiệt độ là $27^\\circ\\text{C}$, áp suất $78\\text{ cmHg}$. Biết khối lượng riêng của không khí ở điều kiện tiêu chuẩn ($0^\\circ\\text{C}$; $76\\text{ cmHg}$) là $1{,}29\\text{ kg/m}^3$. Từ sáng đến trưa, khối lượng không khí trong phòng đã giảm đi bao nhiêu $\\text{kg}$? (Làm tròn đến hàng phần trăm)",
      answer: 1.53,
      displayAnswer: "1,53",
      tolerance: 0.02,
      unit: "kg",
      explanation: {
        summary: "Thể tích phòng $V = 8\\cdot 5\\cdot 4 = 160\\text{ m}^3$. Tính khối lượng không khí trong phòng buổi sáng và buổi trưa thông qua khối lượng riêng $\\rho = \\rho_0\\frac{p}{p_0}\\frac{T_0}{T}$.",
        steps: "Ở ĐKTC: $T_0 = 273\\text{ K}$, $p_0 = 76\\text{ cmHg}$, $\\rho_0 = 1{,}29\\text{ kg/m}^3$.<br>• Buổi sáng ($T_1 = 290\\text{ K}, p_1 = 76\\text{ cmHg}$):<br>$m_1 = \\rho_0\\frac{p_1}{p_0}\\frac{T_0}{T_1}V = 1{,}29\\cdot\\frac{76}{76}\\cdot\\frac{273}{290}\\cdot 160 \\approx 194{,}3007\\text{ kg}$.<br>• Buổi trưa ($T_2 = 300\\text{ K}, p_2 = 78\\text{ cmHg}$):<br>$m_2 = \\rho_0\\frac{p_2}{p_0}\\frac{T_0}{T_2}V = 1{,}29\\cdot\\frac{78}{76}\\cdot\\frac{273}{300}\\cdot 160 \\approx 192{,}7667\\text{ kg}$.<br>• Khối lượng không khí giảm đi: $\\Delta m = m_1 - m_2 \\approx 1{,}534\\text{ kg} \\approx 1{,}53\\text{ kg}$.",
        analysis: "Đáp án: $1{,}53$. Bài toán khó ở chỗ cả áp suất $p$ và nhiệt độ $T$ đều thay đổi đồng thời; cần giữ nhiều chữ số thập phân ở bước trung gian trước khi trừ."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Tính nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $2\\text{ kg}$ nhôm ở $20^\\circ\\text{C}$. Biết nhôm nóng chảy ở $658^\\circ\\text{C}$; nhiệt dung riêng của nhôm là $880\\text{ J/(kg}\\cdot\\text{K)}$; nhiệt nóng chảy riêng của nhôm là $3{,}97\\cdot 10^5\\text{ J/kg}$.",
      subQuestions: [
        {
          id: "p4-1a",
          label: "Nhiệt lượng cần cung cấp $Q$ (tính theo đơn vị $\\text{kJ}$)",
          answer: 1916.88,
          displayAnswer: "1916,88",
          tolerance: 1,
          unit: "kJ",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Cần 2 giai đoạn: đun nóng $2\\text{ kg}$ nhôm từ $20^\\circ\\text{C}$ lên nhiệt độ nóng chảy $658^\\circ\\text{C}$, sau đó làm nóng chảy hoàn toàn ở $658^\\circ\\text{C}$.",
        steps: "$Q_1 = mc(t_{\\text{nc}} - t_0) = 2\\cdot 880\\cdot(658 - 20) = 1\\,122\\,880\\text{ J}$.<br>$Q_2 = m\\lambda = 2\\cdot 3{,}97\\cdot 10^5 = 794\\,000\\text{ J}$.<br>Tổng nhiệt lượng: $Q = Q_1 + Q_2 = 1\\,916\\,880\\text{ J} = 1916{,}88\\text{ kJ}$.",
        analysis: "Không quên giai đoạn nung nóng khối nhôm trước khi nóng chảy."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một lượng khí ở trạng thái $(1)$ có áp suất $1\\text{ atm}$, thể tích $10\\text{ lít}$, nhiệt độ $27^\\circ\\text{C}$. Biến đổi lượng khí đến trạng thái $(2)$ có áp suất $2\\text{ atm}$, thể tích $6\\text{ lít}$. Tính nhiệt độ của khí ở trạng thái $(2)$ theo đơn vị $^\\circ\\text{C}$.",
      subQuestions: [
        {
          id: "p4-2a",
          label: "Nhiệt độ $t_2$ ở trạng thái (2)",
          answer: 87,
          displayAnswer: "87",
          tolerance: 0.1,
          unit: "$^\\circ\\text{C}$",
          points: 1.0,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Áp dụng phương trình trạng thái khí lí tưởng với $T_1 = 27 + 273 = 300\\text{ K}$.",
        steps: "$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} \\Rightarrow T_2 = T_1\\cdot\\frac{p_2 V_2}{p_1 V_1} = 300\\cdot\\frac{2\\cdot 6}{1\\cdot 10} = 360\\text{ K}$.<br>Đổi sang $^\\circ\\text{C}$: $t_2 = 360 - 273 = 87^\\circ\\text{C}$.",
        analysis: "Nhớ đổi kết quả cuối từ Kelvin sang $^\\circ\\text{C}$ theo đúng yêu cầu đề bài."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt: "Một lượng khí lí tưởng thực hiện chu trình $(1) \\to (2) \\to (3) \\to (1)$ được biểu diễn trong hệ toạ độ $(p, V)$ như hình vẽ, trong đó $(1) \\to (2)$ là quá trình đẳng nhiệt. Biết nhiệt độ ở trạng thái $(1)$ là $t_1 = 327^\\circ\\text{C}$. Tính áp suất $p_2$ và nhiệt độ $T_3$.",
      image: "assets/images/ly12-bo8/image7.png",
      subQuestions: [
        {
          id: "p4-3a",
          label: "Áp suất $p_2$ ở trạng thái (2)",
          answer: 1,
          displayAnswer: "1",
          tolerance: 0.02,
          unit: "atm",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-3b",
          label: "Nhiệt độ $T_3$ ở trạng thái (3)",
          answer: 150,
          displayAnswer: "150",
          tolerance: 0.5,
          unit: "K",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Đọc từ đồ thị $(p, V)$: $p_1 = 4\\text{ atm}, V_1 = 2\\text{ lít}, T_1 = 327 + 273 = 600\\text{ K}$; $V_2 = 8\\text{ lít}, T_2 = T_1 = 600\\text{ K}$; $V_3 = 2\\text{ lít}, p_3 = p_2$.",
        steps: "• Quá trình $(1) \\to (2)$ đẳng nhiệt: $p_1 V_1 = p_2 V_2 \\Rightarrow p_2 = \\frac{4\\cdot 2}{8} = 1\\text{ atm}$.<br>• Quá trình $(2) \\to (3)$ đẳng áp ($p_3 = p_2 = 1\\text{ atm}$): $\\frac{V_2}{T_2} = \\frac{V_3}{T_3} \\Rightarrow T_3 = T_2\\cdot\\frac{V_3}{V_2} = 600\\cdot\\frac{2}{8} = 150\\text{ K}$.",
        analysis: "Kiểm tra chéo bằng quá trình đẳng tích $(3) \\to (1)$: $T_3 = T_1\\cdot\\frac{p_3}{p_1} = 600\\cdot\\frac{1}{4} = 150\\text{ K}$ (khớp tuyệt đối)."
      }
    }
  ]
};
