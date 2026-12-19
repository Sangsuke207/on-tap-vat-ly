window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-02"] = {
  id: "ly10-de-02",
  grade: 10,
  title: "Đề 02 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Dễ – Đề số 3",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$ (trừ khi câu hỏi nêu giá trị khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Nhận định nào sau đây đúng khi phân biệt quãng đường đi được $s$ và độ dịch chuyển $d$ của một vật chuyển động?",
      options: [
        { key: "A", text: "Cả quãng đường đi được và độ dịch chuyển đều có thể nhận giá trị âm." },
        { key: "B", text: "Quãng đường đi được là đại lượng vô hướng không âm, còn độ dịch chuyển là đại lượng vectơ." },
        { key: "C", text: "Độ lớn của độ dịch chuyển luôn lớn hơn quãng đường vật đi được." },
        { key: "D", text: "Khi vật quay về vị trí xuất phát thì cả quãng đường và độ dịch chuyển đều bằng không." }
      ],
      answer: "B",
      explanation: {
        summary: "Quãng đường đi được $s$ là đại lượng vô hướng không âm ($s \\ge 0$), còn độ dịch chuyển $\\vec{d}$ là đại lượng vectơ (có thể có giá trị đại số âm, dương hoặc bằng 0 trên một trục toạ độ).",
        steps: [
          "So sánh hai đại lượng: $s$ là độ dài quỹ đạo thực tế nên luôn $s \\ge 0$.",
          "$\\vec{d}$ nối từ vị trí đầu đến vị trí cuối, nên luôn có $|\\vec{d}| \\le s$ (dấu bằng xảy ra khi vật đi thẳng không đổi chiều)."
        ],
        analysis: "A sai vì quãng đường không thể âm. C sai vì $|\\vec{d}| \\le s$. D sai vì khi quay về vị trí xuất phát thì $d = 0$ nhưng quãng đường $s > 0$."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Trên trục toạ độ thẳng $Ox$ (đơn vị mét) gắn dọc một con phố như hình vẽ, nhà bạn An ở gốc $O$ ($x = 0$). Buổi sáng, An đi bộ từ nhà đến Bưu điện ($x = -200\\text{ m}$) gửi thư rồi đi thẳng một mạch từ Bưu điện tới Trường học ($x = 800\\text{ m}$). Tổng thời gian cả chuyến đi là $10\\text{ phút}$. Độ lớn vận tốc trung bình của An trong cả chuyến đi là",
      image: "assets/images/ly10-de/image5.png",
      options: [
        { key: "A", text: "$2,00\\text{ m/s}$." },
        { key: "B", text: "$1,67\\text{ m/s}$." },
        { key: "C", text: "$1,33\\text{ m/s}$." },
        { key: "D", text: "$1,00\\text{ m/s}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Vận tốc trung bình được tính theo độ dịch chuyển $v_{\\text{tb}} = \\frac{d}{t}$, chỉ phụ thuộc vị trí đầu (Nhà) và vị trí cuối (Trường học).",
        steps: [
          "Độ dịch chuyển của An từ Nhà ($x_1 = 0$) đến Trường học ($x_2 = 800\\text{ m}$): $d = x_2 - x_1 = 800 - 0 = 800\\text{ m}$.",
          "Đổi thời gian: $t = 10\\text{ phút} = 600\\text{ s}$.",
          "Độ lớn vận tốc trung bình: $|v_{\\text{tb}}| = \\frac{|d|}{t} = \\frac{800}{600} = \\frac{4}{3} \\approx 1,33\\text{ m/s}$."
        ],
        analysis: "Bẫy kinh điển: Nếu tính theo tổng quãng đường $s = 200 + 1000 = 1200\\text{ m}$ rồi chia $600\\text{ s}$ sẽ ra $2,00\\text{ m/s}$ (đáp án A) — đó là TỐC ĐỘ trung bình, không phải VẬN TỐC trung bình."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một robot giao hàng chuyển động thẳng dọc hành lang được cho như hình vẽ. Phát biểu nào sau đây sai?",
      image: "assets/images/ly10-de/image6.png",
      options: [
        { key: "A", text: "Trong $2\\text{ s}$ đầu, robot chuyển động thẳng đều theo chiều dương với vận tốc $4\\text{ m/s}$." },
        { key: "B", text: "Từ $t = 2\\text{ s}$ đến $t = 5\\text{ s}$, robot dừng lại ở vị trí cách vị trí xuất phát $8\\text{ m}$." },
        { key: "C", text: "Từ $t = 5\\text{ s}$ đến $t = 9\\text{ s}$, robot chuyển động ngược chiều dương với tốc độ $2\\text{ m/s}$." },
        { key: "D", text: "Độ dịch chuyển của robot sau $9\\text{ s}$ chuyển động bằng $16\\text{ m}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Tại $t = 9\\text{ s}$, đồ thị quay về điểm $d = 0$, nghĩa là robot trở về đúng vị trí xuất phát nên độ dịch chuyển bằng $0\\text{ m}$ (còn $16\\text{ m}$ là tổng quãng đường đi được).",
        steps: [
          "Từ $t = 0$ đến $t = 2\\text{ s}$: $v_1 = \\frac{8 - 0}{2 - 0} = 4\\text{ m/s}$ (A đúng).",
          "Từ $t = 2\\text{ s}$ đến $t = 5\\text{ s}$: đồ thị nằm ngang tại $d = 8\\text{ m}$, robot đứng yên (B đúng).",
          "Từ $t = 5\\text{ s}$ đến $t = 9\\text{ s}$: $v_3 = \\frac{0 - 8}{9 - 5} = -2\\text{ m/s}$, tức đi ngược chiều dương với tốc độ $2\\text{ m/s}$ (C đúng).",
          "Tại $t = 9\\text{ s}$: $d = 0\\text{ m}$, còn tổng quãng đường $s = 8 + 0 + 8 = 16\\text{ m} \\Rightarrow$ phát biểu D sai."
        ],
        analysis: "Chú ý từ khoá \"sai\" trong câu hỏi và phân biệt rạch ròi giữa độ dịch chuyển ($0\\text{ m}$) với quãng đường đi được ($16\\text{ m}$)."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Vectơ gia tốc trong chuyển động thẳng biến đổi đều là đại lượng đặc trưng cho",
      options: [
        { key: "A", text: "mức độ nhanh hay chậm của chuyển động tại một thời điểm." },
        { key: "B", text: "sự biến thiên nhanh hay chậm của vận tốc theo thời gian." },
        { key: "C", text: "độ dài quãng đường vật đi được trong một đơn vị thời gian." },
        { key: "D", text: "mức quán tính lớn hay nhỏ của vật chuyển động." }
      ],
      answer: "B",
      explanation: {
        summary: "Gia tốc $\\vec{a} = \\frac{\\Delta \\vec{v}}{\\Delta t}$ đặc trưng cho sự thay đổi nhanh hay chậm của vận tốc theo thời gian.",
        steps: [
          "Định nghĩa gia tốc: $\\vec{a} = \\frac{\\vec{v} - \\vec{v}_0}{\\Delta t}$.",
          "Gia tốc cho biết trong mỗi đơn vị thời gian, vận tốc của vật biến thiên một lượng bằng bao nhiêu."
        ],
        analysis: "Phương án A và C mô tả tốc độ/vận tốc; phương án D mô tả khối lượng."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một vật rơi tự do không vận tốc đầu tại nơi có gia tốc trọng trường $g$. Vận tốc $v$ của vật ở thời điểm $t$ kể từ lúc bắt đầu rơi được tính bằng công thức",
      options: [
        { key: "A", text: "$v = \\frac{1}{2}gt^2$." },
        { key: "B", text: "$v = \\sqrt{2gt}$." },
        { key: "C", text: "$v = gt$." },
        { key: "D", text: "$v = 2gt$." }
      ],
      answer: "C",
      explanation: {
        summary: "Rơi tự do là chuyển động thẳng nhanh dần đều với $v_0 = 0$ và $a = g$, do đó $v = gt$.",
        steps: [
          "Từ công thức vận tốc chuyển động thẳng biến đổi đều $v = v_0 + at$.",
          "Thay $v_0 = 0$ và $a = g$, ta thu được $v = gt$."
        ],
        analysis: "Đừng nhầm với công thức quãng đường rơi $s = \\frac{1}{2}gt^2$ (phương án A) hay công thức độc lập thời gian $v = \\sqrt{2gh}$."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Một viên bi được ném ngang từ độ cao $h$ với tốc độ ban đầu $v_0$ (bỏ qua sức cản không khí). Vectơ vận tốc tức thời của viên bi ngay trước khi chạm đất có hướng",
      options: [
        { key: "A", text: "thẳng đứng từ trên xuống dưới." },
        { key: "B", text: "nằm ngang cùng chiều với $\\vec{v}_0$." },
        { key: "C", text: "xiên xuống dưới, hợp với phương ngang một góc nhọn." },
        { key: "D", text: "hợp với phương ngang một góc vuông." }
      ],
      answer: "C",
      explanation: {
        summary: "Vận tốc chạm đất là tổng hợp của hai thành phần vuông góc khác không ($v_x = v_0 > 0$ và $v_y = gt > 0$) nên luôn hướng xiên xuống dưới, tạo với phương ngang một góc nhọn.",
        steps: [
          "Tại thời điểm chạm đất: $\\vec{v} = \\vec{v}_x + \\vec{v}_y$.",
          "Vì $v_x = v_0 > 0$ (nằm ngang) và $v_y = gt > 0$ (thẳng đứng xuống dưới), góc $\\alpha$ hợp với phương ngang thoả mãn $\\tan\\alpha = \\frac{v_y}{v_x} > 0 \\Rightarrow 0^\\circ < \\alpha < 90^\\circ$."
        ],
        analysis: "Vì thành phần vận tốc ngang $v_0$ không bao giờ bị triệt tiêu trong chân không, vật ném ngang không thể chạm đất theo phương thẳng đứng (góc $90^\\circ$)."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có cùng độ lớn bằng $50\\text{ N}$. Để hợp lực của hai lực này cũng có độ lớn bằng $50\\text{ N}$ thì góc hợp bởi hai vectơ $\\vec{F}_1$ và $\\vec{F}_2$ phải bằng",
      options: [
        { key: "A", text: "$60^\\circ$." },
        { key: "B", text: "$90^\\circ$." },
        { key: "C", text: "$120^\\circ$." },
        { key: "D", text: "$0^\\circ$." }
      ],
      answer: "C",
      explanation: {
        summary: "Khi hai lực có cùng độ lớn $F_1 = F_2$ hợp nhau góc $120^\\circ$, hình bình hành tạo bởi hai vectơ gồm hai tam giác đều ghép lại nên đường chéo hợp lực có độ lớn đúng bằng cạnh $F = F_1 = F_2$.",
        steps: [
          "Áp dụng công thức: $F^2 = F_1^2 + F_2^2 + 2F_1 F_2 \\cos\\alpha$.",
          "Thay $F = F_1 = F_2 = 50\\text{ N}$: $50^2 = 50^2 + 50^2 + 2 \\cdot 50^2 \\cos\\alpha \\Rightarrow 2\\cos\\alpha = -1 \\Rightarrow \\cos\\alpha = -\\frac{1}{2}$.",
          "Suy ra $\\alpha = 120^\\circ$."
        ],
        analysis: "Ghi nhớ nhanh trường hợp đặc biệt cực hay ra thi: $F_1 = F_2$ và $\\alpha = 120^\\circ \\Leftrightarrow F = F_1 = F_2$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Trong các vật dưới đây, vật nào có mức quán tính lớn nhất?",
      options: [
        { key: "A", text: "Một quả bóng bàn nặng $2,7\\text{ g}$ đang bay với tốc độ $20\\text{ m/s}$." },
        { key: "B", text: "Một xe máy nặng $110\\text{ kg}$ đang chạy với tốc độ $50\\text{ km/h}$." },
        { key: "C", text: "Một đầu máy xe lửa nặng $80\\text{ tấn}$ đang đỗ yên trong sân ga." },
        { key: "D", text: "Một viên đạn nặng $10\\text{ g}$ đang bay với tốc độ $400\\text{ m/s}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật; vật có khối lượng càng lớn thì mức quán tính càng lớn, không phụ thuộc vào việc vật đang đứng yên hay chuyển động nhanh.",
        steps: [
          "So sánh khối lượng các vật: $2,7\\text{ g} < 10\\text{ g} < 110\\text{ kg} < 80\\text{ tấn} = 80000\\text{ kg}$.",
          "Đầu máy xe lửa có khối lượng lớn nhất nên có mức quán tính lớn nhất."
        ],
        analysis: "Bẫy: Nhiều học sinh thấy đầu máy \"đang đỗ yên\" và viên đạn \"bay $400\\text{ m/s}$\" nên chọn nhầm viên đạn. Quán tính chỉ phụ thuộc khối lượng, không phụ thuộc vận tốc."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Từ biểu thức định luật II Newton $\\vec{a} = \\frac{\\vec{F}}{m}$, phát biểu nào sau đây sai về bản chất vật lí?",
      options: [
        { key: "A", text: "Vectơ gia tốc của vật luôn cùng hướng với vectơ hợp lực tác dụng lên vật." },
        { key: "B", text: "Với cùng một vật, độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực tác dụng." },
        { key: "C", text: "Với cùng độ lớn hợp lực, vật có khối lượng càng lớn thì gia tốc càng nhỏ." },
        { key: "D", text: "Khối lượng của vật tỉ lệ thuận với độ lớn hợp lực tác dụng và tỉ lệ nghịch với gia tốc." }
      ],
      answer: "D",
      explanation: {
        summary: "Khối lượng $m$ là thuộc tính riêng cố định của bản thân vật, hoàn toàn không phụ thuộc vào hợp lực tác dụng hay gia tốc thu được.",
        steps: [
          "Biểu thức $\\vec{a} = \\frac{\\vec{F}}{m}$ diễn tả nguyên nhân (hợp lực $\\vec{F}$) gây ra kết quả (gia tốc $\\vec{a}$) phụ thuộc vào quán tính $m$.",
          "Ta có thể rút $m = \\frac{F}{a}$ về mặt toán học để tính $m$, nhưng về bản chất vật lí khi tăng $F$ thì $a$ tăng tương ứng sao cho tỉ số $\\frac{F}{a} = m$ không đổi."
        ],
        analysis: "Đây là câu hỏi kinh điển kiểm tra hiểu bản chất vật lí: đừng suy diễn quan hệ nhân quả máy móc từ phép biến đổi đại số $m = F/a$."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Theo định luật III Newton, cặp lực và phản lực không có đặc điểm nào sau đây?",
      options: [
        { key: "A", text: "Cùng phương, ngược chiều." },
        { key: "B", text: "Cùng độ lớn." },
        { key: "C", text: "Xuất hiện và mất đi đồng thời." },
        { key: "D", text: "Cân bằng nhau vì đặt lên cùng một vật." }
      ],
      answer: "D",
      explanation: {
        summary: "Cặp lực và phản lực luôn đặt lên HAI VẬT KHÁC NHAU nên không bao giờ là cặp lực cân bằng.",
        steps: [
          "Các đặc điểm đúng của lực – phản lực: cùng giá (cùng phương), ngược chiều, cùng độ lớn, cùng bản chất, xuất hiện và mất đi đồng thời, điểm đặt trên hai vật tương tác khác nhau.",
          "Do đó nhận định D sai."
        ],
        analysis: "Phân biệt rõ: Hai lực cân bằng đặt vào CÙNG một vật; cặp lực – phản lực đặt vào HAI vật khác nhau."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khi một người bước đi đều về phía trước trên mặt đường nằm ngang không trơn trượt, bàn chân người đạp vào mặt đường hướng về phía sau. Lực trực tiếp giúp người tiến về phía trước là",
      options: [
        { key: "A", text: "lực của chân người đạp vào mặt đường hướng về phía sau." },
        { key: "B", text: "lực ma sát nghỉ do mặt đường tác dụng vào bàn chân hướng về phía trước." },
        { key: "C", text: "trọng lực của Trái Đất tác dụng lên người hướng thẳng đứng xuống." },
        { key: "D", text: "phản lực vuông góc của mặt đường tác dụng lên bàn chân hướng lên trên." }
      ],
      answer: "B",
      explanation: {
        summary: "Bàn chân đạp mặt đường về phía sau (không trượt), nên mặt đường tác dụng lại bàn chân lực ma sát nghỉ hướng về phía trước giúp người bước đi.",
        steps: [
          "Khi bước đi bình thường, đế giày không trượt trên mặt đường mà chỉ có xu hướng trượt về phía sau.",
          "Lực ma sát nghỉ do mặt đường tác dụng vào bàn chân chống lại xu hướng trượt này nên hướng về phía trước, đóng vai trò lực phát động."
        ],
        analysis: "Đây là minh hoạ rõ nhất cho việc lực ma sát nghỉ có ích và có thể đóng vai trò là lực đẩy giúp vật chuyển động."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một chiếc tủ gỗ có trọng lượng $400\\text{ N}$ đặt trên sàn nhà nằm ngang, hệ số ma sát nghỉ cực đại giữa chân tủ và sàn là $\\mu_n = 0,40$. Một học sinh đẩy tủ theo phương ngang với lực có độ lớn $110\\text{ N}$ nhưng tủ vẫn đứng yên. Độ lớn lực ma sát nghỉ của sàn tác dụng lên tủ lúc này bằng",
      options: [
        { key: "A", text: "$160\\text{ N}$." },
        { key: "B", text: "$110\\text{ N}$." },
        { key: "C", text: "$50\\text{ N}$." },
        { key: "D", text: "$0\\text{ N}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Vì tủ vẫn đứng yên nên lực ma sát nghỉ cân bằng đúng với lực đẩy ngang ($F_{\\text{msn}} = F_{\\text{đẩy}} = 110\\text{ N}$), không dùng giá trị cực đại $160\\text{ N}$.",
        steps: [
          "Tính lực ma sát nghỉ cực đại: $F_{\\text{msn,max}} = \\mu_n N = \\mu_n P = 0,40 \\times 400 = 160\\text{ N}$.",
          "Vì lực đẩy $F = 110\\text{ N} < 160\\text{ N}$ nên tủ đứng yên cân bằng.",
          "Theo điều kiện cân bằng theo phương ngang: $F_{\\text{msn}} = F = 110\\text{ N}$."
        ],
        analysis: "Bẫy kinh điển: Học sinh hay bấm ngay $\\mu_n N = 160\\text{ N}$ (đáp án A). Hãy nhớ $F_{\\text{msn}} \\le \\mu_n N$; khi vật đứng yên thì $F_{\\text{msn}}$ luôn bằng đúng ngoại lực kéo/đẩy song song mặt tiếp xúc."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Trong một buổi diễn tập bắn bia, một xạ thủ đặt súng nằm ngang ở độ cao $h = 1,25\\text{ m}$ so với mặt đất phẳng ngang. Viên đạn rời nòng súng theo phương ngang với tốc độ $v_0 = 240\\text{ m/s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        {
          key: "a",
          text: "Quỹ đạo bay của viên đạn từ lúc rời nòng súng đến khi chạm đất là một đường thẳng nằm ngang.",
          answer: false,
          explanation: "Ngay khi rời nòng súng, viên đạn chịu tác dụng của trọng lực hướng thẳng đứng xuống dưới nên chuyển động theo quỹ đạo là một nhánh parabol, không thể bay thẳng ngang."
        },
        {
          key: "b",
          text: "Muốn tăng tầm bay xa của viên đạn, có thể tăng độ cao đặt súng hoặc tăng tốc độ đầu nòng $v_0$.",
          answer: true,
          explanation: "Từ công thức tầm bay xa $L = v_0 \\sqrt{\\frac{2h}{g}}$, tăng $h$ hoặc tăng $v_0$ đều làm $L$ tăng."
        },
        {
          key: "c",
          text: "Thời gian bay của viên đạn trong không khí là $0,5\\text{ s}$ và tầm bay xa trên mặt đất là $120\\text{ m}$.",
          answer: true,
          explanation: "Ta có $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 1,25}{10}} = \\sqrt{0,25} = 0,5\\text{ s}$ và $L = v_0 t = 240 \\cdot 0,5 = 120\\text{ m}$."
        },
        {
          key: "d",
          text: "Ngay trước khi chạm đất, thành phần vận tốc theo phương thẳng đứng của viên đạn có độ lớn $10\\text{ m/s}$.",
          answer: false,
          explanation: "Thành phần vận tốc thẳng đứng khi chạm đất là $v_y = gt = 10 \\cdot 0,5 = 5\\text{ m/s}$, không phải $10\\text{ m/s}$."
        }
      ],
      explanation: {
        summary: "Viên đạn bắn ngang chuyển động như một vật ném ngang với $h = 1,25\\text{ m}$ và $v_0 = 240\\text{ m/s}$.",
        steps: [
          "Ý a sai: quỹ đạo vật ném ngang luôn là nhánh parabol.",
          "Ý b đúng: $L = v_0 \\sqrt{2h/g}$ đồng biến theo cả $v_0$ và $h$.",
          "Ý c đúng: $t = \\sqrt{2,5/10} = 0,5\\text{ s}$; $L = 240 \\times 0,5 = 120\\text{ m}$.",
          "Ý d sai: $v_y = gt = 10 \\times 0,5 = 5\\text{ m/s}$."
        ],
        analysis: "Ở ý d, học sinh dễ tính nhầm $v_y = \\sqrt{2gh} = \\sqrt{25} = 5\\text{ m/s}$ thành $10\\text{ m/s}$ nếu quên lấy căn hoặc nhân sai."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một vận động viên nhảy dù có tổng trọng lượng (gồm người và thiết bị) là $P = 750\\text{ N}$ đang rơi thẳng đứng xuống dưới. Ở giai đoạn vừa bung dù hoàn toàn như hình vẽ, lực cản không khí của vòm dù tác dụng lên hệ hướng thẳng đứng lên trên và có độ lớn $F_c = 1800\\text{ N}$.",
      image: "assets/images/ly10-de/image7.png",
      statements: [
        {
          key: "a",
          text: "Hai lực $\\vec{P}$ và $\\vec{F}_c$ tác dụng lên hệ người – dù là hai lực cùng phương, ngược chiều.",
          answer: true,
          explanation: "Trọng lực $\\vec{P}$ hướng thẳng đứng xuống dưới còn lực cản $\\vec{F}_c$ hướng thẳng đứng lên trên, nên chúng cùng phương thẳng đứng và ngược chiều."
        },
        {
          key: "b",
          text: "Độ lớn hợp lực tác dụng lên hệ lúc này được tính bằng biểu thức $F = F_c + P = 2550\\text{ N}$.",
          answer: false,
          explanation: "Vì hai lực ngược chiều nên độ lớn hợp lực phải là hiệu độ lớn: $F = |F_c - P| = 1800 - 750 = 1050\\text{ N}$."
        },
        {
          key: "c",
          text: "Hợp lực tác dụng lên hệ có phương thẳng đứng, chiều hướng lên trên và độ lớn $1050\\text{ N}$.",
          answer: true,
          explanation: "Do $F_c = 1800\\text{ N} > P = 750\\text{ N}$ nên hợp lực hướng theo lực lớn hơn (hướng lên trên) và có độ lớn $1800 - 750 = 1050\\text{ N}$."
        },
        {
          key: "d",
          text: "Ngay sau khi bung dù, vì hợp lực hướng thẳng đứng lên trên nên vận động viên lập tức bay ngược lên cao.",
          answer: false,
          explanation: "Hợp lực hướng lên gây ra gia tốc $\\vec{a}$ hướng lên (ngược chiều vận tốc rơi $\\vec{v}$ đang hướng xuống), làm vận động viên rơi chậm dần chứ không lập tức bay ngược lên cao."
        }
      ],
      explanation: {
        summary: "Tổng hợp hai lực cùng phương ngược chiều và liên hệ hướng của hợp lực (gia tốc) với hướng của vận tốc.",
        steps: [
          "Ý a đúng: $\\vec{P}$ thẳng đứng xuống, $\\vec{F}_c$ thẳng đứng lên.",
          "Ý b sai, ý c đúng: $F = F_c - P = 1800 - 750 = 1050\\text{ N}$, hướng thẳng đứng lên trên.",
          "Ý d sai: vận tốc đang hướng xuống, gia tốc hướng lên $\\Rightarrow$ chuyển động rơi chậm dần xuống dưới."
        ],
        analysis: "Ý d là bẫy tư duy rất hay: hướng của hợp lực quyết định hướng của GIA TỐC, không phải hướng của VẬN TỐC tức thời."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Đồ thị vận tốc – thời gian ($v - t$) của một ô tô đang hãm phanh chuyển động thẳng dọc theo chiều dương trục $Ox$ được cho như hình bên. Gia tốc của ô tô trong $6\\text{ s}$ đó bằng bao nhiêu $\\text{m/s}^2$?",
      image: "assets/images/ly10-de/image8.png",
      unit: "m/s²",
      answer: -2.5,
      tolerance: 0.05,
      displayAnswer: "-2,5",
      explanation: {
        summary: "Gia tốc trong chuyển động thẳng biến đổi đều bằng độ dốc của đồ thị $v - t$: $a = \\frac{v - v_0}{t - t_0}$.",
        steps: [
          "Đọc hai điểm trên đồ thị $v - t$: tại $t_0 = 0$ thì $v_0 = 18\\text{ m/s}$; tại $t = 6\\text{ s}$ thì $v = 3\\text{ m/s}$.",
          "Tính gia tốc: $a = \\frac{v - v_0}{t - t_0} = \\frac{3 - 18}{6 - 0} = \\frac{-15}{6} = -2,5\\text{ m/s}^2$."
        ],
        analysis: "Chú ý quan sát kĩ điểm cuối trên đồ thị: tại $t = 6\\text{ s}$, vận tốc là $3\\text{ m/s}$ (không phải $0\\text{ m/s}$), và đồ thị dốc xuống nên gia tốc mang dấu âm ($-2,5\\text{ m/s}^2$)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Theo định luật II Newton, nếu giữ nguyên độ lớn hợp lực tác dụng vào vật nhưng giảm khối lượng của vật đi $2,5$ lần thì độ lớn gia tốc của vật tăng lên bao nhiêu lần?",
      unit: "lần",
      answer: 2.5,
      tolerance: 0.05,
      displayAnswer: "2,5",
      explanation: {
        summary: "Với hợp lực $F$ không đổi, độ lớn gia tốc $a = \\frac{F}{m}$ tỉ lệ nghịch với khối lượng $m$.",
        steps: [
          "Ta có $a_1 = \\frac{F}{m_1}$ và $a_2 = \\frac{F}{m_2}$ với $m_2 = \\frac{m_1}{2,5}$.",
          "Lập tỉ số: $\\frac{a_2}{a_1} = \\frac{m_1}{m_2} = 2,5$ lần."
        ],
        analysis: "Giảm khối lượng bao nhiêu lần (giữ nguyên lực) thì gia tốc tăng đúng bấy nhiêu lần."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Tại cùng một vị trí trên mặt đất, hai vật có khối lượng $m_1 = 3\\text{ kg}$ và $m_2 = 4m_1 + 2\\text{ (kg)}$. Biết trọng lượng của vật $m_1$ đo được là $P_1 = 29,4\\text{ N}$. Trọng lượng $P_2$ của vật $m_2$ tại vị trí đó bằng bao nhiêu $\\text{N}$?",
      unit: "N",
      answer: 137.2,
      tolerance: 0.1,
      displayAnswer: "137,2",
      explanation: {
        summary: "Tìm gia tốc rơi tự do $g$ tại vị trí đó từ $P_1$ và $m_1$, sau đó tính $m_2$ và $P_2 = m_2 g$.",
        steps: [
          "Gia tốc rơi tự do tại vị trí đó: $g = \\frac{P_1}{m_1} = \\frac{29,4}{3} = 9,8\\text{ m/s}^2$.",
          "Khối lượng vật thứ hai: $m_2 = 4m_1 + 2 = 4 \\times 3 + 2 = 14\\text{ kg}$.",
          "Trọng lượng vật thứ hai: $P_2 = m_2 g = 14 \\times 9,8 = 137,2\\text{ N}$."
        ],
        analysis: "Bẫy: Đừng lấy $g = 10\\text{ m/s}^2$ theo thói quen vì đề cho rõ $P_1 = 29,4\\text{ N}$ ứng với $g = 9,8\\text{ m/s}^2$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một xe tải nhỏ có khối lượng $2\\text{ tấn}$ chạy trên mặt đường thẳng nằm ngang với hệ số ma sát lăn quy đổi là $\\mu = 0,02$. Lực phát động của động cơ song song với mặt đường. Lấy $g = 10\\text{ m/s}^2$. Để xe tăng tốc nhanh dần đều với gia tốc $0,35\\text{ m/s}^2$ thì lực phát động của động cơ phải có độ lớn bằng bao nhiêu $\\text{N}$?",
      unit: "N",
      answer: 1100,
      tolerance: 1,
      displayAnswer: "1100",
      explanation: {
        summary: "Áp dụng định luật II Newton theo phương ngang: $F_k - F_{\\text{ms}} = ma \\Rightarrow F_k = ma + \\mu mg$.",
        steps: [
          "Đổi khối lượng: $m = 2\\text{ tấn} = 2000\\text{ kg}$.",
          "Độ lớn lực ma sát: $F_{\\text{ms}} = \\mu N = \\mu mg = 0,02 \\times 2000 \\times 10 = 400\\text{ N}$.",
          "Độ lớn lực phát động cần thiết: $F_k = ma + F_{\\text{ms}} = 2000 \\times 0,35 + 400 = 700 + 400 = 1100\\text{ N}$."
        ],
        analysis: "Bẫy: Quên đổi đơn vị tấn sang kg hoặc quên cộng lực ma sát $400\\text{ N}$ (chỉ lấy $ma = 700\\text{ N}$)."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một quả dừa khô rụng và rơi tự do từ ngọn cây xuống mặt đất mất thời gian $1,6\\text{ s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.\na) Tính độ cao của quả dừa lúc bắt đầu rụng so với mặt đất. (0,5 điểm)\nb) Ở thời điểm $1,0\\text{ s}$ kể từ lúc bắt đầu rơi, quả dừa đang cách mặt đất bao nhiêu mét và có tốc độ bao nhiêu? (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Độ cao của quả dừa lúc bắt đầu rụng ($h$)",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 12.8,
          tolerance: 0.1,
          displayAnswer: "12,8"
        },
        {
          id: "p4-1-b1",
          label: "b) Độ cao của quả dừa so với mặt đất tại $t_1 = 1,0\\text{ s}$ ($h_1$)",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 7.8,
          tolerance: 0.1,
          displayAnswer: "7,8"
        },
        {
          id: "p4-1-b2",
          label: "b) Tốc độ của quả dừa tại $t_1 = 1,0\\text{ s}$ ($v_1$)",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 10,
          tolerance: 0.1,
          displayAnswer: "10"
        }
      ],
      explanation: {
        summary: "Dùng công thức rơi tự do $h = \\frac{1}{2}gt^2$ và $v = gt$. Lưu ý độ cao so với mặt đất bằng độ cao ban đầu trừ đi quãng đường đã rơi.",
        steps: [
          "a) Độ cao của quả dừa lúc bắt đầu rụng: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot (1,6)^2 = 5 \\cdot 2,56 = 12,8\\text{ m}$.",
          "b) Quãng đường quả dừa rơi được sau $t_1 = 1,0\\text{ s}$: $s_1 = \\frac{1}{2}gt_1^2 = \\frac{1}{2} \\cdot 10 \\cdot (1,0)^2 = 5,0\\text{ m}$.",
          "b) Độ cao của quả dừa cách mặt đất lúc này: $h_1 = h - s_1 = 12,8 - 5,0 = 7,8\\text{ m}$.",
          "b) Tốc độ của quả dừa sau $1,0\\text{ s}$: $v_1 = gt_1 = 10 \\cdot 1,0 = 10\\text{ m/s}$."
        ],
        analysis: "Bẫy câu b: Rất nhiều bạn tính ra $s_1 = 5\\text{ m}$ rồi dừng luôn mà quên lấy $h - s_1$ để ra khoảng cách tới mặt đất ($7,8\\text{ m}$)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một kiện hàng khối lượng $m = 16\\text{ kg}$ đang đứng yên trên sàn kho nằm ngang thì chịu tác dụng của lực kéo $\\vec{F}_k$ không đổi nằm ngang. Sau khi trượt thẳng nhanh dần đều được quãng đường $50\\text{ m}$ thì kiện hàng đạt tốc độ $10\\text{ m/s}$. Biết hệ số ma sát trượt giữa kiện hàng và mặt sàn là $\\mu_t = 0,08$; lấy $g = 10\\text{ m/s}^2$.\na) Vẽ hình biểu diễn các lực tác dụng lên kiện hàng và tính độ lớn lực kéo $F_k$. (1,0 điểm)\nb) Tính quãng đường kiện hàng trượt được trong giây thứ $3$ kể từ lúc bắt đầu chuyển động. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Độ lớn lực kéo ($F_k$)",
          unit: "N",
          points: 1.0,
          isBonus: false,
          answer: 28.8,
          tolerance: 0.1,
          displayAnswer: "28,8"
        },
        {
          id: "p4-2-b1",
          label: "b) Quãng đường kiện hàng trượt được trong giây thứ $3$ ($\\Delta s_3$)",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 2.5,
          tolerance: 0.05,
          displayAnswer: "2,5"
        }
      ],
      explanation: {
        summary: "Tìm gia tốc $a$ bằng công thức độc lập thời gian $v^2 - v_0^2 = 2as$, áp dụng định luật II Newton tính $F_k$, rồi lấy $s_3 - s_2$ để tìm quãng đường trong giây thứ 3.",
        steps: [
          "a) Sơ đồ lực gồm 4 lực: trọng lực $\\vec{P}$ hướng xuống ($160\\text{ N}$), phản lực $\\vec{N}$ hướng lên ($160\\text{ N}$), lực kéo $\\vec{F}_k$ hướng ngang theo chiều chuyển động và lực ma sát trượt $\\vec{F}_{\\text{mst}}$ ngược chiều chuyển động.",
          "a) Gia tốc của kiện hàng ($v_0 = 0$): $v^2 - v_0^2 = 2as \\Rightarrow a = \\frac{10^2 - 0}{2 \\cdot 50} = 1\\text{ m/s}^2$.",
          "a) Lực ma sát trượt: $F_{\\text{mst}} = \\mu_t N = \\mu_t mg = 0,08 \\cdot 16 \\cdot 10 = 12,8\\text{ N}$.",
          "a) Chiếu định luật II Newton lên chiều chuyển động: $F_k - F_{\\text{mst}} = ma \\Rightarrow F_k = ma + F_{\\text{mst}} = 16 \\cdot 1 + 12,8 = 28,8\\text{ N}$.",
          "b) Quãng đường đi được trong $3\\text{ s}$ đầu: $s_3 = \\frac{1}{2}a(3)^2 = 4,5\\text{ m}$. Quãng đường trong $2\\text{ s}$ đầu: $s_2 = \\frac{1}{2}a(2)^2 = 2,0\\text{ m}$.",
          "b) Quãng đường trượt trong giây thứ $3$: $\\Delta s_3 = s_3 - s_2 = 4,5 - 2,0 = 2,5\\text{ m}$."
        ],
        analysis: "Phân biệt rõ: \"trong $3\\text{ s}$\" là $s_3 = 4,5\\text{ m}$, còn \"trong giây thứ $3$\" là khoảng thời gian từ $t = 2\\text{ s}$ đến $t = 3\\text{ s}$, có độ dài $\\Delta s_3 = 2,5\\text{ m}$."
      }
    }
  ]
};
