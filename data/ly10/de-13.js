window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly10-de-13"] = {
  id: "ly10-de-13",
  grade: 10,
  title: "Đề 13 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 6 Đề TSA – Đề số 5",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$. Bỏ qua sức cản của không khí.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Phát biểu nào sau đây là đúng khi nói về độ dịch chuyển và quãng đường đi được của một vật chuyển động?",
      options: [
        { key: "A", text: "Độ dịch chuyển là đại lượng vô hướng, luôn nhận giá trị dương." },
        { key: "B", text: "Quãng đường đi được là đại lượng vectơ, cho biết cả độ dài và hướng chuyển động." },
        { key: "C", text: "Độ dịch chuyển là đại lượng vectơ, còn quãng đường đi được là đại lượng vô hướng." },
        { key: "D", text: "Trong mọi chuyển động, độ lớn của độ dịch chuyển luôn bằng quãng đường đi được." }
      ],
      answer: "C",
      explanation: {
        summary: "Phân biệt bản chất giữa độ dịch chuyển $\\vec{d}$ và quãng đường đi được $s$.",
        steps: "Độ dịch chuyển là đại lượng vectơ (cho biết cả độ dài và hướng thay đổi vị trí, có thể dương, âm hoặc bằng $0$ trên trục tọa độ). Quãng đường đi được là đại lượng vô hướng, luôn không âm.",
        analysis: "Chọn C. Độ lớn độ dịch chuyển chỉ bằng quãng đường đi được khi vật chuyển động thẳng và không đổi chiều."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một vận động viên chạy bộ trên đường thẳng gồm hai giai đoạn: giai đoạn đầu chạy $450\\text{ m}$ trong $50\\text{ s}$, giai đoạn sau chạy tiếp $750\\text{ m}$ trong $100\\text{ s}$ (không nghỉ và không đổi chiều). Tốc độ trung bình của vận động viên trên cả quãng đường chạy là",
      options: [
        { key: "A", text: "$7,5\\text{ m/s}$." },
        { key: "B", text: "$8\\text{ m/s}$." },
        { key: "C", text: "$8,25\\text{ m/s}$." },
        { key: "D", text: "$9\\text{ m/s}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Cho $s_1 = 450\\text{ m}, t_1 = 50\\text{ s}$ và $s_2 = 750\\text{ m}, t_2 = 100\\text{ s}$. Tính tốc độ trung bình trên cả quãng đường.",
        steps: "Tổng quãng đường: $s = s_1 + s_2 = 450 + 750 = 1200\\text{ m}$.<br/>Tổng thời gian: $t = t_1 + t_2 = 50 + 100 = 150\\text{ s}$.<br/>Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{1200}{150} = 8\\text{ m/s}$.",
        analysis: "Chọn B. Bẫy là tính $v_1 = 9\\text{ m/s}$, $v_2 = 7,5\\text{ m/s}$ rồi lấy trung bình cộng $(9 + 7,5)/2 = 8,25\\text{ m/s}$ (đáp án C – sai vì $t_1 \\ne t_2$)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một xe đồ chơi chuyển động thẳng được cho như hình vẽ bên. Phát biểu nào sau đây là đúng?",
      image: "assets/images/ly10-tsa/de5_tsa3.png",
      options: [
        { key: "A", text: "Trong $4\\text{ s}$ đầu, xe đứng yên tại vị trí cách gốc $20\\text{ m}$." },
        { key: "B", text: "Từ giây thứ $4$ đến giây thứ $6$, xe chuyển động thẳng đều với vận tốc $20\\text{ m/s}$." },
        { key: "C", text: "Tổng quãng đường xe đi được trong suốt $10\\text{ s}$ là $0\\text{ m}$." },
        { key: "D", text: "Sau $10\\text{ s}$, xe quay trở về đúng vị trí xuất phát và độ dịch chuyển tổng cộng bằng $0$." }
      ],
      answer: "D",
      explanation: {
        summary: "Đọc và phân tích từng đoạn của đồ thị độ dịch chuyển – thời gian ($d - t$).",
        steps: "Từ đồ thị:<br/>• $0 \\to 4\\text{ s}$: xe đi thẳng đều theo chiều dương từ $d = 0$ đến $d = 20\\text{ m}$ với $v = \\frac{20}{4} = 5\\text{ m/s}$.<br/>• $4 \\to 6\\text{ s}$: $d = 20\\text{ m}$ không đổi nên xe đứng yên.<br/>• $6 \\to 10\\text{ s}$: xe quay ngược chiều dương trở về $d = 0\\text{ m}$.<br/>Sau $10\\text{ s}$, điểm cuối trùng điểm đầu nên độ dịch chuyển tổng cộng bằng $0$, còn tổng quãng đường là $20 + 20 = 40\\text{ m}$.",
        analysis: "Chọn D. Phân biệt rõ: độ dịch chuyển bằng $0$ khi về chỗ cũ, nhưng quãng đường đi được là $40\\text{ m}$ (nên C sai)."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong chuyển động thẳng biến đổi đều, đại lượng nào sau đây không đổi theo thời gian?",
      options: [
        { key: "A", text: "Gia tốc." },
        { key: "B", text: "Vận tốc tức thời." },
        { key: "C", text: "Độ dịch chuyển." },
        { key: "D", text: "Quãng đường đi được trong mỗi giây liên tiếp." }
      ],
      answer: "A",
      explanation: {
        summary: "Định nghĩa chuyển động thẳng biến đổi đều.",
        steps: "Chuyển động thẳng biến đổi đều là chuyển động thẳng có vận tốc tức thời tăng đều hoặc giảm đều theo thời gian, tức là vectơ gia tốc $\\vec{a}$ không đổi theo thời gian.",
        analysis: "Chọn A. Vận tốc tức thời, độ dịch chuyển và quãng đường đi trong mỗi giây liên tiếp đều thay đổi theo thời gian."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một đoàn tàu đang chạy thẳng với vận tốc $15\\text{ m/s}$ thì tăng tốc đều đặn, sau $10\\text{ s}$ vận tốc của tàu đạt $25\\text{ m/s}$. Gia tốc của đoàn tàu có độ lớn bằng",
      options: [
        { key: "A", text: "$0,5\\text{ m/s}^2$." },
        { key: "B", text: "$2,5\\text{ m/s}^2$." },
        { key: "C", text: "$1,0\\text{ m/s}^2$." },
        { key: "D", text: "$4,0\\text{ m/s}^2$." }
      ],
      answer: "C",
      explanation: {
        summary: "Cho $v_0 = 15\\text{ m/s}$, $v = 25\\text{ m/s}$, $\\Delta t = 10\\text{ s}$. Tính gia tốc $a$.",
        steps: "Chọn chiều dương là chiều chuyển động của đoàn tàu:<br/>$a = \\frac{v - v_0}{\\Delta t} = \\frac{25 - 15}{10} = \\frac{10}{10} = 1,0\\text{ m/s}^2$.",
        analysis: "Chọn C. Tránh lấy $v/t = 25/10 = 2,5$ (quên trừ $v_0$) hay $(v + v_0)/t = 4,0$."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Tại cùng một nơi trên Trái Đất và ở gần mặt đất, khi bỏ qua sức cản của không khí, mọi vật rơi tự do đều có",
      options: [
        { key: "A", text: "vận tốc không đổi trong suốt quá trình rơi." },
        { key: "B", text: "cùng một gia tốc rơi tự do $g$ hướng thẳng đứng từ trên xuống." },
        { key: "C", text: "gia tốc tỉ lệ thuận với khối lượng của vật." },
        { key: "D", text: "thời gian rơi tỉ lệ thuận với độ cao thả vật." }
      ],
      answer: "B",
      explanation: {
        summary: "Tính chất cơ bản của gia tốc rơi tự do $g$.",
        steps: "Tại cùng một nơi trên Trái Đất và gần mặt đất (bỏ qua sức cản không khí), mọi vật rơi tự do đều có cùng gia tốc $\\vec{g}$ hướng thẳng đứng từ trên xuống dưới, không phụ thuộc vào khối lượng của vật.",
        analysis: "Chọn B. Đáp án D sai vì $t = \\sqrt{2h/g}$ tỉ lệ thuận với căn bậc hai của độ cao $h$, không phải tỉ lệ thuận với $h$."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một vật được ném theo phương ngang từ độ cao $h$ với vận tốc ban đầu $v_0$ tại nơi có gia tốc rơi tự do $g$ (bỏ qua sức cản của không khí). Quỹ đạo chuyển động của vật có dạng",
      options: [
        { key: "A", text: "một đường thẳng nằm ngang." },
        { key: "B", text: "một đường thẳng thẳng đứng." },
        { key: "C", text: "một cung tròn." },
        { key: "D", text: "một nhánh của đường parabol." }
      ],
      answer: "D",
      explanation: {
        summary: "Dạng quỹ đạo của chuyển động ném ngang.",
        steps: "Từ $x = v_0 t$ và $y = \\frac{1}{2}gt^2$, khử $t$ ta thu được phương trình quỹ đạo: $y = \\frac{g}{2v_0^2}x^2$.<br/>Đây là phương trình của một nhánh parabol có đỉnh tại vị trí ném.",
        analysis: "Chọn D. Quỹ đạo ném ngang là một nhánh parabol, không phải cung tròn hay đường thẳng."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hai lực đồng quy có độ lớn $F_1 = 15\\text{ N}$ và $F_2 = 15\\text{ N}$ hợp với nhau một góc $\\alpha = 120^\\circ$. Độ lớn hợp lực của hai lực này bằng",
      options: [
        { key: "A", text: "$15\\text{ N}$." },
        { key: "B", text: "$30\\text{ N}$." },
        { key: "C", text: "$0\\text{ N}$." },
        { key: "D", text: "$15\\sqrt{2}\\text{ N}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy cùng độ lớn $F_1 = F_2 = 15\\text{ N}$ hợp với nhau góc $\\alpha = 120^\\circ$.",
        steps: "Áp dụng công thức tổng hợp lực:<br/>$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha} = \\sqrt{15^2 + 15^2 + 2 \\times 15 \\times 15 \\times (-0,5)} = \\sqrt{225} = 15\\text{ N}$.",
        analysis: "Chọn A. Ghi nhớ trường hợp đặc biệt rất hay thi: khi $F_1 = F_2$ và $\\alpha = 120^\\circ$ thì $F = F_1 = F_2$."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Khi một ô tô đang chạy nhanh trên đường thẳng bỗng rẽ gấp sang bên trái, hành khách ngồi trên xe bị nghiêng người sang bên phải. Hiện tượng này được giải thích bằng",
      options: [
        { key: "A", text: "lực ma sát giữa ghế và hành khách đẩy người sang phải." },
        { key: "B", text: "trọng lực tác dụng lên hành khách bị lệch sang bên phải." },
        { key: "C", text: "quán tính làm cơ thể hành khách có xu hướng tiếp tục chuyển động thẳng theo hướng cũ." },
        { key: "D", text: "lực hút của Trái Đất tăng lên khi xe chuyển hướng." }
      ],
      answer: "C",
      explanation: {
        summary: "Giải thích hiện tượng hành khách nghiêng người khi xe rẽ gấp bằng Định luật I Newton.",
        steps: "Khi ô tô đột ngột rẽ sang trái, phần thân trên của hành khách do quán tính vẫn có xu hướng giữ nguyên vận tốc theo hướng thẳng ban đầu, nên so với thân xe đang ngoặt trái, hành khách bị nghiêng sang bên phải.",
        analysis: "Chọn C. Không có lực thật nào đẩy người sang phải; đó hoàn toàn là biểu hiện của quán tính."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Khi tác dụng cùng một hợp lực có độ lớn không đổi lần lượt lên hai vật có khối lượng khác nhau ($m_1 > m_2$), nhận xét nào sau đây về độ lớn gia tốc của hai vật là đúng?",
      options: [
        { key: "A", text: "Vật có khối lượng lớn hơn thu được gia tốc lớn hơn ($a_1 > a_2$)." },
        { key: "B", text: "Vật có khối lượng lớn hơn thu được gia tốc nhỏ hơn ($a_1 < a_2$)." },
        { key: "C", text: "Hai vật thu được cùng một độ lớn gia tốc ($a_1 = a_2$)." },
        { key: "D", text: "Gia tốc của hai vật không phụ thuộc vào khối lượng của chúng." }
      ],
      answer: "B",
      explanation: {
        summary: "So sánh gia tốc của hai vật có khối lượng $m_1 > m_2$ dưới cùng một hợp lực $F$.",
        steps: "Theo định luật II Newton: $a = \\frac{F}{m}$. Khi $F$ không đổi, độ lớn gia tốc $a$ tỉ lệ nghịch với khối lượng $m$. Vì $m_1 > m_2$ nên $a_1 < a_2$.",
        analysis: "Chọn B. Khối lượng càng lớn thì mức quán tính càng lớn, vật càng khó thay đổi vận tốc (gia tốc càng nhỏ)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một cầu thủ đá vào quả bóng đang đứng yên bằng một lực có độ lớn $120\\text{ N}$ hướng về phía trước. Nhận định nào sau đây là đúng?",
      options: [
        { key: "A", text: "Quả bóng tác dụng ngược lại chân cầu thủ một lực lớn hơn $120\\text{ N}$." },
        { key: "B", text: "Quả bóng không tác dụng lực lên chân cầu thủ vì quả bóng bị bay đi." },
        { key: "C", text: "Lực của chân tác dụng lên bóng và lực của bóng tác dụng lên chân là hai lực cân bằng." },
        { key: "D", text: "Quả bóng tác dụng ngược lại chân cầu thủ một lực có độ lớn $120\\text{ N}$ hướng về phía sau." }
      ],
      answer: "D",
      explanation: {
        summary: "Vận dụng Định luật III Newton cho tương tác giữa chân cầu thủ và quả bóng.",
        steps: "Lực của chân tác dụng lên bóng và lực của bóng tác dụng ngược lại chân là cặp lực – phản lực: cùng giá, ngược chiều, cùng độ lớn $120\\text{ N}$ và đặt vào hai vật khác nhau.",
        analysis: "Chọn D. Đáp án C là bẫy quen thuộc: cặp lực – phản lực đặt vào hai vật khác nhau nên KHÔNG phải hai lực cân bằng."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Phát biểu nào sau đây là đúng về lực ma sát trượt?",
      options: [
        { key: "A", text: "Lực ma sát trượt có độ lớn tỉ lệ thuận với độ lớn áp lực giữa hai bề mặt tiếp xúc." },
        { key: "B", text: "Lực ma sát trượt luôn cùng chiều với chiều chuyển động của vật." },
        { key: "C", text: "Hệ số ma sát trượt phụ thuộc mạnh vào diện tích bề mặt tiếp xúc." },
        { key: "D", text: "Lực ma sát trượt không phụ thuộc vào vật liệu và tình trạng hai bề mặt tiếp xúc." }
      ],
      answer: "A",
      explanation: {
        summary: "Các đặc điểm và công thức độ lớn của lực ma sát trượt.",
        steps: "Công thức độ lớn lực ma sát trượt: $F_{\\text{ms}} = \\mu \\cdot N$, tỉ lệ thuận với độ lớn áp lực $N$. Hệ số ma sát trượt $\\mu$ phụ thuộc vào vật liệu và tình trạng hai bề mặt tiếp xúc, không phụ thuộc diện tích tiếp xúc; lực luôn ngược chiều chuyển động trượt tương đối.",
        analysis: "Chọn A. Các phương án B, C, D đều phát biểu sai về đặc điểm của lực ma sát trượt."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một máy bay không người lái đang bay theo phương ngang ở độ cao $h = 45\\text{ m}$ so với mặt đất với vận tốc không đổi $v_0 = 20\\text{ m/s}$ thì thả nhẹ một kiện hàng cứu trợ. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        {
          key: "a",
          text: "Thành phần vận tốc theo phương ngang của kiện hàng không đổi trong suốt quá trình rơi và luôn bằng $20\\text{ m/s}$.",
          answer: true,
          explanation: "Đúng. Khi thả nhẹ từ máy bay đang bay ngang, kiện hàng có vận tốc đầu theo phương ngang $v_0 = 20\\text{ m/s}$ và không chịu lực nào theo phương ngang nên $v_x = 20\\text{ m/s}$ không đổi."
        },
        {
          key: "b",
          text: "Thời gian kể từ lúc thả đến khi kiện hàng chạm đất là $3\\text{ s}$.",
          answer: true,
          explanation: "Đúng. Thời gian rơi là $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 45}{10}} = \\sqrt{9} = 3\\text{ s}$."
        },
        {
          key: "c",
          text: "Tầm xa mà kiện hàng đạt được tính theo phương ngang là $90\\text{ m}$.",
          answer: false,
          explanation: "Sai. Tầm xa theo phương ngang là $L = v_0 \\cdot t = 20 \\times 3 = 60\\text{ m}$ (không phải $90\\text{ m}$)."
        },
        {
          key: "d",
          text: "Ngay trước khi chạm đất, vận tốc của kiện hàng có độ lớn bằng $10\\sqrt{13}\\text{ m/s}$ (xấp xỉ $36,1\\text{ m/s}$).",
          answer: true,
          explanation: "Đúng. Khi chạm đất, $v_x = 20\\text{ m/s}$ và $v_y = gt = 10 \\times 3 = 30\\text{ m/s}$. Do đó $v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{20^2 + 30^2} = \\sqrt{1300} = 10\\sqrt{13} \\approx 36,1\\text{ m/s}$."
        }
      ],
      explanation: {
        summary: "Chuyển động ném ngang của kiện hàng thả từ máy bay bay ngang: $h = 45\\text{ m}$, $v_0 = 20\\text{ m/s}$, $g = 10\\text{ m/s}^2$.",
        steps: "a) $v_x = v_0 = 20\\text{ m/s}$ không đổi (Đúng).<br/>b) $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{90}{10}} = 3\\text{ s}$ (Đúng).<br/>c) $L = v_0 t = 20 \\times 3 = 60\\text{ m} \\ne 90\\text{ m}$ (Sai).<br/>d) $v_y = gt = 30\\text{ m/s} \\Rightarrow v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{20^2 + 30^2} = 10\\sqrt{13} \\approx 36,1\\text{ m/s}$ (Đúng).",
        analysis: "Kết quả: a) Đúng, b) Đúng, c) Sai, d) Đúng. Lưu ý ở ý d: phải tổng hợp hai thành phần vận tốc vuông góc $v = \\sqrt{v_x^2 + v_y^2}$, không được cộng đại số $20 + 30 = 50\\text{ m/s}$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một thùng hàng có khối lượng $m = 10\\text{ kg}$ đặt trên mặt sàn nằm ngang. Người ta tác dụng vào thùng một lực kéo $\\vec{F}$ nằm ngang có độ lớn $F = 40\\text{ N}$ như hình vẽ bên. Biết hệ số ma sát trượt giữa thùng và mặt sàn là $\\mu = 0,2$ và lấy $g = 10\\text{ m/s}^2$.",
      image: "assets/images/ly10-tsa/de5_tsa14.png",
      statements: [
        {
          key: "a",
          text: "Các lực tác dụng lên thùng hàng gồm trọng lực $\\vec{P}$, phản lực $\\vec{N}$ của mặt sàn, lực kéo $\\vec{F}$ và lực ma sát trượt $\\vec{F}_{\\text{ms}}$.",
          answer: true,
          explanation: "Đúng. Thùng hàng chịu tác dụng của đầy đủ 4 lực như trên sơ đồ: $\\vec{P}$, $\\vec{N}$, $\\vec{F}$ và $\\vec{F}_{\\text{ms}}$."
        },
        {
          key: "b",
          text: "Lực ma sát trượt tác dụng lên thùng hàng có độ lớn là $40\\text{ N}$.",
          answer: false,
          explanation: "Sai. Trên sàn ngang $N = P = mg = 10 \\times 10 = 100\\text{ N}$, nên $F_{\\text{ms}} = \\mu N = 0,2 \\times 100 = 20\\text{ N}$ (không phải $40\\text{ N}$)."
        },
        {
          key: "c",
          text: "Gia tốc của thùng hàng trong quá trình chuyển động có độ lớn là $2\\text{ m/s}^2$.",
          answer: true,
          explanation: "Đúng. Theo định luật II Newton theo phương ngang: $a = \\frac{F - F_{\\text{ms}}}{m} = \\frac{40 - 20}{10} = 2\\text{ m/s}^2$."
        },
        {
          key: "d",
          text: "Nếu thùng hàng bắt đầu chuyển động từ trạng thái đứng yên thì sau $4\\text{ s}$, thùng đi được quãng đường $8\\text{ m}$.",
          answer: false,
          explanation: "Sai. Quãng đường đi được sau $4\\text{ s}$ là $s = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 2 \\times 4^2 = 16\\text{ m}$ ($8\\text{ m/s}$ là vận tốc sau $4\\text{ s}$, không phải quãng đường)."
        }
      ],
      explanation: {
        summary: "Động lực học vật kéo ngang có ma sát: $m = 10\\text{ kg}$, $F = 40\\text{ N}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$.",
        steps: "a) Có 4 lực tác dụng: $\\vec{P}, \\vec{N}, \\vec{F}, \\vec{F}_{\\text{ms}}$ (Đúng).<br/>b) $N = mg = 100\\text{ N} \\Rightarrow F_{\\text{ms}} = \\mu N = 0,2 \\times 100 = 20\\text{ N} \\ne 40\\text{ N}$ (Sai).<br/>c) $a = \\frac{F - F_{\\text{ms}}}{m} = \\frac{40 - 20}{10} = 2\\text{ m/s}^2$ (Đúng).<br/>d) $s = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 2 \\times 4^2 = 16\\text{ m} \\ne 8\\text{ m}$ (Sai).",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Đúng, d) Sai. Ý d đặt bẫy nhầm công thức quãng đường $s = \\frac{1}{2}at^2$ với công thức vận tốc $v = at$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một ô tô đang chuyển động thẳng với vận tốc $72\\text{ km/h}$ thì người lái hãm phanh cho xe chuyển động thẳng chậm dần đều với gia tốc có độ lớn $2,5\\text{ m/s}^2$ cho đến khi dừng hẳn. Tính quãng đường ô tô đi được kể từ lúc bắt đầu hãm phanh đến khi dừng hẳn (đơn vị: $\\text{m}$).",
      answer: 80,
      displayAnswer: "80",
      tolerance: 0.2,
      unit: "$\\text{m}$",
      explanation: {
        summary: "Cho $v_0 = 72\\text{ km/h} = 20\\text{ m/s}$, $v = 0$, độ lớn gia tốc $|a| = 2,5\\text{ m/s}^2$. Tính quãng đường phanh $s$.",
        steps: "Đổi đơn vị: $v_0 = \\frac{72}{3,6} = 20\\text{ m/s}$. Chọn chiều dương là chiều chuyển động của xe, ta có $a = -2,5\\text{ m/s}^2$.<br/>Áp dụng $v^2 - v_0^2 = 2as \\Rightarrow s = \\frac{0^2 - 20^2}{2 \\times (-2,5)} = \\frac{-400}{-5} = 80\\text{ m}$.",
        analysis: "Đáp số: $80\\text{ m}$. Luôn nhớ đổi $\\text{km/h}$ sang $\\text{m/s}$ bằng cách chia cho $3,6$ trước khi thay vào công thức."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Hai lực đồng quy có độ lớn $F_1 = 5\\text{ N}$ và $F_2 = 12\\text{ N}$ có phương vuông góc với nhau cùng tác dụng lên một chất điểm. Tính độ lớn hợp lực của hai lực này (đơn vị: $\\text{N}$).",
      answer: 13,
      displayAnswer: "13",
      tolerance: 0.05,
      unit: "$\\text{N}$",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy vuông góc $F_1 = 5\\text{ N}$, $F_2 = 12\\text{ N}$.",
        steps: "Vì $\\vec{F}_1 \\perp \\vec{F}_2$ nên $F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\text{ N}$.",
        analysis: "Đáp số: $13\\text{ N}$ (bộ ba Pythagore quen thuộc $5 - 12 - 13$)."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một thanh đèn trang trí có khối lượng $m = 3\\text{ kg}$ được treo nằm ngang cân bằng bởi hai sợi dây nhẹ, thẳng đứng, song song và giống hệt nhau (hai dây chia đều trọng lượng của thanh đèn). Lấy $g = 10\\text{ m/s}^2$. Tính độ lớn lực căng của mỗi sợi dây (đơn vị: $\\text{N}$).",
      answer: 15,
      displayAnswer: "15",
      tolerance: 0.05,
      unit: "$\\text{N}$",
      explanation: {
        summary: "Thanh đèn khối lượng $m = 3\\text{ kg}$ treo cân bằng bởi 2 dây thẳng đứng song song, $g = 10\\text{ m/s}^2$.",
        steps: "Trọng lượng của thanh đèn: $P = m \\cdot g = 3 \\times 10 = 30\\text{ N}$.<br/>Vì hai dây thẳng đứng song song chia đều trọng lượng: $2T = P \\Rightarrow T = \\frac{P}{2} = \\frac{30}{2} = 15\\text{ N}$.",
        analysis: "Đáp số: $15\\text{ N}$. Lưu ý đề hỏi lực căng của MỖI sợi dây nên phải chia đôi tổng trọng lượng."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một vật có khối lượng $m = 5\\text{ kg}$ đặt trên mặt sàn nằm ngang được kéo chuyển động thẳng nhanh dần đều bằng một lực nằm ngang có độ lớn $F = 20\\text{ N}$. Biết gia tốc của vật có độ lớn $a = 1,5\\text{ m/s}^2$ và lấy $g = 10\\text{ m/s}^2$. Tính hệ số ma sát trượt $\\mu$ giữa vật và mặt sàn (viết kết quả đến 2 chữ số thập phân).",
      answer: 0.25,
      displayAnswer: "0,25",
      tolerance: 0.01,
      unit: "",
      explanation: {
        summary: "Bài toán ngược tìm hệ số ma sát trượt $\\mu$: $m = 5\\text{ kg}$, $F = 20\\text{ N}$, $a = 1,5\\text{ m/s}^2$, $g = 10\\text{ m/s}^2$.",
        steps: "Theo phương thẳng đứng: $N = P = mg = 5 \\times 10 = 50\\text{ N}$.<br/>Theo phương ngang: $F - F_{\\text{ms}} = ma \\Rightarrow F_{\\text{ms}} = F - ma = 20 - 5 \\times 1,5 = 12,5\\text{ N}$.<br/>Hệ số ma sát trượt: $\\mu = \\frac{F_{\\text{ms}}}{N} = \\frac{12,5}{50} = 0,25$.",
        analysis: "Đáp số: $0,25$. Hệ số ma sát trượt là đại lượng không có đơn vị và luôn nhỏ hơn hoặc xấp xỉ $1$ với các bề mặt thông thường."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Bài 1 (Tự luận)",
      prompt: "Một hòn đá được thả rơi tự do không vận tốc đầu từ một độ cao $h$ so với mặt đất. Khi chạm đất, hòn đá đạt vận tốc $40\\text{ m/s}$. Lấy $g = 10\\text{ m/s}^2$ và bỏ qua sức cản của không khí.<br/>a) Tính thời gian rơi và độ cao $h$ nơi thả hòn đá.<br/>b) Tính vận tốc của hòn đá và độ cao của nó so với mặt đất sau $3\\text{ s}$ đầu tiên kể từ lúc thả.",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a1) Thời gian rơi của hòn đá",
          answer: 4,
          displayAnswer: "4",
          tolerance: 0.05,
          unit: "$\\text{s}$",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-1-a2",
          label: "a2) Độ cao $h$ nơi thả hòn đá",
          answer: 80,
          displayAnswer: "80",
          tolerance: 0.5,
          unit: "$\\text{m}$",
          points: 0.4,
          isBonus: false
        },
        {
          id: "p4-1-b1",
          label: "b1) Vận tốc của hòn đá sau $3\\text{ s}$ đầu tiên",
          answer: 30,
          displayAnswer: "30",
          tolerance: 0.2,
          unit: "$\\text{m/s}$",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-1-b2",
          label: "b2) Độ cao của hòn đá so với mặt đất sau $3\\text{ s}$ đầu tiên",
          answer: 35,
          displayAnswer: "35",
          tolerance: 0.2,
          unit: "$\\text{m}$",
          points: 0.4,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Rơi tự do biết vận tốc chạm đất $v = 40\\text{ m/s}$, $g = 10\\text{ m/s}^2$.",
        steps: "a) Thời gian rơi: $t = \\frac{v}{g} = \\frac{40}{10} = 4\\text{ s}$.<br/>Độ cao nơi thả: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\times 10 \\times 4^2 = 80\\text{ m}$.<br/>b) Sau $t_1 = 3\\text{ s}$ đầu tiên:<br/>• Vận tốc: $v_1 = g t_1 = 10 \\times 3 = 30\\text{ m/s}$.<br/>• Quãng đường rơi được: $s_1 = \\frac{1}{2}g t_1^2 = \\frac{1}{2} \\times 10 \\times 3^2 = 45\\text{ m}$.<br/>• Độ cao so với mặt đất: $h_1 = h - s_1 = 80 - 45 = 35\\text{ m}$.",
        analysis: "Kết quả: $t = 4\\text{ s}$, $h = 80\\text{ m}$, $v_1 = 30\\text{ m/s}$, $h_1 = 35\\text{ m}$. Bẫy kinh điển ở ý b2: học sinh tính $s_1 = 45\\text{ m}$ rồi điền luôn, quên lấy $h - s_1$ để ra độ cao so với mặt đất."
      }
    },
    {
      id: "p4-2",
      label: "Bài 2 (Tự luận)",
      prompt: "Một thùng gỗ có khối lượng $m = 2\\text{ kg}$ được kéo từ trạng thái đứng yên lên dọc theo một mặt phẳng nghiêng hợp với phương ngang góc $\\alpha = 30^\\circ$ bằng một lực kéo $\\vec{F}$ có phương song song với mặt phẳng nghiêng và độ lớn $F = 20\\text{ N}$ (như sơ đồ lực ở hình vẽ bên). Biết hệ số ma sát trượt giữa thùng gỗ và mặt phẳng nghiêng là $\\mu = 0,2$. Lấy $g = 10\\text{ m/s}^2$ và $\\sqrt{3} \\approx 1,73$.<br/>a) Tính độ lớn áp lực $N$ của mặt phẳng nghiêng, độ lớn lực ma sát trượt $F_{\\text{ms}}$ và gia tốc $a$ của thùng gỗ.<br/>b) Tính vận tốc của thùng gỗ và quãng đường thùng đi được dọc theo mặt phẳng nghiêng sau $t = 2\\text{ s}$ kể từ lúc bắt đầu kéo.",
      image: "assets/images/ly10-tsa/de5_tsa20.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a1) Độ lớn áp lực $N$ của mặt phẳng nghiêng",
          answer: 17.3,
          displayAnswer: "17,3",
          tolerance: 0.1,
          unit: "$\\text{N}$",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-2-a2",
          label: "a2) Độ lớn lực ma sát trượt $F_{\\text{ms}}$",
          answer: 3.46,
          displayAnswer: "3,46",
          tolerance: 0.05,
          unit: "$\\text{N}$",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-2-a3",
          label: "a3) Gia tốc $a$ của thùng gỗ",
          answer: 3.27,
          displayAnswer: "3,27",
          tolerance: 0.05,
          unit: "$\\text{m/s}^2$",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-2-b1",
          label: "b1) Vận tốc của thùng gỗ sau $t = 2\\text{ s}$",
          answer: 6.54,
          displayAnswer: "6,54",
          tolerance: 0.08,
          unit: "$\\text{m/s}$",
          points: 0.3,
          isBonus: false
        },
        {
          id: "p4-2-b2",
          label: "b2) Quãng đường thùng đi được sau $t = 2\\text{ s}$",
          answer: 6.54,
          displayAnswer: "6,54",
          tolerance: 0.08,
          unit: "$\\text{m}$",
          points: 0.3,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Kéo vật lên mặt phẳng nghiêng có ma sát: $m = 2\\text{ kg}$, $\\alpha = 30^\\circ$, $F = 20\\text{ N}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$.",
        steps: "Chọn hệ trục $Oxy$ với $Ox$ dọc theo mặt phẳng nghiêng hướng lên (chiều chuyển động), $Oy$ vuông góc mặt phẳng nghiêng hướng lên. Các lực tác dụng gồm: $\\vec{P}, \\vec{N}, \\vec{F}, \\vec{F}_{\\text{ms}}$.<br/>a) Chiếu lên $Oy$: $N = P\\cos\\alpha = mg\\cos 30^\\circ = 2 \\times 10 \\times \\frac{\\sqrt{3}}{2} = 10\\sqrt{3} \\approx 17,3\\text{ N}$.<br/>Lực ma sát trượt: $F_{\\text{ms}} = \\mu N = 0,2 \\times 17,3 = 3,46\\text{ N}$.<br/>Chiếu lên $Ox$: $F - P\\sin\\alpha - F_{\\text{ms}} = ma$, với $P\\sin 30^\\circ = 2 \\times 10 \\times 0,5 = 10\\text{ N}$.<br/>Gia tốc: $a = \\frac{20 - 10 - 3,46}{2} = \\frac{6,54}{2} = 3,27\\text{ m/s}^2$.<br/>b) Sau $t = 2\\text{ s}$ (với $v_0 = 0$):<br/>• Vận tốc: $v = at = 3,27 \\times 2 = 6,54\\text{ m/s}$.<br/>• Quãng đường: $s = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 3,27 \\times 2^2 = 6,54\\text{ m}$.",
        analysis: "Kết quả: $N \\approx 17,3\\text{ N}$, $F_{\\text{ms}} \\approx 3,46\\text{ N}$, $a = 3,27\\text{ m/s}^2$, $v = 6,54\\text{ m/s}$, $s = 6,54\\text{ m}$. Khi kéo vật LÊN dốc, cả $P\\sin\\alpha$ lẫn $F_{\\text{ms}}$ đều hướng xuống dốc cản trở chuyển động."
      }
    }
  ]
};
