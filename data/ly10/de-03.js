window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-03"] = {
  id: "ly10-de-03",
  grade: 10,
  title: "Đề 03 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Dễ – Đề số 2",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$ (trừ khi câu hỏi nêu giá trị khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Độ lớn của độ dịch chuyển và quãng đường đi được của một chất điểm bằng nhau khi chất điểm",
      options: [
        { key: "A", text: "chuyển động thẳng và không đổi chiều." },
        { key: "B", text: "chuyển động thẳng và có đổi chiều một lần." },
        { key: "C", text: "chuyển động tròn đều quay hết một vòng." },
        { key: "D", text: "chuyển động theo quỹ đạo cong bất kì không khép kín." }
      ],
      answer: "A",
      explanation: {
        summary: "Độ lớn độ dịch chuyển chỉ bằng quãng đường đi được ($|\\vec{d}| = s$) khi vật chuyển động theo một đường thẳng và không đổi chiều.",
        steps: [
          "Độ lớn độ dịch chuyển là độ dài đoạn thẳng nối điểm đầu và điểm cuối; quãng đường là độ dài quỹ đạo thực tế.",
          "Hai đại lượng này bằng nhau khi và chỉ khi quỹ đạo là đoạn thẳng đi theo một chiều duy nhất."
        ],
        analysis: "Nếu đi thẳng nhưng có đổi chiều (B), đi đường cong (D) hoặc đi vòng tròn (C) thì luôn có $|\\vec{d}| < s$."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một ca nô chạy thẳng từ bến A đến bến B cách nhau $12\\text{ km}$ với tốc độ không đổi $24\\text{ km/h}$, rồi lập tức quay đầu chạy thẳng từ B về đúng bến A với tốc độ không đổi $16\\text{ km/h}$. Độ lớn vận tốc trung bình của ca nô trên cả hành trình đi và về là",
      options: [
        { key: "A", text: "$20,0\\text{ km/h}$." },
        { key: "B", text: "$19,2\\text{ km/h}$." },
        { key: "C", text: "$0\\text{ km/h}$." },
        { key: "D", text: "$4,0\\text{ km/h}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Ca nô xuất phát từ bến A rồi quay về đúng bến A nên độ dịch chuyển tổng cộng bằng $0$, suy ra vận tốc trung bình trên cả hành trình bằng $0\\text{ km/h}$.",
        steps: [
          "Điểm đầu và điểm cuối cùng là bến A $\\Rightarrow$ độ dịch chuyển $d = 0\\text{ km}$.",
          "Độ lớn vận tốc trung bình: $|v_{\\text{tb}}| = \\frac{|d|}{t} = 0\\text{ km/h}$."
        ],
        analysis: "Bẫy rất hay: $19,2\\text{ km/h}$ (đáp án B) là TỐC ĐỘ trung bình $\\frac{24}{0,5 + 0,75} = 19,2\\text{ km/h}$; còn $20,0\\text{ km/h}$ (đáp án A) là trung bình cộng hai tốc độ. Đề hỏi VẬN TỐC trung bình nên đáp án là $0\\text{ km/h}$."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một chất điểm chuyển động thẳng dọc theo trục $Ox$ có đồ thị độ dịch chuyển – thời gian ($d - t$) như hình vẽ. Nhận định nào sau đây đúng?",
      image: "assets/images/ly10-de/image3.png",
      options: [
        { key: "A", text: "Trong $3\\text{ s}$ đầu tiên, chất điểm chuyển động thẳng chậm dần đều theo chiều âm." },
        { key: "B", text: "Từ $t = 3\\text{ s}$ đến $t = 5\\text{ s}$, chất điểm đứng yên tại vị trí cách gốc $O$ một đoạn $9\\text{ m}$." },
        { key: "C", text: "Trong suốt quá trình từ $t = 0$ đến $t = 10\\text{ s}$, chất điểm không đổi chiều chuyển động." },
        { key: "D", text: "Tốc độ trung bình của chất điểm trong $10\\text{ s}$ là $0,6\\text{ m/s}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Đoạn đồ thị $d - t$ nằm ngang từ $t = 3\\text{ s}$ đến $t = 5\\text{ s}$ tại $d = -9\\text{ m}$ chứng tỏ chất điểm đứng yên tại vị trí cách gốc $O$ đúng $9\\text{ m}$ về phía âm.",
        steps: [
          "Từ $t = 0$ đến $t = 3\\text{ s}$: đồ thị là đoạn thẳng xiên từ $(0; 0)$ đến $(3; -9) \\Rightarrow$ chuyển động thẳng đều theo chiều âm với $v_1 = -3\\text{ m/s}$ (A sai).",
          "Từ $t = 3\\text{ s}$ đến $t = 5\\text{ s}$: $d = -9\\text{ m}$ không đổi $\\Rightarrow$ đứng yên cách $O$ một đoạn $|-9| = 9\\text{ m}$ (B đúng).",
          "Từ $t = 5\\text{ s}$ đến $t = 10\\text{ s}$: đồ thị đi lên từ $(5; -9)$ đến $(10; 6) \\Rightarrow$ đổi chiều đi theo chiều dương với $v_3 = 3\\text{ m/s}$ (C sai).",
          "Tổng quãng đường trong $10\\text{ s}$ là $s = 9 + 0 + 15 = 24\\text{ m} \\Rightarrow$ tốc độ trung bình $v_{\\text{tb}} = 2,4\\text{ m/s}$ (D sai; $0,6\\text{ m/s}$ là vận tốc trung bình $d/t = 6/10$)."
        ],
        analysis: "Nhớ kỹ hai điều trên đồ thị $d - t$: đoạn thẳng nghiêng là chuyển động thẳng đều (không phải biến đổi đều) và $d = -9\\text{ m}$ có khoảng cách tới gốc $O$ là $9\\text{ m}$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Xét một vật chuyển động thẳng biến đổi đều dọc theo trục $Ox$ với vận tốc $v$ và gia tốc $a$. Điều kiện nào sau đây cho biết vật chắc chắn đang chuyển động thẳng chậm dần đều?",
      options: [
        { key: "A", text: "$a < 0$." },
        { key: "B", text: "$v < 0$." },
        { key: "C", text: "$a \\cdot v < 0$." },
        { key: "D", text: "$a \\cdot v > 0$." }
      ],
      answer: "C",
      explanation: {
        summary: "Vật chuyển động thẳng chậm dần đều khi và chỉ khi gia tốc $\\vec{a}$ ngược chiều với vận tốc $\\vec{v}$, tức là tích đại số $a \\cdot v < 0$.",
        steps: [
          "Nếu vật đi theo chiều dương ($v > 0$) và chậm dần đều thì $a < 0 \\Rightarrow a \\cdot v < 0$.",
          "Nếu vật đi theo chiều âm ($v < 0$) và chậm dần đều thì $a > 0 \\Rightarrow a \\cdot v < 0$.",
          "Do đó điều kiện cần và đủ luôn là $a \\cdot v < 0$."
        ],
        analysis: "Bẫy: Rất nhiều học sinh chọn nhầm $a < 0$ (phương án A). Nếu $v < 0$ và $a < 0$ thì $a \\cdot v > 0$, vật lại đang chuyển động NHANH dần đều theo chiều âm."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Thả nhẹ các vật sau từ cùng độ cao trong không khí yên lặng. Chuyển động của vật nào dưới đây có thể coi gần đúng là sự rơi tự do?",
      options: [
        { key: "A", text: "Một chiếc lông chim." },
        { key: "B", text: "Một tờ giấy A4 để phẳng nằm ngang." },
        { key: "C", text: "Một viên bi thép nhỏ đặc." },
        { key: "D", text: "Một chiếc dù đồ chơi đang bung rộng." }
      ],
      answer: "C",
      explanation: {
        summary: "Sự rơi trong không khí chỉ được coi gần đúng là rơi tự do khi lực cản không khí rất nhỏ so với trọng lực tác dụng lên vật — điều này đúng với viên bi thép nhỏ đặc.",
        steps: [
          "Viên bi thép nhỏ, đặc có trọng lượng lớn nhưng tiết diện cản gió rất nhỏ nên lực cản không khí không đáng kể.",
          "Lông chim, tờ giấy để phẳng và chiếc dù bung rộng đều chịu lực cản không khí rất lớn so với trọng lượng."
        ],
        analysis: "Nhấn mạnh điều kiện vật lí: rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Một vật được ném ngang từ độ cao $h$ với tốc độ ban đầu $v_0$ tại nơi có gia tốc trọng trường $g$ (bỏ qua sức cản không khí). Tầm bay xa $L$ của vật trên mặt đất nằm ngang được tính bằng công thức",
      options: [
        { key: "A", text: "$L = v_0\\sqrt{\\frac{2h}{g}}$." },
        { key: "B", text: "$L = v_0\\sqrt{\\frac{h}{g}}$." },
        { key: "C", text: "$L = v_0 \\cdot \\frac{2h}{g}$." },
        { key: "D", text: "$L = v_0\\sqrt{2gh}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Tầm bay xa của vật ném ngang bằng tốc độ ngang $v_0$ nhân với thời gian rơi $t = \\sqrt{\\frac{2h}{g}}$.",
        steps: [
          "Thời gian vật chạm đất: $t = \\sqrt{\\frac{2h}{g}}$.",
          "Theo phương ngang vật chuyển động thẳng đều nên: $L = v_0 t = v_0\\sqrt{\\frac{2h}{g}}$."
        ],
        analysis: "Kiểm tra thứ nguyên để không bao giờ chọn nhầm: $\\sqrt{2h/g}$ có đơn vị giây ($\\text{s}$), nhân với $v_0$ ($\\text{m/s}$) cho ra mét ($\\text{m}$)."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Cho hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có độ lớn lần lượt là $14\\text{ N}$ và $20\\text{ N}$. Độ lớn hợp lực $F$ của hai lực này không thể nhận giá trị nào sau đây?",
      options: [
        { key: "A", text: "$6\\text{ N}$." },
        { key: "B", text: "$25\\text{ N}$." },
        { key: "C", text: "$34\\text{ N}$." },
        { key: "D", text: "$4\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Độ lớn hợp lực của hai lực đồng quy luôn nằm trong đoạn $[|F_1 - F_2|; F_1 + F_2] = [6\\text{ N}; 34\\text{ N}]$, do đó không thể bằng $4\\text{ N}$.",
        steps: [
          "Tính giới hạn dưới: $F_{\\min} = |F_1 - F_2| = |14 - 20| = 6\\text{ N}$.",
          "Tính giới hạn trên: $F_{\\max} = F_1 + F_2 = 14 + 20 = 34\\text{ N}$.",
          "Vì $4\\text{ N} < 6\\text{ N}$ nên $F$ không thể nhận giá trị $4\\text{ N}$."
        ],
        analysis: "Các giá trị biên $6\\text{ N}$ (khi ngược chiều) và $34\\text{ N}$ (khi cùng chiều) đều ĐẠT ĐƯỢC; chỉ có $4\\text{ N}$ nằm ngoài đoạn $[6; 34]$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Một khúc côn cầu đang trượt thẳng với tốc độ $8\\text{ m/s}$ trên mặt băng nằm ngang. Nếu đột nhiên mọi lực tác dụng lên nó cân bằng nhau hoàn toàn thì nó sẽ",
      options: [
        { key: "A", text: "dừng lại ngay tại vị trí đó." },
        { key: "B", text: "trượt chậm dần đều rồi dừng lại." },
        { key: "C", text: "tiếp tục trượt thẳng đều với tốc độ $8\\text{ m/s}$ theo hướng cũ." },
        { key: "D", text: "đổi hướng chuyển động vuông góc với hướng ban đầu." }
      ],
      answer: "C",
      explanation: {
        summary: "Theo định luật I Newton, khi các lực tác dụng lên vật cân bằng nhau (hợp lực bằng 0), vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều với vận tốc cũ.",
        steps: [
          "Các lực cân bằng nhau $\\Rightarrow \\vec{F}_{\\text{hl}} = \\vec{0} \\Rightarrow \\vec{a} = \\vec{0}$.",
          "Vận tốc không đổi cả về hướng lẫn độ lớn: khúc côn cầu tiếp tục trượt thẳng đều với tốc độ $8\\text{ m/s}$ theo hướng cũ."
        ],
        analysis: "Lực không phải nguyên nhân duy trì chuyển động, mà là nguyên nhân làm THAY ĐỔI vận tốc."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Đại lượng vật lí đặc trưng cho mức quán tính của một vật là",
      options: [
        { key: "A", text: "trọng lượng." },
        { key: "B", text: "khối lượng." },
        { key: "C", text: "vận tốc." },
        { key: "D", text: "hợp lực." }
      ],
      answer: "B",
      explanation: {
        summary: "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật: vật có khối lượng càng lớn thì càng khó thay đổi vận tốc.",
        steps: [
          "Định nghĩa khối lượng theo quán tính: với cùng một lực tác dụng, vật có khối lượng lớn hơn sẽ thu được gia tốc nhỏ hơn ($a = F/m$), tức khó thay đổi trạng thái chuyển động hơn."
        ],
        analysis: "Đừng nhầm giữa khối lượng ($m$, tính bằng $\\text{kg}$, đặc trưng cho mức quán tính) với trọng lượng ($P = mg$, tính bằng $\\text{N}$, là độ lớn lực hút của Trái Đất)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Khi hai vật A và B tương tác trực tiếp với nhau, gọi $\\vec{F}_{AB}$ là lực do A tác dụng lên B và $\\vec{F}_{BA}$ là lực do B tác dụng lên A. Hệ thức vectơ đúng theo định luật III Newton là",
      options: [
        { key: "A", text: "$\\vec{F}_{AB} = \\vec{F}_{BA}$." },
        { key: "B", text: "$\\vec{F}_{AB} = -\\vec{F}_{BA}$." },
        { key: "C", text: "$\\vec{F}_{AB} + \\vec{F}_{BA} = 2\\vec{F}_{AB}$." },
        { key: "D", text: "$F_{AB} = -F_{BA}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Theo định luật III Newton, hai lực tương tác cùng phương, ngược chiều và cùng độ lớn nên viết dưới dạng vectơ là $\\vec{F}_{AB} = -\\vec{F}_{BA}$.",
        steps: [
          "Dấu trừ trong phương trình vectơ $\\vec{F}_{AB} = -\\vec{F}_{BA}$ thể hiện hai lực ngược chiều nhau.",
          "Về độ lớn (số dương) thì $F_{AB} = F_{BA}$."
        ],
        analysis: "Chú ý phương án D sai vì $F_{AB}$ và $F_{BA}$ không có mũi tên vectơ là ký hiệu ĐỘ LỚN (luôn không âm), nên không thể có $F_{AB} = -F_{BA}$ khi có tương tác."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Trên đường thử nghiệm an toàn giao thông, một xe tải nặng $8\\text{ tấn}$ va chạm trực diện với một xe ô tô con nặng $1\\text{ tấn}$. Gọi $F_1$ là độ lớn lực do xe tải tác dụng lên xe con và $F_2$ là độ lớn lực do xe con tác dụng lên xe tải trong lúc va chạm. So sánh đúng là",
      options: [
        { key: "A", text: "$F_1 = 8F_2$." },
        { key: "B", text: "$F_1 = 64F_2$." },
        { key: "C", text: "$F_1 = F_2$." },
        { key: "D", text: "$F_2 = 8F_1$." }
      ],
      answer: "C",
      explanation: {
        summary: "Theo định luật III Newton, trong mọi va chạm, độ lớn lực do xe tải tác dụng lên xe con luôn đúng bằng độ lớn lực do xe con tác dụng lên xe tải: $F_1 = F_2$.",
        steps: [
          "Hai lực $\\vec{F}_1$ và $\\vec{F}_2$ là cặp lực – phản lực trong tương tác giữa hai xe.",
          "Do đó $F_1 = F_2$, bất chấp sự chênh lệch khối lượng $8\\text{ tấn}$ so với $1\\text{ tấn}$."
        ],
        analysis: "Tại sao xe con bị biến dạng và văng mạnh hơn? Là do khối lượng xe con nhỏ hơn 8 lần nên chịu GIA TỐC lớn gấp 8 lần ($a = F/m$), chứ KHÔNG phải vì lực tác dụng lên nó lớn hơn."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Độ lớn của lực ma sát trượt tác dụng lên một vật đang trượt trên mặt tiếp xúc",
      options: [
        { key: "A", text: "tỉ lệ thuận với diện tích vùng tiếp xúc giữa hai vật." },
        { key: "B", text: "tỉ lệ thuận với độ lớn của áp lực vuông góc lên mặt tiếp xúc." },
        { key: "C", text: "luôn bằng trọng lượng của vật trong mọi trường hợp." },
        { key: "D", text: "tỉ lệ nghịch với hệ số ma sát trượt giữa hai bề mặt." }
      ],
      answer: "B",
      explanation: {
        summary: "Công thức lực ma sát trượt là $F_{\\text{mst}} = \\mu_t N$, nên $F_{\\text{mst}}$ tỉ lệ thuận với độ lớn áp lực $N$ vuông góc lên mặt tiếp xúc.",
        steps: [
          "Biểu thức thực nghiệm: $F_{\\text{mst}} = \\mu_t N$.",
          "Khi vật liệu và tình trạng bề mặt không đổi ($\\mu_t = \\text{const}$), $F_{\\text{mst}}$ tỉ lệ thuận với $N$."
        ],
        analysis: "C sai vì $F_{\\text{mst}} = \\mu_t N$ không bằng $P$ (và ngay cả $N$ cũng chỉ bằng $P$ trên mặt phẳng ngang không có lực kéo xiên)."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một vòi rồng cứu hoả đặt ở độ cao $19,6\\text{ m}$ phun một tia nước theo phương nằm ngang. Tia nước chạm mặt sân phẳng ngang ở vị trí cách chân toà nhà theo phương ngang một đoạn $L = 24\\text{ m}$. Bỏ qua sức cản của không khí, coi mỗi giọt nước như một chất điểm chuyển động ném ngang, lấy $g = 9,8\\text{ m/s}^2$.",
      statements: [
        {
          key: "a",
          text: "Chuyển động của mỗi giọt nước có thể phân tích thành chuyển động thẳng đều theo phương ngang và chuyển động rơi tự do theo phương thẳng đứng.",
          answer: true,
          explanation: "Đây là tính chất cơ bản của chuyển động ném ngang khi bỏ qua sức cản không khí."
        },
        {
          key: "b",
          text: "Thời gian để một giọt nước từ đầu vòi phun bay tới khi chạm mặt sân là $4,0\\text{ s}$.",
          answer: false,
          explanation: "Thời gian rơi là $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 19,6}{9,8}} = \\sqrt{4} = 2,0\\text{ s}$, không phải $4,0\\text{ s}$."
        },
        {
          key: "c",
          text: "Tốc độ phun nước ban đầu tại đầu vòi là $v_0 = 12\\text{ m/s}$.",
          answer: true,
          explanation: "Từ $L = v_0 t \\Rightarrow v_0 = \\frac{L}{t} = \\frac{24}{2,0} = 12\\text{ m/s}$."
        },
        {
          key: "d",
          text: "Ngay khi chạm mặt sân, tốc độ của giọt nước xấp xỉ bằng $23,0\\text{ m/s}$.",
          answer: true,
          explanation: "Ta có $v_y = gt = 9,8 \\cdot 2,0 = 19,6\\text{ m/s}$, suy ra $v = \\sqrt{v_0^2 + v_y^2} = \\sqrt{12^2 + 19,6^2} = \\sqrt{528,16} \\approx 22,98 \\approx 23,0\\text{ m/s}$."
        }
      ],
      explanation: {
        summary: "Áp dụng các công thức chuyển động ném ngang với $g = 9,8\\text{ m/s}^2$, $h = 19,6\\text{ m}$, $L = 24\\text{ m}$.",
        steps: [
          "Ý a đúng theo nguyên lí độc lập của các chuyển động thành phần.",
          "Ý b sai: $t = \\sqrt{\\frac{2 \\cdot 19,6}{9,8}} = 2,0\\text{ s}$ (đề bẫy bằng $t^2 = 4,0$).",
          "Ý c đúng: $v_0 = \\frac{L}{t} = \\frac{24}{2,0} = 12\\text{ m/s}$.",
          "Ý d đúng: $v = \\sqrt{12^2 + (9,8 \\cdot 2)^2} = \\sqrt{144 + 384,16} = \\sqrt{528,16} \\approx 23,0\\text{ m/s}$."
        ],
        analysis: "Chú ý đề bài này cho $g = 9,8\\text{ m/s}^2$ (rất tròn với $h = 19,6\\text{ m}$), không dùng $g = 10\\text{ m/s}^2$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một đèn tín hiệu giao thông có khối lượng $m = 6\\text{ kg}$ được treo đứng yên cân bằng tại điểm $O$ nhờ hai dây cáp nhẹ không dãn $OA$ và $OB$ gắn vào thanh ngang như hình vẽ. Biết mỗi dây cáp hợp với thanh ngang một góc $30^\\circ$. Lấy $g = 10\\text{ m/s}^2$.",
      image: "assets/images/ly10-de/image4.png",
      statements: [
        {
          key: "a",
          text: "Tại nút $O$, hợp lực của hai lực căng dây $\\vec{T}_1$ và $\\vec{T}_2$ cân bằng với lực kéo xuống bằng trọng lượng $\\vec{P}$ của đèn.",
          answer: true,
          explanation: "Vì nút $O$ đứng yên cân bằng nên $\\vec{T}_1 + \\vec{T}_2 + \\vec{P} = \\vec{0}$, tức $\\vec{T}_1 + \\vec{T}_2 = -\\vec{P}$."
        },
        {
          key: "b",
          text: "Trọng lượng của đèn tín hiệu là $P = 6\\text{ N}$.",
          answer: false,
          explanation: "Trọng lượng của đèn là $P = mg = 6 \\cdot 10 = 60\\text{ N}$, không phải $6\\text{ N}$."
        },
        {
          key: "c",
          text: "Góc hợp bởi hai vectơ lực căng dây $\\vec{T}_1$ và $\\vec{T}_2$ bằng $120^\\circ$.",
          answer: true,
          explanation: "Mỗi dây hợp với phương ngang một góc $30^\\circ$, nên góc ở giữa hai dây tại $O$ là $180^\\circ - 30^\\circ - 30^\\circ = 120^\\circ$."
        },
        {
          key: "d",
          text: "Độ lớn lực căng trên mỗi sợi dây cáp $OA$ và $OB$ đều bằng $60\\text{ N}$.",
          answer: true,
          explanation: "Do đối xứng nên $T_1 = T_2 = T$. Chiếu theo phương thẳng đứng: $2T \\sin 30^\\circ = P \\Rightarrow T = P = 60\\text{ N}$ (hoặc dùng tính chất góc $120^\\circ$ với hai lực bằng nhau thì $T_1 = T_2 = P = 60\\text{ N}$)."
        }
      ],
      explanation: {
        summary: "Xét điều kiện cân bằng của chất điểm dưới tác dụng của ba lực đồng quy tại nút $O$: $\\vec{T}_1 + \\vec{T}_2 + \\vec{P} = \\vec{0}$.",
        steps: [
          "Trọng lượng của đèn: $P = mg = 6 \\times 10 = 60\\text{ N}$ (ý b sai).",
          "Góc giữa $\\vec{T}_1$ và $\\vec{T}_2$: $\\alpha = 180^\\circ - 2 \\times 30^\\circ = 120^\\circ$ (ý c đúng).",
          "Vì $T_1 = T_2 = T$ và $\\alpha = 120^\\circ$ nên độ lớn hợp lực $T_{12} = T = P = 60\\text{ N}$ (ý a và d đều đúng)."
        ],
        analysis: "Kết hợp hình học (góc $120^\\circ$) giúp ta nhẩm ngay $T_1 = T_2 = P = 60\\text{ N}$ mà không cần biến đổi lượng giác phức tạp."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một đoàn tàu metro bắt đầu rời ga, chuyển động thẳng nhanh dần đều với gia tốc $0,8\\text{ m/s}^2$. Sau bao nhiêu giây kể từ lúc khởi hành thì tàu đạt tốc độ $57,6\\text{ km/h}$?",
      unit: "s",
      answer: 20,
      tolerance: 0.1,
      displayAnswer: "20",
      explanation: {
        summary: "Đổi tốc độ từ $\\text{km/h}$ sang $\\text{m/s}$, sau đó áp dụng công thức $v = v_0 + at$ với $v_0 = 0$.",
        steps: [
          "Đổi đơn vị: $v = 57,6\\text{ km/h} = \\frac{57,6}{3,6} = 16\\text{ m/s}$.",
          "Vì tàu bắt đầu rời ga ($v_0 = 0$), thời gian tăng tốc là: $t = \\frac{v - v_0}{a} = \\frac{16 - 0}{0,8} = 20\\text{ s}$."
        ],
        analysis: "Luôn đổi $\\text{km/h}$ sang $\\text{m/s}$ bằng cách chia cho $3,6$ trước khi thay vào công thức có gia tốc tính bằng $\\text{m/s}^2$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một kiện hàng khối lượng $5\\text{ kg}$ bắt đầu chuyển động thẳng nhanh dần đều từ trạng thái nghỉ trên mặt phẳng ngang. Trong $4\\text{ s}$ đầu tiên, kiện hàng đi được quãng đường $12\\text{ m}$. Độ lớn hợp lực tác dụng lên kiện hàng bằng bao nhiêu $\\text{N}$?",
      unit: "N",
      answer: 7.5,
      tolerance: 0.05,
      displayAnswer: "7,5",
      explanation: {
        summary: "Tính gia tốc $a$ từ công thức $s = \\frac{1}{2}at^2$, sau đó áp dụng định luật II Newton $F = ma$.",
        steps: [
          "Vì vật bắt đầu từ trạng thái nghỉ ($v_0 = 0$): $s = \\frac{1}{2}at^2 \\Rightarrow 12 = \\frac{1}{2} \\cdot a \\cdot 4^2 = 8a \\Rightarrow a = 1,5\\text{ m/s}^2$.",
          "Độ lớn hợp lực tác dụng lên kiện hàng: $F = ma = 5 \\times 1,5 = 7,5\\text{ N}$."
        ],
        analysis: "Bài toán kết hợp hai phần Động học và Động lực học rất chuẩn mực: bước 1 tìm $a$, bước 2 tìm $F = ma$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một buồng thang máy chở hàng chưa chuyển động được treo cân bằng bằng một dây cáp thép thẳng đứng. Biết khối lượng vỏ buồng thang là $350\\text{ kg}$, bên trong chứa $12$ thùng hàng mỗi thùng nặng $25\\text{ kg}$. Lấy $g = 9,8\\text{ m/s}^2$. Độ lớn lực căng của dây cáp treo thang máy khi đứng yên bằng bao nhiêu $\\text{N}$?",
      unit: "N",
      answer: 6370,
      tolerance: 1,
      displayAnswer: "6370",
      explanation: {
        summary: "Khi buồng thang máy đứng yên cân bằng, lực căng dây cáp bằng tổng trọng lượng của vỏ buồng thang và toàn bộ các thùng hàng bên trong.",
        steps: [
          "Tổng khối lượng hệ: $m = m_{\\text{vỏ}} + 12 \\cdot m_{\\text{thùng}} = 350 + 12 \\times 25 = 350 + 300 = 650\\text{ kg}$.",
          "Do thang máy đứng yên cân bằng nên lực căng dây cáp: $T = P = mg = 650 \\times 9,8 = 6370\\text{ N}$."
        ],
        analysis: "Bẫy: Quên lấy $g = 9,8\\text{ m/s}^2$ (lấy nhầm $10$ ra $6500\\text{ N}$) hoặc quên cộng khối lượng vỏ buồng thang."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một thùng hàng khối lượng $25\\text{ kg}$ đặt trên sàn kho nằm ngang. Công nhân kéo thùng theo phương ngang bằng lực có độ lớn $85\\text{ N}$, hệ số ma sát trượt giữa thùng và sàn là $\\mu_t = 0,24$. Lấy $g = 10\\text{ m/s}^2$. Gia tốc của thùng hàng bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "m/s²",
      answer: 1,
      tolerance: 0.02,
      displayAnswer: "1",
      explanation: {
        summary: "Tính lực ma sát trượt $F_{\\text{mst}} = \\mu_t mg$, sau đó áp dụng định luật II Newton $a = \\frac{F_k - F_{\\text{mst}}}{m}$.",
        steps: [
          "Áp lực của thùng lên sàn ngang: $N = P = mg = 25 \\times 10 = 250\\text{ N}$.",
          "Độ lớn lực ma sát trượt: $F_{\\text{mst}} = \\mu_t N = 0,24 \\times 250 = 60\\text{ N}$.",
          "Gia tốc của thùng hàng: $a = \\frac{F_k - F_{\\text{mst}}}{m} = \\frac{85 - 60}{25} = \\frac{25}{25} = 1\\text{ m/s}^2$."
        ],
        analysis: "Kiểm tra nhanh: $F_k = 85\\text{ N} > F_{\\text{mst}} = 60\\text{ N}$ nên thùng chắc chắn trượt nhanh dần đều về phía lực kéo."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Để ước lượng độ sâu của một giếng cạn thẳng đứng, một học sinh thả rơi tự do một viên sỏi từ miệng giếng và bấm đồng hồ thì thấy sau $3\\text{ s}$ viên sỏi chạm đáy giếng. Bỏ qua sức cản không khí và thời gian truyền âm trong không khí, lấy $g = 10\\text{ m/s}^2$.\na) Tính độ sâu của giếng và tốc độ của viên sỏi ngay khi chạm đáy giếng. (0,5 điểm)\nb) Tính quãng đường viên sỏi rơi được trong giây cuối cùng (giây thứ $3$) trước khi chạm đáy giếng. (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Độ sâu của giếng ($h$)",
          unit: "m",
          points: 0.25,
          isBonus: false,
          answer: 45,
          tolerance: 0.2,
          displayAnswer: "45"
        },
        {
          id: "p4-1-a2",
          label: "a) Tốc độ của viên sỏi ngay khi chạm đáy giếng ($v$)",
          unit: "m/s",
          points: 0.25,
          isBonus: false,
          answer: 30,
          tolerance: 0.2,
          displayAnswer: "30"
        },
        {
          id: "p4-1-b1",
          label: "b) Quãng đường viên sỏi rơi được trong giây thứ $3$ ($\\Delta s_3$)",
          unit: "m",
          points: 1.0,
          isBonus: false,
          answer: 25,
          tolerance: 0.2,
          displayAnswer: "25"
        }
      ],
      explanation: {
        summary: "Áp dụng các công thức rơi tự do với $t = 3\\text{ s}$ và $g = 10\\text{ m/s}^2$; quãng đường trong giây thứ 3 bằng $h - s_2$.",
        steps: [
          "a) Độ sâu của giếng: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot 3^2 = 45\\text{ m}$.",
          "a) Tốc độ của viên sỏi ngay khi chạm đáy: $v = gt = 10 \\cdot 3 = 30\\text{ m/s}$.",
          "b) Quãng đường viên sỏi rơi trong $2\\text{ s}$ đầu tiên: $s_2 = \\frac{1}{2}g(2)^2 = \\frac{1}{2} \\cdot 10 \\cdot 4 = 20\\text{ m}$.",
          "b) Quãng đường viên sỏi rơi được trong giây cuối cùng (giây thứ 3): $\\Delta s_3 = h - s_2 = 45 - 20 = 25\\text{ m}$."
        ],
        analysis: "Kiểm tra nhanh bằng quy luật số lẻ trong rơi tự do ($g = 10\\text{ m/s}^2$): giây 1 rơi $5\\text{ m}$, giây 2 rơi $15\\text{ m}$, giây 3 rơi $25\\text{ m}$; tổng $5 + 15 + 25 = 45\\text{ m}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một ô tô điện có tổng khối lượng $m = 1,2\\text{ tấn}$ khởi hành từ trạng thái đứng yên trên mặt đường thẳng nằm ngang dưới tác dụng của lực phát động $F_k = 3000\\text{ N}$ không đổi hướng theo chiều chuyển động. Trong suốt quá trình chuyển động, lực cản tổng cộng tác dụng lên xe có độ lớn không đổi $F_c = 600\\text{ N}$.\na) Tính gia tốc của ô tô và tốc độ của ô tô sau $10\\text{ s}$ kể từ lúc khởi hành. (1,0 điểm)\nb) Đúng vào thời điểm $t = 10\\text{ s}$, tài xế ngắt động cơ ($F_k = 0$), xe tiếp tục trượt chậm dần đều dưới tác dụng của lực cản $F_c = 600\\text{ N}$ cho đến khi dừng hẳn. Tính tổng quãng đường ô tô đã đi được kể từ lúc khởi hành cho đến khi dừng lại. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Gia tốc của ô tô trong giai đoạn tăng tốc ($a_1$)",
          unit: "m/s²",
          points: 0.5,
          isBonus: false,
          answer: 2,
          tolerance: 0.05,
          displayAnswer: "2"
        },
        {
          id: "p4-2-a2",
          label: "a) Tốc độ của ô tô sau $10\\text{ s}$ ($v_1$)",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 20,
          tolerance: 0.1,
          displayAnswer: "20"
        },
        {
          id: "p4-2-b1",
          label: "b) Tổng quãng đường ô tô đi được cho đến khi dừng lại ($s$)",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 500,
          tolerance: 1,
          displayAnswer: "500"
        }
      ],
      explanation: {
        summary: "Chia chuyển động thành hai giai đoạn: tăng tốc trong $10\\text{ s}$ đầu (có lực phát động) và chậm dần đều sau khi ngắt động cơ (chỉ còn lực cản), rồi cộng quãng đường hai giai đoạn.",
        steps: [
          "Đổi khối lượng: $m = 1,2\\text{ tấn} = 1200\\text{ kg}$. Chọn chiều dương là chiều chuyển động của ô tô.",
          "a) Giai đoạn 1 (tăng tốc): $F_k - F_c = ma_1 \\Rightarrow a_1 = \\frac{3000 - 600}{1200} = 2\\text{ m/s}^2$.",
          "a) Tốc độ của ô tô sau $t_1 = 10\\text{ s}$ (với $v_0 = 0$): $v_1 = a_1 t_1 = 2 \\cdot 10 = 20\\text{ m/s}$.",
          "b) Quãng đường đi được trong giai đoạn 1: $s_1 = \\frac{1}{2}a_1 t_1^2 = \\frac{1}{2} \\cdot 2 \\cdot 10^2 = 100\\text{ m}$.",
          "b) Giai đoạn 2 (ngắt động cơ, $F_k = 0$): $-F_c = ma_2 \\Rightarrow a_2 = \\frac{-600}{1200} = -0,5\\text{ m/s}^2$.",
          "b) Quãng đường đi thêm cho đến khi dừng hẳn ($v_2 = 0$): $s_2 = \\frac{v_2^2 - v_1^2}{2a_2} = \\frac{0 - 20^2}{2 \\cdot (-0,5)} = 400\\text{ m}$.",
          "b) Tổng quãng đường ô tô đã đi được: $s = s_1 + s_2 = 100 + 400 = 500\\text{ m}$."
        ],
        analysis: "Bẫy câu b: Học sinh hay tính xong $s_2 = 400\\text{ m}$ rồi quên cộng $s_1 = 100\\text{ m}$. Đọc kỹ yêu cầu \"tổng quãng đường kể từ lúc khởi hành cho đến khi dừng lại\"."
      }
    }
  ]
};
