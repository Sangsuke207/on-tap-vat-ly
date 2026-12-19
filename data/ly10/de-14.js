window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly10-de-14"] = {
  id: "ly10-de-14",
  grade: 10,
  title: "Đề 14 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Vừa – Đề số 4",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$, $\\sin 37^\\circ = 0,6$, $\\cos 37^\\circ = 0,8$. Bỏ qua sức cản của không khí.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Đại lượng vật lí cho biết cả độ nhanh chậm và chiều chuyển động của vật tại một thời điểm xác định được gọi là",
      options: [
        { key: "A", text: "tốc độ trung bình." },
        { key: "B", text: "quãng đường." },
        { key: "C", text: "vectơ vận tốc tức thời." },
        { key: "D", text: "thời gian chuyển động." }
      ],
      answer: "C",
      explanation: {
        summary: "Nhận biết định nghĩa vectơ vận tốc tức thời.",
        steps: "Vectơ vận tốc tức thời $\\vec{v}$ là đại lượng vectơ đặc trưng cho cả độ nhanh chậm (độ lớn) và hướng chuyển động của vật tại một thời điểm xác định.",
        analysis: "Chọn C. Tốc độ trung bình, quãng đường và thời gian đều là đại lượng vô hướng, không cho biết hướng chuyển động tại một thời điểm."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một thuyền máy chạy xuôi dòng sông từ bến A đến bến B cách nhau $18\\text{ km}$. Biết tốc độ của thuyền so với nước yên lặng là $15\\text{ km/h}$ và tốc độ dòng nước chảy so với bờ sông là $3\\text{ km/h}$. Thời gian để thuyền đi từ A đến B và quay ngược dòng từ B về lại A tổng cộng là",
      options: [
        { key: "A", text: "$2,5\\text{ giờ}$." },
        { key: "B", text: "$2,4\\text{ giờ}$." },
        { key: "C", text: "$2,0\\text{ giờ}$." },
        { key: "D", text: "$3,0\\text{ giờ}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Bài toán cộng vận tốc thuyền chạy xuôi dòng và ngược dòng trên quãng đường $AB = 18\\text{ km}$.",
        steps: "Tốc độ thuyền so với bờ khi xuôi dòng: $v_{\\text{xuôi}} = v_{tn} + v_{nb} = 15 + 3 = 18\\text{ km/h}$.<br/>Thời gian xuôi dòng: $t_1 = \\frac{18}{18} = 1,0\\text{ h}$.<br/>Tốc độ thuyền so với bờ khi ngược dòng: $v_{\\text{ngược}} = v_{tn} - v_{nb} = 15 - 3 = 12\\text{ km/h}$.<br/>Thời gian ngược dòng: $t_2 = \\frac{18}{12} = 1,5\\text{ h}$.<br/>Tổng thời gian cả đi và về: $t = t_1 + t_2 = 1,0 + 1,5 = 2,5\\text{ giờ}$.",
        analysis: "Chọn A. Bẫy kinh điển là nghĩ vận tốc dòng nước triệt tiêu khi đi khứ hồi rồi tính $t = 36 / 15 = 2,4\\text{ h}$ (đáp án B – sai)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một xe lăn chuyển động thẳng dọc trục $Ox$ trong khoảng thời gian từ $t = 0$ đến $t = 6\\text{ s}$ là một đoạn thẳng như hình vẽ. Kết luận nào sau đây đúng?",
      image: "assets/images/ly10-vua/image7.png",
      options: [
        { key: "A", text: "Từ $t = 0$ đến $t = 4\\text{ s}$ xe chuyển động chậm dần, sau đó từ $t = 4\\text{ s}$ đến $t = 6\\text{ s}$ xe chuyển động nhanh dần." },
        { key: "B", text: "Trong suốt $6\\text{ s}$, xe luôn chuyển động thẳng đều ngược chiều dương với vận tốc $-2,5\\text{ m/s}$." },
        { key: "C", text: "Tại thời điểm $t = 4\\text{ s}$, xe dừng lại rồi đổi chiều chuyển động." },
        { key: "D", text: "Độ dịch chuyển của xe sau $6\\text{ s}$ chuyển động bằng $-5\\text{ m}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Đọc đồ thị $d - t$ có độ dốc âm: đoạn thẳng đi qua $(0; 10)$, $(4; 0)$ và $(6; -5)$.",
        steps: "Đồ thị là một đoạn thẳng liên tục có hệ số góc không đổi trong suốt $6\\text{ s}$, nên xe chuyển động thẳng đều.<br/>Vận tốc của xe: $v = \\frac{d_2 - d_1}{t_2 - t_1} = \\frac{-5 - 10}{6 - 0} = \\frac{-15}{6} = -2,5\\text{ m/s}$ (ngược chiều dương trục $Ox$).",
        analysis: "Chọn B. Đáp án D là bẫy rất hay: $-5\\text{ m}$ là tọa độ cuối, còn độ dịch chuyển sau $6\\text{ s}$ là $\\Delta d = -5 - 10 = -15\\text{ m}$. Đáp án A và C là bẫy nhầm đồ thị $d - t$ với đồ thị $v - t$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong chuyển động thẳng biến đổi đều, đồ thị vận tốc – thời gian ($v - t$) có dạng là",
      options: [
        { key: "A", text: "một đường thẳng xiên góc so với trục thời gian $Ot$." },
        { key: "B", text: "một đường thẳng song song với trục thời gian $Ot$." },
        { key: "C", text: "một đường thẳng vuông góc với trục thời gian $Ot$." },
        { key: "D", text: "một đường tròn tâm $O$." }
      ],
      answer: "A",
      explanation: {
        summary: "Dạng đồ thị vận tốc – thời gian ($v - t$) của chuyển động thẳng biến đổi đều.",
        steps: "Phương trình vận tốc $v = v_0 + a \\cdot t$ (với $a \\ne 0$) là hàm bậc nhất theo thời gian $t$, nên đồ thị $v - t$ là một đường thẳng xiên góc với trục $Ot$ có hệ số góc bằng gia tốc $a$.",
        analysis: "Chọn A. Đường song song trục $Ot$ (đáp án B) ứng với chuyển động thẳng đều ($a = 0$)."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Trong ống chân không Newton (đã hút hết không khí), khi thả đồng thời một viên bi chì và một chiếc lông chim từ cùng độ cao xuống đáy ống thì",
      options: [
        { key: "A", text: "viên bi chì chạm đáy ống trước rất lâu so với lông chim." },
        { key: "B", text: "chiếc lông chim lơ lửng không rơi xuống đáy ống." },
        { key: "C", text: "cả hai vật rơi như nhau và chạm đáy ống cùng một lúc." },
        { key: "D", text: "chiếc lông chim chạm đáy ống trước viên bi chì." }
      ],
      answer: "C",
      explanation: {
        summary: "Thí nghiệm ống Newton chứng minh tính chất rơi tự do trong chân không.",
        steps: "Khi hút hết không khí, không còn lực cản không khí, cả viên bi chì và chiếc lông chim đều rơi tự do với cùng gia tốc $g$ nên rơi nhanh như nhau và chạm đáy ống cùng một lúc.",
        analysis: "Chọn C. Sự rơi nhanh hay chậm khác nhau trong không khí là do sức cản của không khí, không phải do khối lượng nặng nhẹ."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Trong chuyển động ném ngang (bỏ qua sức cản không khí), đại lượng nào sau đây không thay đổi trong suốt thời gian vật bay trong không khí?",
      options: [
        { key: "A", text: "Độ cao của vật so với mặt đất." },
        { key: "B", text: "Tốc độ tổng hợp của vật." },
        { key: "C", text: "Thành phần vận tốc theo phương thẳng đứng." },
        { key: "D", text: "Gia tốc của vật (bằng gia tốc trọng trường $\\vec{g}$)." }
      ],
      answer: "D",
      explanation: {
        summary: "Xác định đại lượng bất biến trong suốt quá trình chuyển động ném ngang.",
        steps: "Bỏ qua sức cản không khí, vật chỉ chịu tác dụng của trọng lực $\\vec{P} = m\\vec{g}$ không đổi nên gia tốc của vật luôn bằng $\\vec{g}$ không đổi cả về hướng và độ lớn.",
        analysis: "Chọn D. Độ cao giảm dần, còn $v_y = gt$ và tốc độ tổng hợp $v = \\sqrt{v_0^2 + (gt)^2}$ đều tăng dần theo thời gian."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có độ lớn $F_1 = 18\\text{ N}$, $F_2 = 24\\text{ N}$ và có hợp lực độ lớn $F = 30\\text{ N}$. Góc hợp bởi hai vectơ $\\vec{F}_1$ và $\\vec{F}_2$ bằng",
      options: [
        { key: "A", text: "$0^\\circ$." },
        { key: "B", text: "$60^\\circ$." },
        { key: "C", text: "$90^\\circ$." },
        { key: "D", text: "$120^\\circ$." }
      ],
      answer: "C",
      explanation: {
        summary: "Tìm góc $\\alpha$ giữa hai lực đồng quy biết $F_1 = 18\\text{ N}$, $F_2 = 24\\text{ N}$ và hợp lực $F = 30\\text{ N}$.",
        steps: "Áp dụng $F^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha$.<br/>Ta thấy $F_1^2 + F_2^2 = 18^2 + 24^2 = 324 + 576 = 900 = 30^2 = F^2$.<br/>Suy ra $\\cos\\alpha = 0 \\Rightarrow \\alpha = 90^\\circ$.",
        analysis: "Chọn C. Nhận nhanh bộ tỉ lệ Pythagore $18 : 24 : 30 = 3 : 4 : 5$ để kết luận ngay hai lực vuông góc."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Khi ô tô đang chạy nhanh mà rẽ gấp sang bên trái, hành khách ngồi trên xe có xu hướng bị nghiêng người sang bên phải. Nguyên nhân là do",
      options: [
        { key: "A", text: "có lực ly tâm thực sự đẩy hành khách sang phải." },
        { key: "B", text: "theo quán tính, cơ thể hành khách có xu hướng giữ nguyên hướng chuyển động thẳng ban đầu." },
        { key: "C", text: "ghế xe tự động nghiêng sang bên phải khi đánh lái." },
        { key: "D", text: "trọng lực của Trái Đất đổi phương nghiêng sang phải." }
      ],
      answer: "B",
      explanation: {
        summary: "Giải thích hiện tượng nghiêng người khi xe rẽ gấp bằng Định luật I Newton.",
        steps: "Khi xe rẽ gấp sang trái, theo quán tính, cơ thể hành khách có xu hướng tiếp tục chuyển động thẳng theo hướng vận tốc cũ nên bị nghiêng sang bên phải so với thân xe.",
        analysis: "Chọn B. Trong hệ quy chiếu gắn với mặt đất, không có 'lực ly tâm thực sự' nào đẩy hành khách sang phải."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Một hợp lực có độ lớn $1\\text{ N}$ là hợp lực khi tác dụng vào một vật có khối lượng $1\\text{ kg}$ sẽ truyền cho vật đó gia tốc có độ lớn bằng",
      options: [
        { key: "A", text: "$9,8\\text{ m/s}^2$." },
        { key: "B", text: "$10\\text{ m/s}^2$." },
        { key: "C", text: "$1\\text{ m/s}^2$." },
        { key: "D", text: "$0,1\\text{ m/s}^2$." }
      ],
      answer: "C",
      explanation: {
        summary: "Định nghĩa đơn vị lực Newton ($\\text{N}$) theo Định luật II Newton.",
        steps: "Từ $F = m \\cdot a \\Rightarrow a = \\frac{F}{m} = \\frac{1\\text{ N}}{1\\text{ kg}} = 1\\text{ m/s}^2$.",
        analysis: "Chọn C. Tránh nhầm với trọng lượng của vật $1\\text{ kg}$ (là $9,8\\text{ N}$ hay $10\\text{ N}$)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một quyển sách nằm yên trên mặt bàn sẽ tác dụng lên mặt bàn một áp lực $\\vec{N}'$. Theo định luật III Newton, phản lực trực đối của lực $\\vec{N}'$ là",
      options: [
        { key: "A", text: "trọng lực $\\vec{P}$ của Trái Đất tác dụng lên quyển sách." },
        { key: "B", text: "phản lực vuông góc $\\vec{N}$ của mặt bàn tác dụng lên quyển sách." },
        { key: "C", text: "lực hút của quyển sách tác dụng lên Trái Đất." },
        { key: "D", text: "áp lực của chân bàn đè xuống mặt sàn nhà." }
      ],
      answer: "B",
      explanation: {
        summary: "Xác định đúng cặp lực – phản lực giữa quyển sách và mặt bàn theo Định luật III Newton.",
        steps: "Lực $\\vec{N}'$ do quyển sách tác dụng lên mặt bàn. Theo định luật III Newton, phản lực trực đối của nó phải do mặt bàn tác dụng ngược lại lên quyển sách – đó chính là phản lực vuông góc $\\vec{N}$.",
        analysis: "Chọn B. Đáp án A là bẫy rất phổ biến: trọng lực $\\vec{P}$ do Trái Đất tác dụng lên sách (phản lực của $\\vec{P}$ là lực hút của sách lên Trái Đất ở đáp án C)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khi tên lửa phóng lên cao, động cơ phụt mạnh một luồng khí nóng hướng xuống dưới. Lực trực tiếp đẩy thân tên lửa bay vọt lên cao là",
      options: [
        { key: "A", text: "phản lực của luồng khí phụt ra tác dụng ngược lại lên thân tên lửa." },
        { key: "B", text: "lực đẩy của luồng khí đập vào mặt đất bệ phóng." },
        { key: "C", text: "lực nâng khí động học của bầu khí quyển Trái Đất." },
        { key: "D", text: "trọng lực của Trái Đất đổi chiều khi ở bệ phóng." }
      ],
      answer: "A",
      explanation: {
        summary: "Ứng dụng Định luật III Newton vào nguyên lí chuyển động bằng phản lực của tên lửa.",
        steps: "Thân tên lửa đẩy mạnh luồng khí phụt về phía sau (xuống dưới), đồng thời theo định luật III Newton, luồng khí đó tác dụng trở lại lên thân tên lửa một phản lực có cùng độ lớn hướng lên trên đẩy tên lửa bay vọt đi.",
        analysis: "Chọn A. Nhờ cơ chế này mà tên lửa vẫn tăng tốc được ngoài khoảng không vũ trụ (không cần bệ phóng hay không khí để đẩy vào)."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Đặt một khối gỗ hình hộp chữ nhật (các mặt bên có diện tích khác nhau) trượt đều trên cùng một mặt sàn nằm ngang đồng chất. Nếu lật khối gỗ để mặt tiếp xúc với sàn có diện tích tăng gấp đôi rồi tiếp tục kéo trượt đều thì độ lớn lực ma sát trượt sẽ",
      options: [
        { key: "A", text: "tăng gấp đôi." },
        { key: "B", text: "giảm một nửa." },
        { key: "C", text: "tăng gấp bốn." },
        { key: "D", text: "không thay đổi." }
      ],
      answer: "D",
      explanation: {
        summary: "Tính chất phụ thuộc của lực ma sát trượt vào diện tích bề mặt tiếp xúc.",
        steps: "Lực ma sát trượt $F_{\\text{ms}} = \\mu_t N$ không phụ thuộc vào diện tích mặt tiếp xúc mà chỉ phụ thuộc vào vật liệu, tình trạng hai bề mặt và độ lớn áp lực $N = P$. Khi lật khối gỗ, cả $\\mu_t$ và $N$ đều không đổi nên $F_{\\text{ms}}$ không đổi.",
        analysis: "Chọn D. Đây là một trong những tính chất thực nghiệm quan trọng nhất của lực ma sát trượt khô."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Trong trận đấu bóng chuyền, một vận động viên phát bóng ở độ cao $h = 2,45\\text{ m}$ so với mặt sân sao cho bóng bay ra theo phương nằm ngang với tốc độ $v_0 = 18\\text{ m/s}$. Biết vị trí phát bóng cách lưới $9\\text{ m}$ theo phương ngang và mép trên của lưới cao $2,24\\text{ m}$; sân bên kia giới hạn bởi vạch cuối sân cách lưới $9\\text{ m}$ (tổng khoảng cách từ điểm phát đến cuối sân đối phương là $18\\text{ m}$). Bỏ qua sức cản không khí, lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        {
          key: "a",
          text: "Thời gian từ lúc phát bóng đến khi bóng chạm mặt sân (nếu không vướng lưới) là $0,7\\text{ s}$.",
          answer: true,
          explanation: "Đúng. Thời gian rơi chạm sân là $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 2,45}{10}} = \\sqrt{0,49} = 0,7\\text{ s}$."
        },
        {
          key: "b",
          text: "Nếu không vướng lưới, tầm bay xa của quả bóng trên mặt sân tính từ vị trí phát là $15,6\\text{ m}$.",
          answer: false,
          explanation: "Sai. Tầm bay xa là $L = v_0 t = 18 \\times 0,7 = 12,6\\text{ m}$ (không phải $15,6\\text{ m}$)."
        },
        {
          key: "c",
          text: "Khi bay tới mặt phẳng thẳng đứng chứa lưới (cách chỗ phát $9\\text{ m}$), quả bóng đã rơi xuống được đoạn $1,25\\text{ m}$ nên bị mắc vào lưới.",
          answer: true,
          explanation: "Đúng. Thời gian bay tới lưới là $t_1 = \\frac{9}{18} = 0,5\\text{ s}$. Quả bóng rơi xuống đoạn $y_1 = \\frac{1}{2}g t_1^2 = 5 \\times 0,5^2 = 1,25\\text{ m}$, còn cách sân $2,45 - 1,25 = 1,20\\text{ m} < 2,24\\text{ m}$ nên bị mắc vào lưới."
        },
        {
          key: "d",
          text: "Giữ nguyên độ cao phát bóng $2,45\\text{ m}$, để bóng vừa qua khỏi mép trên của lưới (cao $2,24\\text{ m}$) và vẫn rơi trong sân đối phương (tầm xa không quá $18\\text{ m}$) thì tốc độ phát ngang $v_0$ phải lớn hơn $43,9\\text{ m/s}$, do đó bóng chắc chắn bay ra ngoài biên cuối sân.",
          answer: true,
          explanation: "Đúng. Để qua lưới, khi $x = 9\\text{ m}$ bóng chỉ được rơi tối đa $\\Delta y = 2,45 - 2,24 = 0,21\\text{ m} \\Rightarrow t_{\\text{lưới}} = \\sqrt{\\frac{2 \\times 0,21}{10}} = \\sqrt{0,042} \\approx 0,205\\text{ s} \\Rightarrow v_0 > \\frac{9}{0,205} \\approx 43,9\\text{ m/s}$. Khi đó tầm xa $L = v_0 \\times 0,7 > 30,7\\text{ m} > 18\\text{ m}$ nên chắc chắn bay ra ngoài biên cuối sân."
        }
      ],
      explanation: {
        summary: "Bài toán thực tế ném ngang trong môn bóng chuyền: $h = 2,45\\text{ m}$, $v_0 = 18\\text{ m/s}$, lưới cách $9\\text{ m}$ cao $2,24\\text{ m}$, biên cuối cách $18\\text{ m}$.",
        steps: "a) $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{4,9}{10}} = 0,7\\text{ s}$ (Đúng).<br/>b) $L = v_0 t = 18 \\times 0,7 = 12,6\\text{ m} \\ne 15,6\\text{ m}$ (Sai).<br/>c) Tại $x = 9\\text{ m}$: $t_1 = \\frac{9}{18} = 0,5\\text{ s} \\Rightarrow y_1 = \\frac{1}{2} \\times 10 \\times 0,5^2 = 1,25\\text{ m}$. Độ cao bóng $2,45 - 1,25 = 1,20\\text{ m} < 2,24\\text{ m} \\Rightarrow$ mắc lưới (Đúng).<br/>d) Điều kiện qua lưới: $y(9) < 2,45 - 2,24 = 0,21\\text{ m} \\Rightarrow \\frac{1}{2}g\\left(\\frac{9}{v_0}\\right)^2 < 0,21 \\Rightarrow v_0 > \\frac{9}{\\sqrt{0,042}} \\approx 43,92\\text{ m/s}$. Khi đó $L = 0,7 v_0 > 30,74\\text{ m} > 18\\text{ m}$, chắc chắn ra ngoài sân (Đúng).",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Đúng, d) Đúng. Ý d giải thích vì sao trong thực tế các vận động viên phát bóng chuyền không bao giờ phát hoàn toàn ngang ở độ cao $2,45\\text{ m}$ mà phải phát hơi chếch lên hoặc nhảy đập từ độ cao lớn hơn nhiều."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một thùng hàng nằm trên sàn nhẵn nằm ngang chịu tác dụng đồng thời của hai lực kéo nằm ngang đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có độ lớn $F_1 = 50\\text{ N}$ và $F_2 = 50\\sqrt{3}\\text{ N}$.",
      statements: [
        {
          key: "a",
          text: "Nếu hai lực $\\vec{F}_1$ và $\\vec{F}_2$ cùng hướng thì độ lớn hợp lực tác dụng lên thùng hàng là $50(1 + \\sqrt{3})\\text{ N}$.",
          answer: true,
          explanation: "Đúng. Khi hai lực cùng hướng ($\\alpha = 0^\\circ$): $F = F_1 + F_2 = 50 + 50\\sqrt{3} = 50(1 + \\sqrt{3})\\text{ N}$."
        },
        {
          key: "b",
          text: "Hai lực $\\vec{F}_1$ và $\\vec{F}_2$ có thể cân bằng nhau khi chúng ngược hướng nhau.",
          answer: false,
          explanation: "Sai. Hai lực cân bằng phải có CÙNG độ lớn. Ở đây $F_1 = 50\\text{ N} \\ne F_2 = 50\\sqrt{3}\\text{ N}$ nên dù ngược hướng hợp lực vẫn khác $0$ ($F_{\\min} = 50(\\sqrt{3} - 1)\\text{ N}$)."
        },
        {
          key: "c",
          text: "Khi hai lực $\\vec{F}_1$ và $\\vec{F}_2$ vuông góc với nhau thì độ lớn hợp lực bằng $100\\text{ N}$.",
          answer: true,
          explanation: "Đúng. Khi $\\vec{F}_1 \\perp \\vec{F}_2$: $F = \\sqrt{50^2 + (50\\sqrt{3})^2} = \\sqrt{2500 + 7500} = \\sqrt{10000} = 100\\text{ N}$."
        },
        {
          key: "d",
          text: "Khi hai lực $\\vec{F}_1$ và $\\vec{F}_2$ vuông góc với nhau, vectơ hợp lực $\\vec{F}$ hợp với vectơ lực $\\vec{F}_1$ một góc $60^\\circ$.",
          answer: true,
          explanation: "Đúng. Gọi $\\varphi$ là góc hợp bởi $\\vec{F}$ và $\\vec{F}_1$, ta có $\\tan\\varphi = \\frac{F_2}{F_1} = \\frac{50\\sqrt{3}}{50} = \\sqrt{3} \\Rightarrow \\varphi = 60^\\circ$."
        }
      ],
      explanation: {
        summary: "Tổng hợp hai lực đồng quy $F_1 = 50\\text{ N}$ và $F_2 = 50\\sqrt{3}\\text{ N}$ theo các góc hợp khác nhau.",
        steps: "a) Cùng hướng: $F = F_1 + F_2 = 50(1 + \\sqrt{3})\\text{ N}$ (Đúng).<br/>b) Vì $F_1 \\ne F_2$ nên không thể cân bằng nhau (Sai).<br/>c) Vuông góc: $F = \\sqrt{50^2 + (50\\sqrt{3})^2} = 100\\text{ N}$ (Đúng).<br/>d) $\\tan(\\vec{F}, \\vec{F}_1) = \\frac{F_2}{F_1} = \\sqrt{3} \\Rightarrow \\varphi = 60^\\circ$ (Đúng).",
        analysis: "Kết quả: a) Đúng, b) Sai, c) Đúng, d) Đúng. Lưu ý vectơ hợp lực luôn lệch gần về phía lực có độ lớn lớn hơn ($F_2 > F_1$ nên hợp với $F_2$ góc $30^\\circ$ và hợp với $F_1$ góc $60^\\circ$)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một xe đạp đang đi xuống một con dốc thẳng dài với tốc độ đầu dốc là $2\\text{ m/s}$, chuyển động thẳng nhanh dần đều với gia tốc $0,6\\text{ m/s}^2$ và đến chân dốc đạt tốc độ $8\\text{ m/s}$. Chiều dài của con dốc bằng bao nhiêu mét?",
      answer: 50,
      displayAnswer: "50",
      tolerance: 0.2,
      unit: "$\\text{m}$",
      explanation: {
        summary: "Chuyển động thẳng nhanh dần đều: $v_0 = 2\\text{ m/s}$, $v = 8\\text{ m/s}$, $a = 0,6\\text{ m/s}^2$. Tìm quãng đường $s$.",
        steps: "Áp dụng công thức độc lập với thời gian: $v^2 - v_0^2 = 2as$.<br/>Suy ra chiều dài con dốc: $s = \\frac{v^2 - v_0^2}{2a} = \\frac{8^2 - 2^2}{2 \\times 0,6} = \\frac{64 - 4}{1,2} = \\frac{60}{1,2} = 50\\text{ m}$.",
        analysis: "Đáp số: $50\\text{ m}$. Tránh nhầm công thức thành $(v - v_0)^2 / (2a)$ (sẽ ra sai là $30\\text{ m}$)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Quả bóng đá khối lượng $450\\text{ g}$ đang nằm yên trên chấm phạt đền thì được cầu thủ sút mạnh. Thời gian chân cầu thủ tiếp xúc với bóng là $0,015\\text{ s}$ làm bóng bay đi với tốc độ $24\\text{ m/s}$. Coi lực sút không đổi trong thời gian va chạm và bỏ qua các lực khác. Độ lớn lực sút của chân cầu thủ tác dụng lên bóng bằng bao nhiêu $\\text{N}$?",
      answer: 720,
      displayAnswer: "720",
      tolerance: 1,
      unit: "$\\text{N}$",
      explanation: {
        summary: "Cho $m = 450\\text{ g} = 0,45\\text{ kg}$, $v_0 = 0$, $v = 24\\text{ m/s}$, $\\Delta t = 0,015\\text{ s}$. Tính lực sút $F$.",
        steps: "Đổi đơn vị: $m = 450\\text{ g} = 0,45\\text{ kg}$.<br/>Gia tốc của bóng trong lúc va chạm: $a = \\frac{v - v_0}{\\Delta t} = \\frac{24 - 0}{0,015} = 1600\\text{ m/s}^2$.<br/>Độ lớn lực sút theo định luật II Newton: $F = m \\cdot a = 0,45 \\times 1600 = 720\\text{ N}$.",
        analysis: "Đáp số: $720\\text{ N}$. Bẫy thường gặp là quên đổi $450\\text{ g}$ sang $0,45\\text{ kg}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một vật nặng có khối lượng $m = 4,8\\text{ kg}$ được treo đứng yên cân bằng tại nút $O$ bằng hai sợi dây nhẹ không dãn gắn vào trần ngang. Biết mỗi dây hợp với phương thẳng đứng một góc $60^\\circ$ như hình vẽ. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực căng trên mỗi sợi dây bằng bao nhiêu $\\text{N}$?",
      image: "assets/images/ly10-vua/image8.png",
      answer: 48,
      displayAnswer: "48",
      tolerance: 0.2,
      unit: "$\\text{N}$",
      explanation: {
        summary: "Cân bằng của chất điểm tại nút $O$ dưới 3 lực đồng quy $\\vec{P}, \\vec{T}_1, \\vec{T}_2$ đối xứng, mỗi dây hợp với phương thẳng đứng góc $60^\\circ$.",
        steps: "Trọng lượng của vật: $P = mg = 4,8 \\times 10 = 48\\text{ N}$.<br/>Do tính đối xứng nên $T_1 = T_2 = T$. Chiếu điều kiện cân bằng $\\vec{T}_1 + \\vec{T}_2 + \\vec{P} = \\vec{0}$ lên phương thẳng đứng:<br/>$T_1\\cos 60^\\circ + T_2\\cos 60^\\circ = P \\Rightarrow 2T \\cdot 0,5 = 48 \\Rightarrow T = 48\\text{ N}$.",
        analysis: "Đáp số: $48\\text{ N}$. Nhận xét nhanh: hai dây hợp với nhau góc $120^\\circ$ và $T_1 = T_2 = T$ nên hợp lực của hai lực căng có độ lớn đúng bằng $T$, cân bằng với $P = 48\\text{ N}$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một ô tô đang chạy thẳng trên đường ngang với tốc độ $54\\text{ km/h}$ thì tài xế phanh khẩn cấp làm các bánh xe bị hãm cứng và trượt trên mặt đường với hệ số ma sát trượt $\\mu_t = 0,60$. Lấy $g = 10\\text{ m/s}^2$. Quãng đường trượt của ô tô từ lúc bắt đầu phanh đến khi dừng hẳn bằng bao nhiêu mét?",
      answer: 18.75,
      displayAnswer: "18,75",
      tolerance: 0.05,
      unit: "$\\text{m}$",
      explanation: {
        summary: "Ô tô trượt phanh trên đường ngang: $v_0 = 54\\text{ km/h} = 15\\text{ m/s}$, $\\mu_t = 0,60$, $g = 10\\text{ m/s}^2$. Tìm quãng đường trượt đến khi dừng hẳn.",
        steps: "Đổi đơn vị: $v_0 = \\frac{54}{3,6} = 15\\text{ m/s}$.<br/>Khi phanh trượt trên đường ngang, chỉ có lực ma sát trượt cản trở chuyển động theo phương ngang: $-F_{\\text{ms}} = ma \\Rightarrow -\\mu_t mg = ma \\Rightarrow a = -\\mu_t g = -0,60 \\times 10 = -6\\text{ m/s}^2$.<br/>Quãng đường trượt đến khi dừng hẳn ($v = 0$): $s = \\frac{v^2 - v_0^2}{2a} = \\frac{0 - 15^2}{2 \\times (-6)} = \\frac{225}{12} = 18,75\\text{ m}$.",
        analysis: "Đáp số: $18,75\\text{ m}$. Lưu ý thú vị: gia tốc phanh trượt $a = -\\mu_t g$ không phụ thuộc vào khối lượng $m$ của ô tô."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Bài 1 (Tự luận)",
      prompt: "Thả rơi tự do một vật nhỏ từ độ cao $180\\text{ m}$ so với mặt đất. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.<br/>a) Tính thời gian rơi của vật cho đến khi chạm đất và tốc độ của vật ngay khi chạm đất. (0,5 điểm)<br/>b) Tính quãng đường vật rơi được trong giây thứ $4$ và trong $2\\text{ s}$ cuối cùng trước khi chạm đất. (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a1) Thời gian rơi của vật cho đến khi chạm đất",
          answer: 6,
          displayAnswer: "6",
          tolerance: 0.05,
          unit: "$\\text{s}$",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-1-a2",
          label: "a2) Tốc độ của vật ngay khi chạm đất",
          answer: 60,
          displayAnswer: "60",
          tolerance: 0.2,
          unit: "$\\text{m/s}$",
          points: 0.25,
          isBonus: false
        },
        {
          id: "p4-1-b1",
          label: "b1) Quãng đường vật rơi được trong giây thứ $4$",
          answer: 35,
          displayAnswer: "35",
          tolerance: 0.2,
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-1-b2",
          label: "b2) Quãng đường vật rơi được trong $2\\text{ s}$ cuối cùng trước khi chạm đất",
          answer: 100,
          displayAnswer: "100",
          tolerance: 0.5,
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Bài toán rơi tự do từ độ cao $h = 180\\text{ m}$, $g = 10\\text{ m/s}^2$ kết hợp tính quãng đường trong giây thứ $n$ và trong $k$ giây cuối.",
        steps: "a) Thời gian rơi: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 180}{10}} = \\sqrt{36} = 6\\text{ s}$.<br/>Tốc độ ngay khi chạm đất: $v = g t = 10 \\times 6 = 60\\text{ m/s}$.<br/>b) Quãng đường rơi trong giây thứ $4$ (từ $t = 3\\text{ s}$ đến $t = 4\\text{ s}$):<br/>$\\Delta s_4 = s(4) - s(3) = \\frac{1}{2}g(4^2 - 3^2) = 5 \\times (16 - 9) = 35\\text{ m}$.<br/>Quãng đường rơi trong $2\\text{ s}$ cuối cùng (từ $t = 4\\text{ s}$ đến $t = 6\\text{ s}$):<br/>$\\Delta s_{\\text{2s cuối}} = h - s(4) = 180 - \\frac{1}{2} \\times 10 \\times 4^2 = 180 - 80 = 100\\text{ m}$.",
        analysis: "Kết quả: $t = 6\\text{ s}$, $v = 60\\text{ m/s}$, $\\Delta s_4 = 35\\text{ m}$, $\\Delta s_{\\text{2s cuối}} = 100\\text{ m}$. Luôn phân biệt 'trong $4\\text{ s}$ đầu' ($80\\text{ m}$) với 'trong giây thứ $4$' ($35\\text{ m}$)."
      }
    },
    {
      id: "p4-2",
      label: "Bài 2 (Tự luận)",
      prompt: "Một thùng hàng khối lượng $m = 10\\text{ kg}$ đặt đứng yên trên mặt sàn nằm ngang, được kéo bởi một lực $\\vec{F}$ có độ lớn $F = 50\\text{ N}$ hướng chếch lên trên, hợp với phương ngang một góc $\\alpha = 37^\\circ$. Biết hệ số ma sát trượt giữa thùng hàng và mặt sàn là $\\mu_t = 0,20$; lấy $g = 10\\text{ m/s}^2$, $\\sin 37^\\circ = 0,6$ và $\\cos 37^\\circ = 0,8$.<br/>a) Vẽ sơ đồ lực, tính độ lớn lực ma sát trượt tác dụng lên thùng hàng và gia tốc của thùng hàng. (1,0 điểm)<br/>b) Tính quãng đường thùng hàng đi được sau $3\\text{ s}$ đầu tiên kể từ lúc bắt đầu chuyển động. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a1) Độ lớn lực ma sát trượt $F_{\\text{ms}}$ tác dụng lên thùng hàng",
          answer: 14,
          displayAnswer: "14",
          tolerance: 0.1,
          unit: "$\\text{N}$",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2-a2",
          label: "a2) Gia tốc $a$ của thùng hàng",
          answer: 2.6,
          displayAnswer: "2,6",
          tolerance: 0.05,
          unit: "$\\text{m/s}^2$",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-2-b",
          label: "b) Quãng đường thùng hàng đi được sau $3\\text{ s}$ đầu tiên",
          answer: 11.7,
          displayAnswer: "11,7",
          tolerance: 0.1,
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Bài toán kéo vật bằng lực xiên chếch lên góc $\\alpha = 37^\\circ$ trên sàn ngang có ma sát: $m = 10\\text{ kg}$, $F = 50\\text{ N}$, $\\mu_t = 0,20$.",
        steps: "Chọn hệ trục $Oxy$ với $Ox$ nằm ngang theo chiều chuyển động, $Oy$ thẳng đứng hướng lên. Các lực tác dụng gồm: $\\vec{P}, \\vec{N}, \\vec{F}, \\vec{F}_{\\text{ms}}$.<br/>a) Chiếu phương trình định luật II Newton lên $Oy$ ($a_y = 0$):<br/>$N + F\\sin 37^\\circ - P = 0 \\Rightarrow N = mg - F\\sin 37^\\circ = 10 \\times 10 - 50 \\times 0,6 = 100 - 30 = 70\\text{ N}$.<br/>Độ lớn lực ma sát trượt: $F_{\\text{ms}} = \\mu_t N = 0,20 \\times 70 = 14\\text{ N}$.<br/>Chiếu lên $Ox$: $F\\cos 37^\\circ - F_{\\text{ms}} = ma \\Rightarrow a = \\frac{50 \\times 0,8 - 14}{10} = \\frac{40 - 14}{10} = 2,6\\text{ m/s}^2$.<br/>b) Vì thùng bắt đầu chuyển động từ trạng thái đứng yên ($v_0 = 0$), quãng đường sau $t = 3\\text{ s}$ là:<br/>$s = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 2,6 \\times 3^2 = 11,7\\text{ m}$.",
        analysis: "Kết quả: $F_{\\text{ms}} = 14\\text{ N}$, $a = 2,6\\text{ m/s}^2$, $s = 11,7\\text{ m}$. Bẫy lớn nhất của dạng bài kéo xiên chếch lên là quên thành phần $F\\sin\\alpha$ làm giảm áp lực $N$ (nếu lấy nhầm $N = mg = 100\\text{ N}$ sẽ ra sai $F_{\\text{ms}} = 20\\text{ N}$)."
      }
    }
  ]
};
