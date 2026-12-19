window.EXAM_BANK = window.EXAM_BANK || {};
window.EXAM_BANK["ly10-de-12"] = {
  id: "ly10-de-12",
  grade: 10,
  title: "Đề 12 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 6 Đề TSA – Đề số 1",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$ (trừ khi đề bài quy định giá trị khác như $g = 9,8\\text{ m/s}^2$). Bỏ qua sức cản của không khí.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Khi một vật chuyển động thẳng không đổi chiều thì",
      options: [
        { key: "A", text: "độ lớn độ dịch chuyển bằng quãng đường đi được." },
        { key: "B", text: "độ lớn độ dịch chuyển luôn nhỏ hơn quãng đường đi được." },
        { key: "C", text: "độ lớn độ dịch chuyển luôn lớn hơn quãng đường đi được." },
        { key: "D", text: "độ dịch chuyển luôn bằng $0$." }
      ],
      answer: "A",
      explanation: {
        summary: "Xét mối liên hệ giữa quãng đường đi được $s$ và độ lớn độ dịch chuyển $|d|$ trong chuyển động thẳng không đổi chiều.",
        steps: "Khi vật đi dọc theo một đường thẳng và không đổi chiều, vectơ độ dịch chuyển $\\vec{d}$ nối điểm đầu với điểm cuối nằm trùng trên quỹ đạo chuyển động, nên $|\\vec{d}| = s$.",
        analysis: "Chọn A. Lưu ý: Trong mọi chuyển động nói chung, luôn có $|\\vec{d}| \\le s$; dấu bằng chỉ xảy ra khi vật chuyển động thẳng và không đổi chiều."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một người đi xe đạp trên đoạn đường thẳng gồm hai chặng: chặng đầu đi được $3\\text{ km}$ trong $10\\text{ phút}$, chặng sau đi tiếp $6\\text{ km}$ trong $20\\text{ phút}$. Tốc độ trung bình của người đó trên cả quãng đường là",
      options: [
        { key: "A", text: "$15\\text{ km/h}$." },
        { key: "B", text: "$18\\text{ km/h}$." },
        { key: "C", text: "$20\\text{ km/h}$." },
        { key: "D", text: "$24\\text{ km/h}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Cho $s_1 = 3\\text{ km}$, $t_1 = 10\\text{ phút}$; $s_2 = 6\\text{ km}$, $t_2 = 20\\text{ phút}$. Tìm tốc độ trung bình trên cả quãng đường.",
        steps: "Tổng quãng đường đi được: $s = s_1 + s_2 = 3 + 6 = 9\\text{ km}$.<br/>Tổng thời gian đi: $t = t_1 + t_2 = 10 + 20 = 30\\text{ phút} = 0,5\\text{ h}$.<br/>Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{9}{0,5} = 18\\text{ km/h}$.",
        analysis: "Chọn B. Bẫy thường gặp là quên đổi đơn vị phút sang giờ hoặc tính trung bình cộng tốc độ hai chặng khi thời gian hai chặng khác nhau."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một ô tô đồ chơi chuyển động thẳng được cho như hình vẽ. Vận tốc của ô tô trong $4\\text{ s}$ đầu là",
      image: "assets/images/ly10-tsa/de1_tsa3.png",
      options: [
        { key: "A", text: "$2,5\\text{ m/s}$." },
        { key: "B", text: "$4,0\\text{ m/s}$." },
        { key: "C", text: "$5,0\\text{ m/s}$." },
        { key: "D", text: "$20\\text{ m/s}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Đọc đồ thị độ dịch chuyển – thời gian ($d - t$): độ dốc (hệ số góc) của đoạn thẳng biểu diễn chính là vận tốc chuyển động thẳng đều.",
        steps: "Từ đồ thị, trong $4\\text{ s}$ đầu (từ $t_1 = 0\\text{ s}$ đến $t_2 = 4\\text{ s}$), độ dịch chuyển tăng đều từ $d_1 = 0\\text{ m}$ đến $d_2 = 20\\text{ m}$.<br/>Vận tốc của ô tô: $v = \\frac{\\Delta d}{\\Delta t} = \\frac{20 - 0}{4 - 0} = 5,0\\text{ m/s}$.",
        analysis: "Chọn C. Tránh nhầm lẫn giữa giá trị độ dịch chuyển $d = 20\\text{ m}$ (đáp án D) với vận tốc $v = \\Delta d / \\Delta t$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong chuyển động thẳng nhanh dần đều, vectơ gia tốc $\\vec{a}$ có đặc điểm nào sau đây?",
      options: [
        { key: "A", text: "Ngược chiều với vectơ vận tốc và có độ lớn không đổi." },
        { key: "B", text: "Vuông góc với vectơ vận tốc và có độ lớn tăng dần." },
        { key: "C", text: "Cùng chiều với vectơ vận tốc và có độ lớn tăng đều theo thời gian." },
        { key: "D", text: "Cùng chiều với vectơ vận tốc và có độ lớn không đổi." }
      ],
      answer: "D",
      explanation: {
        summary: "Đặc điểm của vectơ gia tốc $\\vec{a}$ trong chuyển động thẳng nhanh dần đều.",
        steps: "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc $\\vec{a}$ là một vectơ không đổi (phương, chiều và độ lớn đều không đổi).<br/>Do là chuyển động nhanh dần đều nên $\\vec{a}$ cùng chiều với $\\vec{v}$ (hay $a \\cdot v > 0$).",
        analysis: "Chọn D. Học sinh rất hay chọn nhầm đáp án C vì nhầm 'vận tốc tăng đều' thành 'gia tốc tăng đều'."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một xe máy đang chạy với vận tốc $10\\text{ m/s}$ thì hãm phanh, chuyển động thẳng chậm dần đều với gia tốc có độ lớn $2\\text{ m/s}^2$. Quãng đường xe đi được kể từ lúc hãm phanh đến khi dừng hẳn là",
      options: [
        { key: "A", text: "$25\\text{ m}$." },
        { key: "B", text: "$50\\text{ m}$." },
        { key: "C", text: "$20\\text{ m}$." },
        { key: "D", text: "$10\\text{ m}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Chuyển động thẳng chậm dần đều với $v_0 = 10\\text{ m/s}$, $v = 0$, độ lớn gia tốc $|a| = 2\\text{ m/s}^2$. Tìm quãng đường phanh $s$.",
        steps: "Chọn chiều dương là chiều chuyển động của xe, khi đó $v_0 = 10\\text{ m/s}$, $v = 0\\text{ m/s}$, $a = -2\\text{ m/s}^2$.<br/>Áp dụng hệ thức độc lập thời gian: $v^2 - v_0^2 = 2as \\Rightarrow s = \\frac{0^2 - 10^2}{2 \\times (-2)} = \\frac{-100}{-4} = 25\\text{ m}$.",
        analysis: "Chọn A. Cần chú ý dấu âm của gia tốc $a$ khi chậm dần đều theo chiều dương và hệ số $2$ trong công thức $2as$ (quên số $2$ sẽ ra nhầm $50\\text{ m}$)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Chuyển động rơi tự do của một vật gần mặt đất (bỏ qua sức cản của không khí) là chuyển động",
      options: [
        { key: "A", text: "thẳng đều theo phương thẳng đứng, chiều từ trên xuống dưới." },
        { key: "B", text: "thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống dưới." },
        { key: "C", text: "thẳng chậm dần đều theo phương thẳng đứng, chiều từ trên xuống dưới." },
        { key: "D", text: "cong đều theo phương nằm ngang." }
      ],
      answer: "B",
      explanation: {
        summary: "Nhận biết bản chất và đặc điểm của chuyển động rơi tự do gần mặt đất.",
        steps: "Vật rơi tự do chỉ chịu tác dụng của trọng lực không đổi $\\vec{P} = m\\vec{g}$ hướng thẳng đứng xuống dưới, với vận tốc ban đầu $v_0 = 0$. Do đó vật chuyển động thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống dưới với gia tốc $g$.",
        analysis: "Chọn B. Rơi tự do luôn là chuyển động thẳng nhanh dần đều, không phải thẳng đều."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một vật được ném theo phương ngang từ độ cao $h$ so với mặt đất (bỏ qua sức cản của không khí). Thời gian rơi của vật phụ thuộc vào",
      options: [
        { key: "A", text: "vận tốc ném ban đầu $v_0$." },
        { key: "B", text: "khối lượng của vật." },
        { key: "C", text: "độ cao $h$ và gia tốc rơi tự do $g$." },
        { key: "D", text: "cả khối lượng của vật và vận tốc ném ban đầu $v_0$." }
      ],
      answer: "C",
      explanation: {
        summary: "Xét chuyển động thành phần theo phương thẳng đứng $Oy$ của vật ném ngang.",
        steps: "Theo phương thẳng đứng $Oy$, vật rơi tự do từ độ cao $h$ với $v_{0y} = 0$, phương trình $y = \\frac{1}{2}gt^2$.<br/>Khi chạm đất ($y = h$), thời gian rơi là $t = \\sqrt{\\frac{2h}{g}}$.",
        analysis: "Chọn C. Thời gian rơi của vật ném ngang hoàn toàn độc lập với vận tốc ném ngang $v_0$ và khối lượng $m$ của vật."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hai lực đồng quy có độ lớn $F_1 = 6\\text{ N}$ và $F_2 = 8\\text{ N}$ có phương vuông góc với nhau. Độ lớn hợp lực của hai lực này là",
      options: [
        { key: "A", text: "$2\\text{ N}$." },
        { key: "B", text: "$7\\text{ N}$." },
        { key: "C", text: "$14\\text{ N}$." },
        { key: "D", text: "$10\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy vuông góc $\\vec{F}_1 \\perp \\vec{F}_2$ với $F_1 = 6\\text{ N}$, $F_2 = 8\\text{ N}$.",
        steps: "Áp dụng định lí Pythagore cho hai lực vuông góc: $F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$.",
        analysis: "Chọn D. Không được cộng đại số $6 + 8 = 14\\text{ N}$ (chỉ đúng khi hai lực cùng chiều) hay trừ $8 - 6 = 2\\text{ N}$ (chỉ đúng khi ngược chiều)."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Khi xe buýt đang chạy thẳng đều mà đột ngột phanh gấp, hành khách đứng trên xe có xu hướng ngã về phía trước là do",
      options: [
        { key: "A", text: "quán tính của hành khách." },
        { key: "B", text: "lực ma sát giữa giày và sàn xe tăng đột ngột." },
        { key: "C", text: "trọng lực tác dụng lên hành khách tăng lên." },
        { key: "D", text: "lực đẩy của không khí từ phía sau." }
      ],
      answer: "A",
      explanation: {
        summary: "Giải thích hiện tượng thực tế dựa vào Định luật I Newton (tính chất quán tính).",
        steps: "Khi xe đột ngột phanh gấp, chân hành khách dừng lại cùng với sàn xe nhờ lực ma sát, nhưng phần thân trên do có quán tính vẫn giữ xu hướng tiếp tục chuyển động với vận tốc cũ nên bị ngã nhào về phía trước.",
        analysis: "Chọn A. Quán tính là tính chất bảo toàn trạng thái đứng yên hoặc chuyển động thẳng đều của mọi vật."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Theo định luật II Newton, biểu thức liên hệ giữa gia tốc $\\vec{a}$ của một vật khối lượng $m$ và hợp lực $\\vec{F}$ tác dụng lên nó là",
      options: [
        { key: "A", text: "$\\vec{a} = m \\cdot \\vec{F}$." },
        { key: "B", text: "$\\vec{a} = \\dfrac{\\vec{F}}{m}$." },
        { key: "C", text: "$\\vec{F} = \\dfrac{\\vec{a}}{m}$." },
        { key: "D", text: "$m = \\vec{F} \\cdot \\vec{a}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Phát biểu và biểu thức vectơ của Định luật II Newton.",
        steps: "Gia tốc của một vật cùng hướng với hợp lực tác dụng lên vật; độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực và tỉ lệ nghịch với khối lượng của vật: $\\vec{a} = \\frac{\\vec{F}}{m}$ (hay $\\vec{F} = m\\vec{a}$).",
        analysis: "Chọn B. Lưu ý phép chia hai đại lượng vectơ hay nhân hai đại lượng vectơ như đáp án D là sai về mặt toán học lẫn vật lí."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Theo định luật III Newton, lực và phản lực là cặp lực",
      options: [
        { key: "A", text: "cùng tác dụng vào một vật và triệt tiêu nhau." },
        { key: "B", text: "cùng giá, cùng chiều và cùng độ lớn." },
        { key: "C", text: "cùng giá, ngược chiều, cùng độ lớn và tác dụng vào hai vật khác nhau." },
        { key: "D", text: "có độ lớn tỉ lệ thuận với khối lượng của mỗi vật." }
      ],
      answer: "C",
      explanation: {
        summary: "Các đặc điểm cốt lõi của cặp lực và phản lực theo Định luật III Newton.",
        steps: "Theo định luật III Newton: $\\vec{F}_{AB} = -\\vec{F}_{BA}$. Lực và phản lực luôn xuất hiện và mất đi đồng thời, cùng bản chất, cùng giá, ngược chiều, cùng độ lớn nhưng đặt vào hai vật tương tác khác nhau.",
        analysis: "Chọn C. Bẫy kinh điển là đáp án A: lực và phản lực KHÔNG cân bằng và KHÔNG triệt tiêu nhau vì chúng đặt vào hai vật khác nhau."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một thùng gỗ có khối lượng $10\\text{ kg}$ trượt trên sàn nhà nằm ngang. Biết hệ số ma sát trượt giữa thùng gỗ và sàn là $\\mu = 0,25$ và lấy $g = 10\\text{ m/s}^2$. Độ lớn lực ma sát trượt tác dụng lên thùng gỗ là",
      options: [
        { key: "A", text: "$2,5\\text{ N}$." },
        { key: "B", text: "$40\\text{ N}$." },
        { key: "C", text: "$100\\text{ N}$." },
        { key: "D", text: "$25\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Vật khối lượng $m = 10\\text{ kg}$ trượt trên sàn ngang, $\\mu = 0,25$, $g = 10\\text{ m/s}^2$. Tính $F_{\\text{ms}}$.",
        steps: "Trên mặt sàn nằm ngang (không có lực xiên), áp lực bằng trọng lượng: $N = P = m \\cdot g = 10 \\times 10 = 100\\text{ N}$.<br/>Độ lớn lực ma sát trượt: $F_{\\text{ms}} = \\mu \\cdot N = 0,25 \\times 100 = 25\\text{ N}$.",
        analysis: "Chọn D. Đáp án A ($2,5\\text{ N}$) là lỗi quên nhân gia tốc trọng trường $g = 10\\text{ m/s}^2$ (lấy $\\mu \\cdot m$ thay vì $\\mu \\cdot m \\cdot g$)."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một hòn bi nhỏ lăn không ma sát trên mặt bàn nằm ngang cao $h = 1,25\\text{ m}$ so với sàn nhà rồi rời khỏi mép bàn với vận tốc ban đầu $v_0 = 4\\text{ m/s}$ theo phương ngang. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Xét tính đúng/sai của các phát biểu sau:",
      statements: [
        {
          key: "a",
          text: "Theo phương nằm ngang, hòn bi chuyển động thẳng đều với vận tốc $4\\text{ m/s}$.",
          answer: true,
          explanation: "Đúng. Bỏ qua lực cản không khí, theo phương ngang $Ox$ không có lực tác dụng nên $v_x = v_0 = 4\\text{ m/s}$ không đổi."
        },
        {
          key: "b",
          text: "Thời gian từ lúc hòn bi rời mép bàn đến khi chạm sàn là $0,5\\text{ s}$.",
          answer: true,
          explanation: "Đúng. Thời gian rơi là $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 1,25}{10}} = \\sqrt{0,25} = 0,5\\text{ s}$."
        },
        {
          key: "c",
          text: "Vị trí hòn bi chạm sàn cách chân bàn theo phương ngang một khoảng $2,5\\text{ m}$.",
          answer: false,
          explanation: "Sai. Tầm bay xa là $L = v_0 \\cdot t = 4 \\times 0,5 = 2,0\\text{ m}$ (không phải $2,5\\text{ m}$)."
        },
        {
          key: "d",
          text: "Nếu giữ nguyên độ cao mặt bàn nhưng tăng vận tốc rời mép bàn lên thành $6\\text{ m/s}$ thì tầm xa của hòn bi tăng thêm $1\\text{ m}$.",
          answer: true,
          explanation: "Đúng. Độ cao $h$ không đổi nên thời gian rơi vẫn là $t = 0,5\\text{ s}$. Tầm xa mới $L' = 6 \\times 0,5 = 3,0\\text{ m}$, tăng thêm $\\Delta L = 3,0 - 2,0 = 1,0\\text{ m}$."
        }
      ],
      explanation: {
        summary: "Bài toán chuyển động ném ngang từ độ cao $h = 1,25\\text{ m}$ với $v_0 = 4\\text{ m/s}$, $g = 10\\text{ m/s}^2$.",
        steps: "a) Phương ngang $Ox$: chuyển động thẳng đều $v_x = v_0 = 4\\text{ m/s}$ (Đúng).<br/>b) Thời gian rơi: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 1,25}{10}} = 0,5\\text{ s}$ (Đúng).<br/>c) Tầm xa: $L = v_0 t = 4 \\times 0,5 = 2,0\\text{ m} \\ne 2,5\\text{ m}$ (Sai).<br/>d) Khi $v_0' = 6\\text{ m/s}$ và $h$ không đổi: $L' = v_0' t = 6 \\times 0,5 = 3,0\\text{ m} \\Rightarrow \\Delta L = 3,0 - 2,0 = 1,0\\text{ m}$ (Đúng).",
        analysis: "Kết quả: a) Đúng, b) Đúng, c) Sai, d) Đúng. Ghi nhớ: tầm xa $L = v_0\\sqrt{2h/g}$ tỉ lệ thuận với $v_0$ khi $h$ không đổi."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Đồ thị vận tốc – thời gian ($v - t$) của một ô tô khởi hành từ trạng thái nghỉ, tăng tốc đều rồi chạy đều trên đường thẳng được biểu diễn như hình vẽ. Xét tính đúng/sai của các phát biểu sau:",
      image: "assets/images/ly10-tsa/de1_tsa14.png",
      statements: [
        {
          key: "a",
          text: "Trong $10\\text{ s}$ đầu tiên, ô tô chuyển động thẳng nhanh dần đều.",
          answer: true,
          explanation: "Đúng. Từ $t = 0\\text{ s}$ đến $t = 10\\text{ s}$, đồ thị $v - t$ là đoạn thẳng đi lên từ $0$ đến $20\\text{ m/s}$, vận tốc tăng đều theo thời gian."
        },
        {
          key: "b",
          text: "Gia tốc của ô tô trong $10\\text{ s}$ đầu tiên có độ lớn bằng $2\\text{ m/s}^2$.",
          answer: true,
          explanation: "Đúng. Gia tốc trong $10\\text{ s}$ đầu là $a_1 = \\frac{\\Delta v}{\\Delta t} = \\frac{20 - 0}{10 - 0} = 2\\text{ m/s}^2$."
        },
        {
          key: "c",
          text: "Trong khoảng thời gian từ $t = 10\\text{ s}$ đến $t = 25\\text{ s}$, ô tô đứng yên.",
          answer: false,
          explanation: "Sai. Từ $t = 10\\text{ s}$ đến $t = 25\\text{ s}$, vận tốc không đổi bằng $20\\text{ m/s}$ nên ô tô chuyển động thẳng đều (đường nằm ngang trên đồ thị $v - t$ là chuyển động thẳng đều, không phải đứng yên)."
        },
        {
          key: "d",
          text: "Tổng quãng đường ô tô đi được trong $25\\text{ s}$ kể từ lúc khởi hành là $400\\text{ m}$.",
          answer: true,
          explanation: "Đúng. Quãng đường bằng diện tích hình thang dưới đồ thị $v - t$: $s = \\frac{1}{2} \\times 10 \\times 20 + 20 \\times (25 - 10) = 100 + 300 = 400\\text{ m}$."
        }
      ],
      explanation: {
        summary: "Phân tích đồ thị vận tốc – thời gian ($v - t$) gồm 2 giai đoạn: tăng tốc đều ($0 \\to 10\\text{ s}$) và chạy thẳng đều ($10 \\to 25\\text{ s}$).",
        steps: "a) Giai đoạn $0 \\to 10\\text{ s}$: $v$ tăng tuyến tính từ $0$ lên $20\\text{ m/s}$ nên là nhanh dần đều (Đúng).<br/>b) $a_1 = \\frac{20 - 0}{10 - 0} = 2\\text{ m/s}^2$ (Đúng).<br/>c) Giai đoạn $10 \\to 25\\text{ s}$: $v = 20\\text{ m/s} = \\text{const} \\Rightarrow$ chuyển động thẳng đều, không phải đứng yên (Sai).<br/>d) Quãng đường bằng diện tích hình thang: $s = \\frac{(15 + 25) \\times 20}{2} = 400\\text{ m}$ (Đúng).",
        analysis: "Kết quả: a) Đúng, b) Đúng, c) Sai, d) Đúng. Chú ý phân biệt rất rõ đồ thị $d - t$ (nằm ngang = đứng yên) với đồ thị $v - t$ (nằm ngang ở $v \\ne 0$ = chuyển động thẳng đều)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một đoàn tàu đang chạy với vận tốc $10\\text{ m/s}$ thì tăng tốc đều, sau $20\\text{ s}$ đạt vận tốc $22\\text{ m/s}$. Gia tốc của đoàn tàu là bao nhiêu $\\text{m/s}^2$?",
      answer: 0.6,
      displayAnswer: "0,6",
      tolerance: 0.02,
      unit: "$\\text{m/s}^2$",
      explanation: {
        summary: "Cho $v_0 = 10\\text{ m/s}$, $v = 22\\text{ m/s}$, $\\Delta t = 20\\text{ s}$. Tính gia tốc $a$.",
        steps: "Áp dụng công thức định nghĩa gia tốc trong chuyển động thẳng biến đổi đều:<br/>$a = \\frac{v - v_0}{\\Delta t} = \\frac{22 - 10}{20} = \\frac{12}{20} = 0,6\\text{ m/s}^2$.",
        analysis: "Đáp số: $0,6\\text{ m/s}^2$. Do tàu tăng tốc nên $a > 0$ (cùng dấu với vận tốc)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một xe đẩy siêu thị có khối lượng $15\\text{ kg}$ đang đứng yên thì chịu tác dụng của một hợp lực không đổi theo phương ngang. Sau $4\\text{ s}$, xe đạt vận tốc $2\\text{ m/s}$. Độ lớn của hợp lực tác dụng lên xe là bao nhiêu $\\text{N}$?",
      answer: 7.5,
      displayAnswer: "7,5",
      tolerance: 0.05,
      unit: "$\\text{N}$",
      explanation: {
        summary: "Kết hợp động học và Định luật II Newton: $m = 15\\text{ kg}$, $v_0 = 0$, $t = 4\\text{ s}$, $v = 2\\text{ m/s}$. Tìm hợp lực $F$.",
        steps: "Gia tốc của xe đẩy: $a = \\frac{v - v_0}{t} = \\frac{2 - 0}{4} = 0,5\\text{ m/s}^2$.<br/>Theo định luật II Newton: $F = m \\cdot a = 15 \\times 0,5 = 7,5\\text{ N}$.",
        analysis: "Đáp số: $7,5\\text{ N}$. Bài toán 2 bước cơ bản: tìm $a$ từ dữ kiện chuyển động rồi nhân $m$ để ra hợp lực $F$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một chiếc đèn trang trí có khối lượng $2,5\\text{ kg}$ được treo đứng yên vào trần nhà bằng một sợi dây mảnh, nhẹ, không dãn. Lấy $g = 9,8\\text{ m/s}^2$. Độ lớn lực căng của sợi dây treo đèn là bao nhiêu $\\text{N}$?",
      answer: 24.5,
      displayAnswer: "24,5",
      tolerance: 0.05,
      unit: "$\\text{N}$",
      explanation: {
        summary: "Vật khối lượng $m = 2,5\\text{ kg}$ treo đứng yên cân bằng trên một sợi dây thẳng đứng, lấy $g = 9,8\\text{ m/s}^2$.",
        steps: "Vì đèn đứng yên cân bằng nên lực căng dây $\\vec{T}$ cân bằng với trọng lực $\\vec{P}$:<br/>$T = P = m \\cdot g = 2,5 \\times 9,8 = 24,5\\text{ N}$.",
        analysis: "Đáp số: $24,5\\text{ N}$. Lưu ý đọc kỹ đề bài: câu này yêu cầu lấy $g = 9,8\\text{ m/s}^2$ (nếu quen tay lấy $g = 10$ sẽ ra sai là $25\\text{ N}$)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một kiện hàng khối lượng $20\\text{ kg}$ đặt trên sàn nằm ngang. Người ta kéo kiện hàng theo phương ngang bằng một lực có độ lớn $F = 70\\text{ N}$. Biết hệ số ma sát trượt giữa kiện hàng và sàn là $\\mu = 0,25$ và lấy $g = 10\\text{ m/s}^2$. Gia tốc của kiện hàng là bao nhiêu $\\text{m/s}^2$?",
      answer: 1,
      displayAnswer: "1",
      tolerance: 0.02,
      unit: "$\\text{m/s}^2$",
      explanation: {
        summary: "Kéo vật $m = 20\\text{ kg}$ trên sàn ngang có ma sát ($\\mu = 0,25$) bằng lực ngang $F = 70\\text{ N}$. Tìm gia tốc $a$.",
        steps: "Trên mặt sàn nằm ngang: $N = P = m \\cdot g = 20 \\times 10 = 200\\text{ N}$.<br/>Lực ma sát trượt: $F_{\\text{ms}} = \\mu \\cdot N = 0,25 \\times 200 = 50\\text{ N}$.<br/>Theo định luật II Newton theo phương ngang: $F - F_{\\text{ms}} = m \\cdot a \\Rightarrow a = \\frac{70 - 50}{20} = 1\\text{ m/s}^2$.",
        analysis: "Đáp số: $1\\text{ m/s}^2$. Nhớ trừ đi lực ma sát trượt $F_{\\text{ms}}$ trước khi chia cho khối lượng $m$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Bài 1 (Tự luận)",
      prompt: "Một vật nhỏ được thả rơi tự do không vận tốc ban đầu từ độ cao $h = 45\\text{ m}$ so với mặt đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$.<br/>a) Tính thời gian từ lúc thả đến khi vật chạm đất và vận tốc của vật ngay trước khi chạm đất.<br/>b) Tính quãng đường vật rơi được trong giây cuối cùng trước khi chạm đất.",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a1) Thời gian từ lúc thả đến khi vật chạm đất",
          answer: 3,
          displayAnswer: "3",
          tolerance: 0.05,
          unit: "$\\text{s}$",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-1-a2",
          label: "a2) Vận tốc của vật ngay trước khi chạm đất",
          answer: 30,
          displayAnswer: "30",
          tolerance: 0.2,
          unit: "$\\text{m/s}$",
          points: 0.5,
          isBonus: false
        },
        {
          id: "p4-1-b",
          label: "b) Quãng đường vật rơi được trong giây cuối cùng trước khi chạm đất",
          answer: 25,
          displayAnswer: "25",
          tolerance: 0.2,
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Rơi tự do không vận tốc đầu từ độ cao $h = 45\\text{ m}$, $g = 10\\text{ m/s}^2$.",
        steps: "a) Thời gian rơi: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 45}{10}} = \\sqrt{9} = 3\\text{ s}$.<br/>Vận tốc ngay trước khi chạm đất: $v = g \\cdot t = 10 \\times 3 = 30\\text{ m/s}$.<br/>b) Quãng đường vật rơi trong $2\\text{ s}$ đầu tiên: $h_2 = \\frac{1}{2}g t_2^2 = \\frac{1}{2} \\times 10 \\times 2^2 = 20\\text{ m}$.<br/>Quãng đường vật rơi trong giây cuối cùng (giây thứ $3$): $\\Delta h = h - h_2 = 45 - 20 = 25\\text{ m}$.",
        analysis: "Kết quả: $t = 3\\text{ s}$, $v = 30\\text{ m/s}$, $\\Delta h = 25\\text{ m}$. Bẫy phổ biến ở câu b là thay nhầm $t = 1\\text{ s}$ vào $\\frac{1}{2}gt^2$ (ra $5\\text{ m}$, đó là giây đầu tiên chứ không phải giây cuối cùng)."
      }
    },
    {
      id: "p4-2",
      label: "Bài 2 (Tự luận)",
      prompt: "Một khối gỗ có khối lượng $m = 2\\text{ kg}$ được thả trượt không vận tốc ban đầu từ đỉnh một mặt phẳng nghiêng dài $s = 4\\text{ m}$, nghiêng góc $\\alpha = 30^\\circ$ so với phương ngang (như hình vẽ). Biết hệ số ma sát trượt giữa khối gỗ và mặt phẳng nghiêng là $\\mu = 0,2$ và lấy $g = 10\\text{ m/s}^2$ (làm tròn kết quả đến hai chữ số thập phân).<br/>a) Tính độ lớn phản lực $N$ của mặt phẳng nghiêng và độ lớn lực ma sát trượt $F_{\\text{ms}}$ tác dụng lên khối gỗ.<br/>b) Tính gia tốc của khối gỗ khi trượt xuống dốc và vận tốc của khối gỗ khi đến chân mặt phẳng nghiêng.",
      image: "assets/images/ly10-tsa/de1_tsa20.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a1) Độ lớn phản lực $N$ của mặt phẳng nghiêng",
          answer: 17.32,
          displayAnswer: "17,32",
          tolerance: 0.08,
          unit: "$\\text{N}$",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-2-a2",
          label: "a2) Độ lớn lực ma sát trượt $F_{\\text{ms}}$",
          answer: 3.46,
          displayAnswer: "3,46",
          tolerance: 0.05,
          unit: "$\\text{N}$",
          points: 0.35,
          isBonus: false
        },
        {
          id: "p4-2-b1",
          label: "b1) Gia tốc $a$ của khối gỗ khi trượt xuống dốc",
          answer: 3.27,
          displayAnswer: "3,27",
          tolerance: 0.05,
          unit: "$\\text{m/s}^2$",
          points: 0.4,
          isBonus: false
        },
        {
          id: "p4-2-b2",
          label: "b2) Vận tốc $v$ của khối gỗ khi đến chân mặt phẳng nghiêng",
          answer: 5.11,
          displayAnswer: "5,11",
          tolerance: 0.08,
          unit: "$\\text{m/s}$",
          points: 0.4,
          isBonus: false
        }
      ],
      explanation: {
        summary: "Bài toán động lực học trên mặt phẳng nghiêng có ma sát: $m = 2\\text{ kg}$, $s = 4\\text{ m}$, $\\alpha = 30^\\circ$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$.",
        steps: "Chọn hệ trục $Oxy$ với $Ox$ dọc theo mặt phẳng nghiêng hướng xuống, $Oy$ vuông góc mặt phẳng nghiêng hướng lên. Các lực tác dụng gồm: $\\vec{P}$, $\\vec{N}$, $\\vec{F}_{\\text{ms}}$.<br/>a) Chiếu lên $Oy$ ($a_y = 0$): $N = P_y = mg\\cos\\alpha = 2 \\times 10 \\times \\cos 30^\\circ = 10\\sqrt{3} \\approx 17,32\\text{ N}$.<br/>Lực ma sát trượt: $F_{\\text{ms}} = \\mu N = 0,2 \\times 10\\sqrt{3} = 2\\sqrt{3} \\approx 3,46\\text{ N}$.<br/>b) Chiếu định luật II Newton lên $Ox$: $P_x - F_{\\text{ms}} = ma \\Rightarrow mg\\sin\\alpha - F_{\\text{ms}} = ma$.<br/>Suy ra $a = \\frac{2 \\times 10 \\times \\sin 30^\\circ - 2\\sqrt{3}}{2} = 5 - \\sqrt{3} \\approx 3,27\\text{ m/s}^2$.<br/>Vận tốc tại chân dốc ($v_0 = 0$, $s = 4\\text{ m}$): $v = \\sqrt{2as} = \\sqrt{2 \\times 3,27 \\times 4} \\approx 5,11\\text{ m/s}$.",
        analysis: "Kết quả: $N \\approx 17,32\\text{ N}$, $F_{\\text{ms}} \\approx 3,46\\text{ N}$, $a \\approx 3,27\\text{ m/s}^2$, $v \\approx 5,11\\text{ m/s}$. Sai lầm hay gặp nhất là dùng $N = mg$ (sai trên mặt nghiêng) hoặc đảo nhầm $\\sin\\alpha$ với $\\cos\\alpha$ khi phân tích trọng lực $\\vec{P}$."
      }
    }
  ]
};
