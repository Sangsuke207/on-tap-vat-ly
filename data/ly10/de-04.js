window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-04"] = {
  id: "ly10-de-04",
  grade: 10,
  title: "Đề 04 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Dễ – Đề số 4",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$ (trừ khi câu hỏi nêu giá trị khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Trên mặt đồng hồ treo tường có kim phút dài $10\\text{ cm}$. Khi kim phút quay được đúng nửa vòng (từ vạch số 12 đến vạch số 6), độ lớn độ dịch chuyển của đầu mút kim phút bằng",
      options: [
        { key: "A", text: "$31,4\\text{ cm}$." },
        { key: "B", text: "$10,0\\text{ cm}$." },
        { key: "C", text: "$20,0\\text{ cm}$." },
        { key: "D", text: "$0\\text{ cm}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Khi kim phút quay nửa vòng từ số 12 đến số 6, đầu mút kim dịch chuyển theo đường thẳng bằng đúng đường kính quỹ đạo tròn: $d = 2R = 20,0\\text{ cm}$.",
        steps: [
          "Bán kính quỹ đạo tròn của đầu mút kim phút là chiều dài kim: $R = 10\\text{ cm}$.",
          "Vị trí đầu (số 12) và vị trí cuối (số 6) đối xứng qua tâm đồng hồ, nên độ lớn độ dịch chuyển là đường kính: $d = 2R = 2 \\times 10 = 20,0\\text{ cm}$."
        ],
        analysis: "Bẫy: $31,4\\text{ cm}$ (đáp án A) là QUÃNG ĐƯỜNG đi được ($\\pi R = 3,14 \\times 10$), không phải độ lớn độ dịch chuyển."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một xe ô tô chuyển động thẳng không đổi chiều từ A đến B: trong nửa thời gian đầu của hành trình xe chạy với tốc độ không đổi $40\\text{ km/h}$, trong nửa thời gian còn lại xe chạy với tốc độ không đổi $60\\text{ km/h}$. Tốc độ trung bình của ô tô trên cả quãng đường AB là",
      options: [
        { key: "A", text: "$48,0\\text{ km/h}$." },
        { key: "B", text: "$50,0\\text{ km/h}$." },
        { key: "C", text: "$52,0\\text{ km/h}$." },
        { key: "D", text: "$49,0\\text{ km/h}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Khi chia hành trình thành hai nửa THỜI GIAN bằng nhau, tốc độ trung bình bằng trung bình cộng hai tốc độ: $v_{\\text{tb}} = \\frac{v_1 + v_2}{2} = 50,0\\text{ km/h}$.",
        steps: [
          "Gọi tổng thời gian là $t$. Quãng đường trong nửa thời gian đầu: $s_1 = v_1 \\cdot \\frac{t}{2}$. Quãng đường trong nửa thời gian sau: $s_2 = v_2 \\cdot \\frac{t}{2}$.",
          "Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s_1 + s_2}{t} = \\frac{v_1 + v_2}{2} = \\frac{40 + 60}{2} = 50,0\\text{ km/h}$."
        ],
        analysis: "Phân biệt rõ: chia nửa THỜI GIAN thì $v_{\\text{tb}} = \\frac{v_1 + v_2}{2} = 50\\text{ km/h}$; còn chia nửa QUÃNG ĐƯỜNG thì $v_{\\text{tb}} = \\frac{2v_1 v_2}{v_1 + v_2} = 48\\text{ km/h}$ (đáp án A là bẫy)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một chất điểm chuyển động thẳng dọc theo trục $Ox$ có đồ thị độ dịch chuyển – thời gian ($d - t$) như hình vẽ. Tổng quãng đường $s$ và độ dịch chuyển $d$ của chất điểm trong khoảng thời gian từ $t = 0$ đến $t = 10\\text{ s}$ lần lượt là",
      image: "assets/images/ly10-de/image9.png",
      options: [
        { key: "A", text: "$s = 22\\text{ m};\\ d = -2\\text{ m}$." },
        { key: "B", text: "$s = 12\\text{ m};\\ d = -2\\text{ m}$." },
        { key: "C", text: "$s = 22\\text{ m};\\ d = 2\\text{ m}$." },
        { key: "D", text: "$s = 18\\text{ m};\\ d = -2\\text{ m}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Đọc toạ độ các điểm gấp khúc trên đồ thị $d - t$: tổng quãng đường là tổng độ dài từng đoạn chuyển động, còn độ dịch chuyển chỉ bằng $d(10) - d(0)$.",
        steps: [
          "Từ $t = 0$ đến $t = 2\\text{ s}$: đi từ $0$ đến $6\\text{ m} \\Rightarrow s_1 = 6\\text{ m}$.",
          "Từ $t = 2\\text{ s}$ đến $t = 5\\text{ s}$: đứng yên tại $6\\text{ m} \\Rightarrow s_2 = 0\\text{ m}$.",
          "Từ $t = 5\\text{ s}$ đến $t = 7\\text{ s}$: đi từ $6\\text{ m}$ đến $10\\text{ m} \\Rightarrow s_3 = 4\\text{ m}$.",
          "Từ $t = 7\\text{ s}$ đến $t = 10\\text{ s}$: đi ngược từ $10\\text{ m}$ về $-2\\text{ m} \\Rightarrow s_4 = |{-2} - 10| = 12\\text{ m}$.",
          "Tổng quãng đường: $s = 6 + 0 + 4 + 12 = 22\\text{ m}$.",
          "Độ dịch chuyển sau $10\\text{ s}$: $d = d_{\\text{cuối}} - d_{\\text{đầu}} = -2 - 0 = -2\\text{ m}$."
        ],
        analysis: "Lưu ý dấu âm của độ dịch chuyển $d = -2\\text{ m}$ vì cuối hành trình chất điểm ở phần âm của trục $Ox$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Một vật chuyển động thẳng chậm dần đều theo chiều âm của trục $Ox$. Nhận xét nào sau đây về dấu của vận tốc $v$ và gia tốc $a$ là đúng?",
      options: [
        { key: "A", text: "$v < 0$ và $a < 0$." },
        { key: "B", text: "$v < 0$ và $a > 0$." },
        { key: "C", text: "$v > 0$ và $a < 0$." },
        { key: "D", text: "$v > 0$ và $a > 0$." }
      ],
      answer: "B",
      explanation: {
        summary: "Chuyển động theo chiều âm nên $v < 0$; chuyển động chậm dần đều nên gia tốc trái dấu vận tốc, suy ra $a > 0$.",
        steps: [
          "Vật chuyển động theo chiều âm trục $Ox \\Rightarrow v < 0$.",
          "Vật chuyển động chậm dần đều $\\Rightarrow a \\cdot v < 0 \\Rightarrow a > 0$."
        ],
        analysis: "Rất nhiều học sinh bị nhầm rằng chậm dần đều thì $a$ luôn âm. Thực tế, khi $v < 0$, gia tốc dương $a > 0$ kéo vận tốc tiến về 0 nên vật chuyển động chậm dần đều."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Tại một nơi có gia tốc rơi tự do $g = 9,8\\text{ m/s}^2$, một vật rơi tự do thì trong mỗi giây tốc độ của vật tăng thêm",
      options: [
        { key: "A", text: "$4,9\\text{ m/s}$." },
        { key: "B", text: "$19,6\\text{ m/s}$." },
        { key: "C", text: "$9,8\\text{ m/s}$." },
        { key: "D", text: "$0\\text{ m/s}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Ý nghĩa vật lí của gia tốc rơi tự do $g = 9,8\\text{ m/s}^2$: sau mỗi giây ($\\Delta t = 1\\text{ s}$), tốc độ của vật rơi tự do tăng thêm đúng $9,8\\text{ m/s}$.",
        steps: [
          "Từ công thức $v = gt$, độ tăng tốc độ sau khoảng thời gian $\\Delta t = 1\\text{ s}$ là $\\Delta v = g\\Delta t = 9,8 \\times 1 = 9,8\\text{ m/s}$."
        ],
        analysis: "Đừng nhầm với quãng đường rơi trong giây đầu tiên ($4,9\\text{ m}$)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Hai viên bi nhỏ được ném ngang đồng thời từ cùng một độ cao $h$ với tốc độ ban đầu lần lượt là $v_{01}$ và $v_{02} = 3v_{01}$ (bỏ qua sức cản không khí). Tỉ số tầm bay xa $\\frac{L_2}{L_1}$ của hai viên bi là",
      options: [
        { key: "A", text: "$1$." },
        { key: "B", text: "$\\sqrt{3}$." },
        { key: "C", text: "$3$." },
        { key: "D", text: "$9$." }
      ],
      answer: "C",
      explanation: {
        summary: "Từ cùng độ cao $h$, thời gian rơi của hai viên bi như nhau nên tầm bay xa $L = v_0\\sqrt{\\frac{2h}{g}}$ tỉ lệ thuận với tốc độ ném ban đầu $v_0$.",
        steps: [
          "Tầm bay xa: $L_1 = v_{01}\\sqrt{\\frac{2h}{g}}$ và $L_2 = v_{02}\\sqrt{\\frac{2h}{g}}$.",
          "Lập tỉ số: $\\frac{L_2}{L_1} = \\frac{v_{02}}{v_{01}} = 3$."
        ],
        analysis: "Nhớ rằng $L$ tỉ lệ bậc nhất với $v_0$, chỉ tỉ lệ với căn bậc hai của $h$ ($\\sqrt{h}$)."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Ba lực đồng quy $\\vec{F}_1$, $\\vec{F}_2$, $\\vec{F}_3$ cùng nằm trong một mặt phẳng và đôi một hợp với nhau góc $120^\\circ$, có độ lớn lần lượt là $F_1 = F_2 = 30\\text{ N}$ và $F_3 = 10\\text{ N}$. Độ lớn hợp lực của ba lực trên bằng",
      options: [
        { key: "A", text: "$20\\text{ N}$." },
        { key: "B", text: "$40\\text{ N}$." },
        { key: "C", text: "$70\\text{ N}$." },
        { key: "D", text: "$0\\text{ N}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Tổng hợp hai lực bằng nhau $\\vec{F}_1$ và $\\vec{F}_2$ hợp nhau $120^\\circ$ được $\\vec{F}_{12}$ có độ lớn $30\\text{ N}$ và ngược chiều hoàn toàn với $\\vec{F}_3$, từ đó trừ trực tiếp ra $20\\text{ N}$.",
        steps: [
          "Vì $F_1 = F_2 = 30\\text{ N}$ và góc $(\\vec{F}_1, \\vec{F}_2) = 120^\\circ$, hợp lực $\\vec{F}_{12}$ nằm trên tia phân giác của góc $(\\vec{F}_1, \\vec{F}_2)$ và có độ lớn $F_{12} = 30\\text{ N}$.",
          "Do ba lực đôi một hợp nhau $120^\\circ$, tia phân giác của góc $(\\vec{F}_1, \\vec{F}_2)$ hợp với $\\vec{F}_3$ một góc $60^\\circ + 120^\\circ = 180^\\circ$, tức $\\vec{F}_{12}$ ngược chiều với $\\vec{F}_3$.",
          "Độ lớn hợp lực tổng cộng: $F = |F_{12} - F_3| = |30 - 10| = 20\\text{ N}$."
        ],
        analysis: "Mẹo cực nhanh cho 3 lực đồng phẳng đôi một hợp nhau $120^\\circ$: nếu $F_1 = F_2 = F_3$ thì hợp lực bằng 0; tổng quát tách $F_1 = F_2 = 30 = 10 + 20$, bộ $(10, 10, 10)$ tự triệt tiêu, còn lại hai lực $20\\text{ N}$ hợp nhau $120^\\circ$ cho hợp lực đúng bằng $20\\text{ N}$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Một tàu thăm dò vũ trụ đang bay thẳng với tốc độ $12\\text{ km/s}$ ở vùng không gian rất xa mọi thiên thể (coi như không chịu tác dụng của lực hút hay lực cản nào). Nếu tắt hoàn toàn động cơ đẩy thì tàu thăm dò sẽ",
      options: [
        { key: "A", text: "chuyển động chậm dần đều rồi dừng lại hẳn." },
        { key: "B", text: "tiếp tục bay thẳng đều với tốc độ $12\\text{ km/s}$." },
        { key: "C", text: "rơi tự do thẳng đứng xuống phía dưới." },
        { key: "D", text: "quay tròn tại chỗ do mất lực đẩy." }
      ],
      answer: "B",
      explanation: {
        summary: "Trong không gian không có ngoại lực, theo định luật I Newton, khi tắt động cơ đẩy tàu sẽ tiếp tục bay thẳng đều với tốc độ $12\\text{ km/s}$ do quán tính.",
        steps: [
          "Sau khi tắt động cơ, hợp lực tác dụng lên tàu bằng $\\vec{0}$.",
          "Theo định luật I Newton, tàu giữ nguyên vận tốc hiện có: bay thẳng đều mãi mãi với tốc độ $12\\text{ km/s}$."
        ],
        analysis: "Đây là lí do các tàu thăm dò vũ trụ (như Voyager) có thể bay hàng chục năm xuyên hệ Mặt Trời mà không cần đốt nhiên liệu liên tục."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Đơn vị Newton ($\\text{N}$) của lực trong hệ SI được biểu diễn qua các đơn vị cơ bản là",
      options: [
        { key: "A", text: "$\\text{kg}\\cdot\\text{m/s}$." },
        { key: "B", text: "$\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$." },
        { key: "C", text: "$\\text{kg}\\cdot\\text{m/s}^2$." },
        { key: "D", text: "$\\text{kg}/(\\text{m}\\cdot\\text{s}^2)$." }
      ],
      answer: "C",
      explanation: {
        summary: "Từ định luật II Newton $F = ma$, ta suy ra $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$.",
        steps: [
          "Đơn vị khối lượng $m$ trong hệ SI là $\\text{kg}$.",
          "Đơn vị gia tốc $a$ trong hệ SI là $\\text{m/s}^2$.",
          "Do đó $1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m/s}^2 = 1\\text{ kg}\\cdot\\text{m/s}^2$."
        ],
        analysis: "Phân biệt: $\\text{kg}\\cdot\\text{m/s}$ là đơn vị động lượng; $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$ là đơn vị công/năng lượng (Joule)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Trái Đất hút Mặt Trăng một lực hấp dẫn có độ lớn $F_1$ và Mặt Trăng hút Trái Đất một lực hấp dẫn có độ lớn $F_2$. Biết khối lượng Trái Đất lớn gấp khoảng $81$ lần khối lượng Mặt Trăng. Hệ thức đúng là",
      options: [
        { key: "A", text: "$F_1 = 81F_2$." },
        { key: "B", text: "$F_2 = 81F_1$." },
        { key: "C", text: "$F_1 = 9F_2$." },
        { key: "D", text: "$F_1 = F_2$." }
      ],
      answer: "D",
      explanation: {
        summary: "Lực hấp dẫn giữa Trái Đất và Mặt Trăng là cặp lực – phản lực theo định luật III Newton nên luôn có độ lớn bằng nhau: $F_1 = F_2$.",
        steps: [
          "Trái Đất tác dụng lên Mặt Trăng lực $\\vec{F}_1$, đồng thời Mặt Trăng tác dụng lên Trái Đất lực $\\vec{F}_2 = -\\vec{F}_1$.",
          "Do đó về độ lớn $F_1 = F_2$, không phụ thuộc tỉ lệ khối lượng giữa hai thiên thể."
        ],
        analysis: "Tỉ số khối lượng 81 lần là thông tin gây nhiễu để kiểm tra xem học sinh có nắm vững định luật III Newton hay không."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khi ô tô bắt đầu khởi hành trên đường nhựa nằm ngang, bánh xe phát động quay và đẩy mặt đường về phía sau. Lực trực tiếp đẩy toàn bộ chiếc ô tô tiến về phía trước là",
      options: [
        { key: "A", text: "lực của động cơ bên trong xe tự đẩy khung xe đi tới." },
        { key: "B", text: "lực ma sát nghỉ do mặt đường tác dụng lên bánh xe phát động, hướng về phía trước." },
        { key: "C", text: "lực của bánh xe đẩy mặt đường hướng về phía sau." },
        { key: "D", text: "phản lực vuông góc của mặt đường hướng thẳng đứng lên trên." }
      ],
      answer: "B",
      explanation: {
        summary: "Bánh xe phát động bám đường (không trượt) và đẩy mặt đường về phía sau, nên mặt đường tác dụng lại bánh xe lực ma sát nghỉ hướng về phía trước đẩy cả ô tô tiến lên.",
        steps: [
          "Động cơ tạo mômen làm quay bánh xe phát động (chỉ là nội lực trong hệ ô tô).",
          "Tại chỗ tiếp xúc không trượt, lốp xe đẩy mặt đường về sau nhờ ma sát nghỉ, và theo định luật III Newton mặt đường tác dụng lên bánh xe lực ma sát nghỉ hướng về phía trước."
        ],
        analysis: "Nếu mặt đường đóng băng trơn trượt (không có ma sát nghỉ), bánh xe sẽ quay tít tại chỗ và ô tô không thể khởi hành được."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Phát biểu nào sau đây về lực ma sát nghỉ là sai?",
      options: [
        { key: "A", text: "Lực ma sát nghỉ chỉ xuất hiện khi có ngoại lực xu hướng làm vật trượt trên bề mặt tiếp xúc." },
        { key: "B", text: "Lực ma sát nghỉ có chiều ngược với chiều của thành phần ngoại lực song song mặt tiếp xúc." },
        { key: "C", text: "Khi vật còn đứng yên trên mặt ngang, độ lớn lực ma sát nghỉ luôn bằng giá trị cực đại $\\mu_n N$." },
        { key: "D", text: "Lực ma sát nghỉ có một giá trị cực đại; khi ngoại lực vượt quá giá trị này thì vật bắt đầu trượt." }
      ],
      answer: "C",
      explanation: {
        summary: "Khi vật đứng yên, độ lớn lực ma sát nghỉ tự điều chỉnh để cân bằng với thành phần ngoại lực song song mặt tiếp xúc ($0 \\le F_{\\text{msn}} \\le \\mu_n N$), KHÔNG phải lúc nào cũng bằng giá trị cực đại $\\mu_n N$.",
        steps: [
          "Các phát biểu A, B, D đều mô tả chính xác bản chất của lực ma sát nghỉ.",
          "Phát biểu C sai vì nếu không có lực kéo ngang thì $F_{\\text{msn}} = 0$, còn khi có lực kéo nhỏ hơn $F_{\\text{msn,max}}$ thì $F_{\\text{msn}} = F_{\\text{kéo}} < \\mu_n N$."
        ],
        analysis: "Chỉ khi vật ở trạng thái \"sắp trượt\" thì lực ma sát nghỉ mới đạt giá trị cực đại $\\mu_n N$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Từ mép sân thượng của một khu nhà cao $h = 20\\text{ m}$ so với mặt sân phẳng ngang, một học sinh ném ngang một quả bóng nhỏ với tốc độ ban đầu $v_0 = 7,5\\text{ m/s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        {
          key: "a",
          text: "Thời gian chuyển động của quả bóng từ lúc ném đến khi chạm sân là $2,0\\text{ s}$.",
          answer: true,
          explanation: "Ta có $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 20}{10}} = \\sqrt{4} = 2,0\\text{ s}$."
        },
        {
          key: "b",
          text: "Tầm bay xa theo phương ngang của quả bóng bằng $15\\text{ m}$.",
          answer: true,
          explanation: "Tầm bay xa $L = v_0 t = 7,5 \\cdot 2,0 = 15\\text{ m}$."
        },
        {
          key: "c",
          text: "Tại thời điểm $t = 1,0\\text{ s}$ sau khi ném, tốc độ tức thời của quả bóng bằng $12,5\\text{ m/s}$.",
          answer: true,
          explanation: "Tại $t = 1,0\\text{ s}$: $v_x = 7,5\\text{ m/s}$, $v_y = gt = 10 \\cdot 1,0 = 10\\text{ m/s} \\Rightarrow v = \\sqrt{7,5^2 + 10^2} = \\sqrt{156,25} = 12,5\\text{ m/s}$."
        },
        {
          key: "d",
          text: "Độ lớn độ dịch chuyển tổng hợp của quả bóng từ vị trí ném đến vị trí chạm sân bằng $15\\text{ m}$.",
          answer: false,
          explanation: "Độ dịch chuyển tổng hợp có hai thành phần vuông góc là $x = L = 15\\text{ m}$ và $y = h = 20\\text{ m}$, nên độ lớn $d = \\sqrt{L^2 + h^2} = \\sqrt{15^2 + 20^2} = 25\\text{ m}$ (không phải $15\\text{ m}$)."
        }
      ],
      explanation: {
        summary: "Phân tích đầy đủ các đại lượng của chuyển động ném ngang: thời gian bay, tầm xa, vận tốc tức thời và độ dịch chuyển tổng hợp.",
        steps: [
          "Ý a đúng: $t = \\sqrt{2h/g} = \\sqrt{40/10} = 2,0\\text{ s}$.",
          "Ý b đúng: $L = v_0 t = 7,5 \\times 2,0 = 15\\text{ m}$.",
          "Ý c đúng: $v = \\sqrt{7,5^2 + (10 \\cdot 1)^2} = \\sqrt{56,25 + 100} = 12,5\\text{ m/s}$.",
          "Ý d sai: $d = \\sqrt{L^2 + h^2} = \\sqrt{15^2 + 20^2} = 25\\text{ m}$ ($15\\text{ m}$ chỉ là độ dịch chuyển theo phương ngang)."
        ],
        analysis: "Ý d là câu phân loại hay: nhớ phân biệt tầm bay xa theo phương ngang ($L = 15\\text{ m}$) với độ lớn độ dịch chuyển tổng hợp trong không gian 2D ($d = \\sqrt{L^2 + h^2} = 25\\text{ m}$)."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một ô tô có khối lượng $m = 1,5\\text{ tấn}$ đang chạy thẳng về phía trước trên mặt đường nằm ngang dưới tác dụng của lực phát động $\\vec{F}_k$ hướng về phía trước có độ lớn $3200\\text{ N}$ và tổng lực cản $\\vec{F}_c$ hướng về phía sau có độ lớn $1400\\text{ N}$ như hình vẽ.",
      image: "assets/images/ly10-de/image10.png",
      statements: [
        {
          key: "a",
          text: "Hai lực $\\vec{F}_k$ và $\\vec{F}_c$ là hai lực cùng phương, ngược chiều.",
          answer: true,
          explanation: "Lực phát động hướng ngang về phía trước, lực cản hướng ngang về phía sau nên chúng cùng phương nằm ngang và ngược chiều."
        },
        {
          key: "b",
          text: "Độ lớn hợp lực theo phương ngang tác dụng lên ô tô được tính bằng $F = F_k + F_c = 4600\\text{ N}$.",
          answer: false,
          explanation: "Vì hai lực ngược chiều nên độ lớn hợp lực phải là hiệu: $F = F_k - F_c = 3200 - 1400 = 1800\\text{ N}$."
        },
        {
          key: "c",
          text: "Hợp lực tác dụng lên ô tô hướng về phía trước và có độ lớn $1800\\text{ N}$.",
          answer: true,
          explanation: "Vì $F_k = 3200\\text{ N} > F_c = 1400\\text{ N}$ nên hợp lực hướng theo $\\vec{F}_k$ (về phía trước) và có độ lớn $1800\\text{ N}$."
        },
        {
          key: "d",
          text: "Ô tô chuyển động nhanh dần đều về phía trước với gia tốc $1,2\\text{ m/s}^2$; nếu muốn ô tô chuyển động thẳng đều trên đoạn đường này thì tài xế cần giảm lực phát động xuống còn $1400\\text{ N}$.",
          answer: true,
          explanation: "Gia tốc $a = \\frac{F}{m} = \\frac{1800}{1500} = 1,2\\text{ m/s}^2$ cùng chiều chuyển động nên xe nhanh dần đều. Để xe chạy thẳng đều thì $F = 0 \\Rightarrow F_k = F_c = 1400\\text{ N}$."
        }
      ],
      explanation: {
        summary: "Tổng hợp hai lực cùng phương ngược chiều và áp dụng định luật I, II Newton cho chuyển động thẳng của ô tô.",
        steps: [
          "Đổi khối lượng: $m = 1,5\\text{ tấn} = 1500\\text{ kg}$.",
          "Hợp lực theo phương ngang: $F = F_k - F_c = 3200 - 1400 = 1800\\text{ N}$, hướng về phía trước (ý a, c đúng; ý b sai).",
          "Gia tốc: $a = \\frac{1800}{1500} = 1,2\\text{ m/s}^2$. Muốn chạy thẳng đều cần $F_k = F_c = 1400\\text{ N}$ (ý d đúng)."
        ],
        analysis: "Nhớ rằng để xe chạy thẳng đều không phải tắt máy ($F_k = 0$) mà phải duy trì lực phát động đúng bằng lực cản ($F_k = F_c$)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một ca nô đang chạy thẳng với tốc độ $14\\text{ m/s}$ thì tắt máy chuyển động thẳng chậm dần đều với độ lớn gia tốc $0,8\\text{ m/s}^2$. Sau $10\\text{ s}$ kể từ lúc tắt máy, tốc độ của ca nô còn lại bằng bao nhiêu $\\text{m/s}$?",
      unit: "m/s",
      answer: 6,
      tolerance: 0.05,
      displayAnswer: "6",
      explanation: {
        summary: "Chọn chiều dương là chiều chuyển động nên $a = -0,8\\text{ m/s}^2$, rồi thay vào $v = v_0 + at$.",
        steps: [
          "Chọn chiều dương là chiều chuyển động của ca nô: $v_0 = 14\\text{ m/s}$, $a = -0,8\\text{ m/s}^2$.",
          "Sau $t = 10\\text{ s}$: $v = v_0 + at = 14 + (-0,8) \\cdot 10 = 14 - 8 = 6\\text{ m/s}$."
        ],
        analysis: "Kiểm tra thời điểm dừng hẳn: $t_{\\text{dừng}} = 14 / 0,8 = 17,5\\text{ s} > 10\\text{ s}$, nên tại $t = 10\\text{ s}$ ca nô vẫn đang chạy tiến với tốc độ $6\\text{ m/s}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một xe đẩy siêu thị khi chưa có hàng có khối lượng $12\\text{ kg}$, được đẩy bằng hợp lực ngang $F$ thì thu được gia tốc $1,5\\text{ m/s}^2$. Sau khi chất thêm hàng hoá vào xe, cũng với hợp lực ngang $F$ đó, xe chỉ thu được gia tốc $0,5\\text{ m/s}^2$. Khối lượng hàng hoá đã chất thêm vào xe bằng bao nhiêu $\\text{kg}$?",
      unit: "kg",
      answer: 24,
      tolerance: 0.1,
      displayAnswer: "24",
      explanation: {
        summary: "Tính hợp lực $F = m_1 a_1$, từ đó suy ra tổng khối lượng sau khi chất hàng $m_2 = F / a_2$ và lấy hiệu $m_2 - m_1$.",
        steps: [
          "Hợp lực đẩy ngang: $F = m_1 a_1 = 12 \\times 1,5 = 18\\text{ N}$.",
          "Tổng khối lượng xe và hàng: $m_1 + \\Delta m = \\frac{F}{a_2} = \\frac{18}{0,5} = 36\\text{ kg}$.",
          "Khối lượng hàng hoá đã chất thêm: $\\Delta m = 36 - 12 = 24\\text{ kg}$."
        ],
        analysis: "Bẫy: Rất nhiều bạn tính ra tổng khối lượng $36\\text{ kg}$ rồi điền luôn $36$ mà quên trừ đi $12\\text{ kg}$ khối lượng của bản thân xe đẩy."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một giỏ hoa có khối lượng $2,4\\text{ kg}$ được treo đứng yên cân bằng ở đầu dưới của một sợi dây nhẹ gắn vào trần của một toa tàu đang chạy thẳng đều trên đường ray nằm ngang. Lấy $g = 9,8\\text{ m/s}^2$. Độ lớn lực căng của sợi dây bằng bao nhiêu $\\text{N}$? (Làm tròn đến chữ số hàng phần trăm)",
      unit: "N",
      answer: 23.52,
      tolerance: 0.02,
      displayAnswer: "23,52",
      explanation: {
        summary: "Vì toa tàu chạy thẳng đều ($a = 0$) nên giỏ hoa ở trạng thái cân bằng, lực căng dây đúng bằng trọng lượng $T = P = mg$.",
        steps: [
          "Toa tàu chuyển động thẳng đều nên gia tốc $a = 0$, giỏ hoa cân bằng dưới tác dụng của trọng lực $\\vec{P}$ và lực căng dây $\\vec{T}$.",
          "Độ lớn lực căng dây: $T = P = mg = 2,4 \\times 9,8 = 23,52\\text{ N}$."
        ],
        analysis: "Chi tiết \"toa tàu đang chạy thẳng đều\" nhằm kiểm tra hiểu biết về hệ quy chiếu quán tính: chuyển động thẳng đều tương đương trạng thái đứng yên về mặt cân bằng lực."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Kéo một kiện hàng có khối lượng $15\\text{ kg}$ trượt thẳng đều trên sàn kho nằm ngang bằng một lực kéo nằm ngang có độ lớn $33\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$. Hệ số ma sát trượt giữa kiện hàng và sàn kho bằng bao nhiêu?",
      unit: "",
      answer: 0.22,
      tolerance: 0.01,
      displayAnswer: "0,22",
      explanation: {
        summary: "Vì kiện hàng trượt thẳng đều ($a = 0$) nên lực ma sát trượt cân bằng với lực kéo: $F_{\\text{mst}} = F_k = 33\\text{ N}$, từ đó suy ra $\\mu_t = \\frac{F_{\\text{mst}}}{mg}$.",
        steps: [
          "Do kiện hàng trượt thẳng đều trên sàn ngang: $F_{\\text{mst}} = F_k = 33\\text{ N}$ và $N = P = mg = 15 \\times 10 = 150\\text{ N}$.",
          "Hệ số ma sát trượt: $\\mu_t = \\frac{F_{\\text{mst}}}{N} = \\frac{33}{150} = 0,22$."
        ],
        analysis: "Từ khoá quan trọng là \"trượt thẳng đều\", giúp ta đặt ngay $a = 0 \\Rightarrow F_{\\text{mst}} = F_k$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Hai viên bi nhỏ A và B được thả rơi tự do từ cùng một vị trí ở độ cao $h = 80\\text{ m}$ xuống mặt đất phẳng ngang, nhưng viên bi B được thả muộn hơn viên bi A một khoảng thời gian $\\Delta t = 1,0\\text{ s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.\na) Tính thời gian rơi của viên bi A từ lúc thả đến lúc chạm đất. (0,5 điểm)\nb) Khi viên bi A vừa chạm đất thì viên bi B đang ở độ cao bao nhiêu mét so với mặt đất và có tốc độ bao nhiêu? (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Thời gian rơi của viên bi A đến lúc chạm đất ($t_A$)",
          unit: "s",
          points: 0.5,
          isBonus: false,
          answer: 4,
          tolerance: 0.05,
          displayAnswer: "4"
        },
        {
          id: "p4-1-b1",
          label: "b) Độ cao của viên bi B so với mặt đất khi A chạm đất ($h_B$)",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 35,
          tolerance: 0.2,
          displayAnswer: "35"
        },
        {
          id: "p4-1-b2",
          label: "b) Tốc độ của viên bi B khi A chạm đất ($v_B$)",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 30,
          tolerance: 0.2,
          displayAnswer: "30"
        }
      ],
      explanation: {
        summary: "Tìm thời gian rơi của bi A bằng $t_A = \\sqrt{\\frac{2h}{g}}$, suy ra thời gian rơi của bi B là $t_B = t_A - \\Delta t$, rồi tính độ cao còn lại và tốc độ của bi B.",
        steps: [
          "a) Thời gian rơi của viên bi A: $t_A = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 80}{10}} = \\sqrt{16} = 4\\text{ s}$.",
          "b) Do bi B thả muộn hơn bi A $1,0\\text{ s}$, khi bi A vừa chạm đất thì bi B mới rơi được thời gian: $t_B = t_A - \\Delta t = 4 - 1 = 3\\text{ s}$.",
          "b) Quãng đường bi B đã rơi được: $s_B = \\frac{1}{2}gt_B^2 = \\frac{1}{2} \\cdot 10 \\cdot 3^2 = 45\\text{ m}$.",
          "b) Độ cao của bi B so với mặt đất lúc này: $h_B = h - s_B = 80 - 45 = 35\\text{ m}$.",
          "b) Tốc độ của bi B lúc này: $v_B = gt_B = 10 \\cdot 3 = 30\\text{ m/s}$."
        ],
        analysis: "Bẫy câu b: Nhầm quãng đường đã rơi $s_B = 45\\text{ m}$ là độ cao so với mặt đất. Hãy luôn vẽ nhanh trục thẳng đứng để phân biệt quãng đường rơi $s_B$ (tính từ trên xuống) với độ cao $h_B = h - s_B$ (tính từ mặt đất lên)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một thùng hàng khối lượng $m = 25\\text{ kg}$ đang đứng yên trên sàn nằm ngang thì được kéo bằng lực không đổi $F_k = 95\\text{ N}$ theo phương ngang trong thời gian $4\\text{ s}$, sau đó lực kéo ngừng tác dụng. Biết hệ số ma sát trượt giữa thùng hàng và mặt sàn không đổi là $\\mu_t = 0,20$; lấy $g = 10\\text{ m/s}^2$.\na) Vẽ sơ đồ các lực tác dụng lên thùng hàng trong giai đoạn có lực kéo và tính gia tốc, tốc độ của thùng hàng ở cuối giây thứ $4$. (1,0 điểm)\nb) Tính tổng thời gian chuyển động và tổng quãng đường thùng hàng trượt được kể từ lúc bắt đầu kéo cho đến khi dừng hẳn. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Gia tốc của thùng hàng trong giai đoạn có lực kéo ($a_1$)",
          unit: "m/s²",
          points: 0.5,
          isBonus: false,
          answer: 1.8,
          tolerance: 0.05,
          displayAnswer: "1,8"
        },
        {
          id: "p4-2-a2",
          label: "a) Tốc độ của thùng hàng ở cuối giây thứ $4$ ($v_1$)",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 7.2,
          tolerance: 0.05,
          displayAnswer: "7,2"
        },
        {
          id: "p4-2-b1",
          label: "b) Tổng thời gian chuyển động đến khi dừng hẳn ($t$)",
          unit: "s",
          points: 0.25,
          isBonus: false,
          answer: 7.6,
          tolerance: 0.05,
          displayAnswer: "7,6"
        },
        {
          id: "p4-2-b2",
          label: "b) Tổng quãng đường thùng hàng trượt được ($s$)",
          unit: "m",
          points: 0.25,
          isBonus: false,
          answer: 27.36,
          tolerance: 0.1,
          displayAnswer: "27,36"
        }
      ],
      explanation: {
        summary: "Phân tích hai giai đoạn: $4\\text{ s}$ đầu có lực kéo (nhanh dần đều) và giai đoạn sau ngừng kéo (chậm dần đều chỉ dưới tác dụng của ma sát trượt cho đến khi dừng hẳn).",
        steps: [
          "a) Sơ đồ lực trong giai đoạn có lực kéo gồm 4 lực: trọng lực $\\vec{P}$ hướng xuống ($250\\text{ N}$), phản lực $\\vec{N}$ hướng lên ($250\\text{ N}$), lực kéo $\\vec{F}_k$ theo chiều chuyển động ($95\\text{ N}$) và lực ma sát trượt $\\vec{F}_{\\text{mst}}$ ngược chiều chuyển động.",
          "a) Độ lớn lực ma sát trượt: $F_{\\text{mst}} = \\mu_t N = \\mu_t mg = 0,20 \\cdot 25 \\cdot 10 = 50\\text{ N}$.",
          "a) Chọn chiều dương là chiều chuyển động. Gia tốc giai đoạn 1: $a_1 = \\frac{F_k - F_{\\text{mst}}}{m} = \\frac{95 - 50}{25} = 1,8\\text{ m/s}^2$.",
          "a) Tốc độ cuối giây thứ $4$ ($v_0 = 0$): $v_1 = a_1 t_1 = 1,8 \\cdot 4 = 7,2\\text{ m/s}$.",
          "b) Quãng đường giai đoạn 1: $s_1 = \\frac{1}{2}a_1 t_1^2 = \\frac{1}{2} \\cdot 1,8 \\cdot 4^2 = 14,4\\text{ m}$.",
          "b) Giai đoạn 2 (ngừng lực kéo): $-F_{\\text{mst}} = ma_2 \\Rightarrow a_2 = -\\frac{50}{25} = -2,0\\text{ m/s}^2$.",
          "b) Thời gian trượt thêm đến khi dừng hẳn ($v_2 = 0$): $t_2 = \\frac{0 - v_1}{a_2} = \\frac{-7,2}{-2,0} = 3,6\\text{ s}$.",
          "b) Tổng thời gian chuyển động: $t = t_1 + t_2 = 4 + 3,6 = 7,6\\text{ s}$.",
          "b) Quãng đường giai đoạn 2: $s_2 = \\frac{0 - v_1^2}{2a_2} = \\frac{-7,2^2}{2 \\cdot (-2,0)} = \\frac{51,84}{4} = 12,96\\text{ m}$.",
          "b) Tổng quãng đường trượt được: $s = s_1 + s_2 = 14,4 + 12,96 = 27,36\\text{ m}$."
        ],
        analysis: "Kiểm tra nhanh tổng quãng đường bằng công thức tam giác diện tích đồ thị $v - t$: $s = \\frac{1}{2} v_1 t = \\frac{1}{2} \\cdot 7,2 \\cdot 7,6 = 27,36\\text{ m}$ — khớp tuyệt đối!"
      }
    }
  ]
};
