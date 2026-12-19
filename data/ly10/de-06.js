window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-06"] = {
  id: "ly10-de-06",
  grade: 10,
  title: "Đề 06 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 6 Đề TSA – Đề số 6",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$ (trừ khi đề bài quy định khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Đại lượng nào sau đây là đại lượng vectơ, vừa cho biết độ dài vừa cho biết hướng của sự thay đổi vị trí của vật?",
      options: [
        { key: "A", text: "Quãng đường đi được." },
        { key: "B", text: "Độ dịch chuyển." },
        { key: "C", text: "Tốc độ trung bình." },
        { key: "D", text: "Thời gian chuyển động." }
      ],
      answer: "B",
      explanation: {
        summary: "Nhận diện đại lượng vectơ đặc trưng cho sự thay đổi vị trí của vật.",
        steps: "• Độ dịch chuyển $\\vec{d}$ là đại lượng vectơ nối từ vị trí đầu đến vị trí cuối, cho biết cả độ dài và hướng của sự thay đổi vị trí.<br>• Quãng đường đi được, tốc độ trung bình và thời gian đều là đại lượng vô hướng.",
        analysis: "Chọn B. Phân biệt rõ: quãng đường và tốc độ là vô hướng; độ dịch chuyển và vận tốc là vectơ."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một ô tô chuyển động thẳng đều là một đường thẳng đi qua hai điểm ($t_1 = 0\\text{ s}; d_1 = 10\\text{ m}$) và ($t_2 = 5\\text{ s}; d_2 = 60\\text{ m}$). Vận tốc của ô tô có giá trị bằng",
      options: [
        { key: "A", text: "$10\\text{ m/s}$." },
        { key: "B", text: "$12\\text{ m/s}$." },
        { key: "C", text: "$14\\text{ m/s}$." },
        { key: "D", text: "$5\\text{ m/s}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Tính vận tốc từ hai điểm trên đồ thị độ dịch chuyển – thời gian ($d - t$).",
        steps: "Vận tốc của ô tô bằng hệ số góc (độ dốc) của đường thẳng đồ thị $d - t$: $$v = \\frac{d_2 - d_1}{t_2 - t_1} = \\frac{60 - 10}{5 - 0} = \\frac{50}{5} = 10\\text{ m/s}$$",
        analysis: "Chọn A. Cẩn thận đừng lấy $60 / 5 = 12\\text{ m/s}$ mà quên trừ tọa độ ban đầu $d_1 = 10\\text{ m}$."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Hình vẽ bên là đồ thị vận tốc – thời gian ($v - t$) của một ô tô đang hãm phanh chuyển động thẳng chậm dần đều rồi dừng hẳn. Dựa vào đồ thị, gia tốc của ô tô trong $8\\text{ s}$ đầu là",
      image: "assets/images/ly10-tsa/de6_tsa3.png",
      options: [
        { key: "A", text: "$-4\\text{ m/s}^2$." },
        { key: "B", text: "$2\\text{ m/s}^2$." },
        { key: "C", text: "$-2\\text{ m/s}^2$." },
        { key: "D", text: "$-0,5\\text{ m/s}^2$." }
      ],
      answer: "C",
      explanation: {
        summary: "Đọc đồ thị vận tốc – thời gian ($v - t$) để tính gia tốc của chuyển động thẳng chậm dần đều.",
        steps: "• Từ đồ thị: tại $t_1 = 0\\text{ s}$ có $v_1 = 16\\text{ m/s}$; tại $t_2 = 8\\text{ s}$ có $v_2 = 0\\text{ m/s}$.<br>• Gia tốc của ô tô là: $$a = \\frac{v_2 - v_1}{t_2 - t_1} = \\frac{0 - 16}{8 - 0} = -2\\text{ m/s}^2$$",
        analysis: "Chọn C. Vì đề hỏi 'gia tốc' (giá trị đại số) chứ không phải 'độ lớn gia tốc' nên phải giữ dấu trừ ($a = -2\\text{ m/s}^2$)."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Đơn vị của gia tốc trong hệ đơn vị đo lường quốc tế (SI) là",
      options: [
        { key: "A", text: "$\\text{m/s}$." },
        { key: "B", text: "$\\text{m/s}^2$." },
        { key: "C", text: "$\\text{m}\\cdot\\text{s}$." },
        { key: "D", text: "$\\text{m}\\cdot\\text{s}^2$." }
      ],
      answer: "B",
      explanation: {
        summary: "Xác định đơn vị chuẩn SI của gia tốc.",
        steps: "Từ công thức định nghĩa $a = \\dfrac{\\Delta v}{\\Delta t}$, trong hệ SI độ biến thiên vận tốc $\\Delta v$ có đơn vị $\\text{m/s}$ và thời gian $\\Delta t$ có đơn vị $\\text{s}$ nên đơn vị của gia tốc là $\\text{m/s}^2$.",
        analysis: "Chọn B. Đừng nhầm với $\\text{m/s}$ (đơn vị vận tốc)."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Công thức tính độ cao rơi (quãng đường đi được) $h$ của một vật rơi tự do không vận tốc đầu sau thời gian $t$ là",
      options: [
        { key: "A", text: "$h = g \\cdot t$." },
        { key: "B", text: "$h = g \\cdot t^2$." },
        { key: "C", text: "$h = \\dfrac{1}{2} g t^2$." },
        { key: "D", text: "$h = 2 g t^2$." }
      ],
      answer: "C",
      explanation: {
        summary: "Công thức quãng đường trong chuyển động rơi tự do không vận tốc đầu.",
        steps: "Rơi tự do là chuyển động thẳng nhanh dần đều với $v_0 = 0$ và $a = g$, nên quãng đường rơi sau thời gian $t$ là: $$h = v_0 t + \\frac{1}{2} g t^2 = \\frac{1}{2} g t^2$$",
        analysis: "Chọn C. Phân biệt với công thức vận tốc rơi tự do $v = g \\cdot t$."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Một hòn đá được thả rơi tự do không vận tốc đầu từ độ cao $20\\text{ m}$ so với mặt đất. Lấy $g = 10\\text{ m/s}^2$. Vận tốc của hòn đá ngay trước khi chạm đất là",
      options: [
        { key: "A", text: "$10\\text{ m/s}$." },
        { key: "B", text: "$15\\text{ m/s}$." },
        { key: "C", text: "$25\\text{ m/s}$." },
        { key: "D", text: "$20\\text{ m/s}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Dữ kiện: rơi tự do từ $h = 20\\text{ m}$, $g = 10\\text{ m/s}^2$. Tính vận tốc chạm đất $v$.",
        steps: "Áp dụng công thức liên hệ vận tốc và độ cao rơi tự do: $$v = \\sqrt{2gh} = \\sqrt{2 \\cdot 10 \\cdot 20} = \\sqrt{400} = 20\\text{ m/s}$$",
        analysis: "Chọn D. Có thể kiểm tra lại bằng cách tìm thời gian rơi $t = \\sqrt{2h/g} = 2\\text{ s} \\Rightarrow v = gt = 20\\text{ m/s}$."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Trong chuyển động ném ngang từ độ cao $h$ với vận tốc ban đầu $v_0$ (bỏ qua sức cản của không khí), tầm xa $L$ của vật được tính bằng công thức nào sau đây?",
      options: [
        { key: "A", text: "$L = v_0 \\sqrt{\\dfrac{2h}{g}}$." },
        { key: "B", text: "$L = v_0 \\cdot \\dfrac{2h}{g}$." },
        { key: "C", text: "$L = \\sqrt{\\dfrac{2h}{g}}$." },
        { key: "D", text: "$L = \\dfrac{1}{2} g t^2$." }
      ],
      answer: "A",
      explanation: {
        summary: "Công thức tính tầm xa của chuyển động ném ngang.",
        steps: "• Theo phương thẳng đứng, vật rơi tự do nên thời gian chạm đất là $t = \\sqrt{\\dfrac{2h}{g}}$.<br>• Theo phương ngang, vật chuyển động thẳng đều với vận tốc $v_0$ nên tầm xa là: $$L = v_0 \\cdot t = v_0 \\sqrt{\\frac{2h}{g}}$$",
        analysis: "Chọn A. Chú ý dấu căn bậc hai ở $\\sqrt{2h/g}$ để không chọn nhầm B."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hai lực đồng quy có độ lớn $F_1 = 10\\text{ N}$ và $F_2 = 24\\text{ N}$ hợp với nhau một góc $90^\\circ$. Độ lớn của hợp lực $F$ là",
      options: [
        { key: "A", text: "$34\\text{ N}$." },
        { key: "B", text: "$14\\text{ N}$." },
        { key: "C", text: "$26\\text{ N}$." },
        { key: "D", text: "$20\\text{ N}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy vuông góc: $F_1 = 10\\text{ N}$, $F_2 = 24\\text{ N}$, $\\alpha = 90^\\circ$.",
        steps: "Do hai lực vuông góc nhau, áp dụng định lí Pythagore: $$F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = 26\\text{ N}$$",
        analysis: "Chọn C. Đây là bộ ba Pythagore $(5, 12, 13) \\times 2 = (10, 24, 26)$."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Theo định luật I Newton, nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không thì vật đang chuyển động sẽ",
      options: [
        { key: "A", text: "chuyển động chậm dần rồi dừng lại ngay." },
        { key: "B", text: "chuyển động nhanh dần đều theo hướng cũ." },
        { key: "C", text: "đổi hướng chuyển động liên tục." },
        { key: "D", text: "tiếp tục chuyển động thẳng đều." }
      ],
      answer: "D",
      explanation: {
        summary: "Nội dung định luật I Newton (định luật quán tính).",
        steps: "Khi hợp lực tác dụng lên vật bằng không ($\\vec{F}_{\\text{hl}} = \\vec{0}$), vật giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều.",
        analysis: "Chọn D. Lực không phải là nguyên nhân duy trì chuyển động, mà là nguyên nhân làm thay đổi vận tốc."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Theo định luật II Newton, khi giữ nguyên độ lớn hợp lực tác dụng lên vật nhưng tăng khối lượng của vật lên gấp đôi thì độ lớn gia tốc của vật sẽ",
      options: [
        { key: "A", text: "giảm đi một nửa." },
        { key: "B", text: "tăng lên gấp đôi." },
        { key: "C", text: "tăng lên bốn lần." },
        { key: "D", text: "không thay đổi." }
      ],
      answer: "A",
      explanation: {
        summary: "Mối quan hệ tỉ lệ nghịch giữa gia tốc và khối lượng trong định luật II Newton.",
        steps: "Theo định luật II Newton: $$a = \\frac{F}{m}$$Khi $F$ không đổi và khối lượng $m' = 2m$ thì gia tốc mới là $a' = \\dfrac{F}{2m} = \\dfrac{a}{2}$, tức là giảm đi một nửa.",
        analysis: "Chọn A. Khối lượng đặc trưng cho mức quán tính: vật càng nặng thì càng khó thay đổi vận tốc."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một đèn trang trí có khối lượng $m$ được treo đứng yên vào trần nhà bằng một sợi dây nhẹ, không dãn. Lấy gia tốc rơi tự do là $g$. Độ lớn lực căng $T$ của sợi dây bằng",
      options: [
        { key: "A", text: "$T = 0$." },
        { key: "B", text: "$T = mg$." },
        { key: "C", text: "$T = 2mg$." },
        { key: "D", text: "$T = m/g$." }
      ],
      answer: "B",
      explanation: {
        summary: "Cân bằng của vật treo trên sợi dây thẳng đứng.",
        steps: "Khi đèn đứng yên cân bằng, hai lực tác dụng lên đèn là trọng lực $\\vec{P}$ và lực căng dây $\\vec{T}$ cân bằng nhau: $$\\vec{T} + \\vec{P} = \\vec{0} \\Rightarrow T = P = mg$$",
        analysis: "Chọn B. Đây là trường hợp cân bằng hai lực cơ bản nhất."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một kiện hàng có khối lượng $8\\text{ kg}$ đang trượt trên sàn nhà nằm ngang. Biết hệ số ma sát trượt giữa kiện hàng và sàn là $\\mu = 0,3$; lấy $g = 10\\text{ m/s}^2$. Độ lớn lực ma sát trượt tác dụng lên kiện hàng là",
      options: [
        { key: "A", text: "$80\\text{ N}$." },
        { key: "B", text: "$16\\text{ N}$." },
        { key: "C", text: "$32\\text{ N}$." },
        { key: "D", text: "$24\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Tính độ lớn lực ma sát trượt trên sàn ngang với $m = 8\\text{ kg}$, $\\mu = 0,3$, $g = 10\\text{ m/s}^2$.",
        steps: "• Áp lực của sàn ngang lên kiện hàng: $N = P = mg = 8 \\cdot 10 = 80\\text{ N}$.<br>• Độ lớn lực ma sát trượt: $$F_{\\text{ms}} = \\mu N = 0,3 \\cdot 80 = 24\\text{ N}$$",
        analysis: "Chọn D. Đáp án A ($80\\text{ N}$) là trọng lượng/áp lực, không phải lực ma sát."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Trong một thí nghiệm khảo sát chuyển động thẳng của một xe lăn trên đường ray nằm ngang, nhóm học sinh đo được vận tốc tức thời $v$ của xe tại các thời điểm $t$ khác nhau và ghi lại trong bảng số liệu sau:",
      tableHtml: '<table class="q-table"><thead><tr><th>Thời điểm $t$ (s)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td><strong>Vận tốc $v$ (m/s)</strong></td><td>2,0</td><td>3,5</td><td>5,0</td><td>6,5</td><td>8,0</td></tr></tbody></table>',
      statements: [
        {
          key: "a",
          text: "Vận tốc ban đầu của xe lăn tại thời điểm $t = 0\\text{ s}$ là $2,0\\text{ m/s}$.",
          answer: true,
          explanation: "Đúng. Đọc trực tiếp tại cột $t = 0\\text{ s}$ trong bảng số liệu ta có $v_0 = 2,0\\text{ m/s}$."
        },
        {
          key: "b",
          text: "Trong khoảng thời gian từ $0\\text{ s}$ đến $4\\text{ s}$, xe lăn chuyển động thẳng chậm dần đều.",
          answer: false,
          explanation: "Sai. Vận tốc tăng đều từ $2,0\\text{ m/s}$ lên $8,0\\text{ m/s}$ (mỗi giây tăng thêm $1,5\\text{ m/s}$) nên xe chuyển động thẳng nhanh dần đều."
        },
        {
          key: "c",
          text: "Độ lớn gia tốc của xe lăn trong quá trình chuyển động là $1,5\\text{ m/s}^2$.",
          answer: true,
          explanation: "Đúng. $a = \\dfrac{v - v_0}{\\Delta t} = \\dfrac{8,0 - 2,0}{4 - 0} = \\dfrac{6,0}{4} = 1,5\\text{ m/s}^2$."
        },
        {
          key: "d",
          text: "Quãng đường xe lăn đi được trong $4\\text{ s}$ đầu tiên là $24\\text{ m}$.",
          answer: false,
          explanation: "Sai. Quãng đường đi được trong $4\\text{ s}$ đầu là $s = v_0 t + \\dfrac{1}{2} a t^2 = 2,0 \\cdot 4 + 0,5 \\cdot 1,5 \\cdot 4^2 = 8 + 12 = 20\\text{ m}$ (không phải $24\\text{ m}$)."
        }
      ],
      explanation: {
        summary: "Xử lí bảng số liệu thực nghiệm $v(t)$ của chuyển động thẳng biến đổi đều.",
        steps: "• Tại $t = 0$: $v_0 = 2,0\\text{ m/s}$.<br>• Sau mỗi $1\\text{ s}$, vận tốc tăng đều một lượng $\\Delta v = 1,5\\text{ m/s} \\Rightarrow$ nhanh dần đều với $a = 1,5\\text{ m/s}^2$.<br>• Quãng đường trong $4\\text{ s}$ đầu: $$s = v_0 t + \\frac{1}{2}at^2 = 2,0\\cdot 4 + \\frac{1}{2}\\cdot 1,5 \\cdot 4^2 = 8 + 12 = 20\\text{ m}$$ (hoặc $s = \\dfrac{v_0 + v}{2}\\cdot t = \\dfrac{2 + 8}{2}\\cdot 4 = 20\\text{ m}$).",
        analysis: "Bẫy ở ý d): dùng công thức $s = \\dfrac{v_0 + v}{2}\\cdot t$ giúp kiểm tra nhanh quãng đường và tránh lỗi tính nhầm."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một vật nhỏ có khối lượng $m = 4\\text{ kg}$ đặt trên mặt sàn nằm ngang không ma sát. Người ta tác dụng lên vật một lực kéo $\\vec{F}$ có độ lớn $F = 20\\text{ N}$, phương hợp với phương ngang $Ox$ một góc $\\alpha = 60^\\circ$ hướng chếch lên trên như hình vẽ. Phân tích lực $\\vec{F}$ thành hai thành phần vuông góc $\\vec{F}_x$ theo phương ngang $Ox$ và $\\vec{F}_y$ theo phương thẳng đứng $Oy$. Lấy $g = 10\\text{ m/s}^2$ và $\\sqrt{3} \\approx 1,73$.",
      image: "assets/images/ly10-tsa/de6_tsa14.png",
      statements: [
        {
          key: "a",
          text: "Thành phần lực kéo theo phương ngang $Ox$ có biểu thức độ lớn là $F_x = F \\cdot \\cos\\alpha$.",
          answer: true,
          explanation: "Đúng. Trục $Ox$ kề với góc $\\alpha$ nên thành phần hình chiếu trên $Ox$ là $F_x = F\\cos\\alpha$."
        },
        {
          key: "b",
          text: "Độ lớn thành phần lực kéo theo phương ngang $Ox$ là $F_x = 10\\text{ N}$.",
          answer: true,
          explanation: "Đúng. Thay số: $F_x = F\\cos 60^\\circ = 20 \\cdot 0,5 = 10\\text{ N}$."
        },
        {
          key: "c",
          text: "Độ lớn thành phần lực kéo theo phương thẳng đứng $Oy$ là $F_y = 10\\text{ N}$.",
          answer: false,
          explanation: "Sai. Thành phần theo phương thẳng đứng $Oy$ là $F_y = F\\sin 60^\\circ = 20 \\cdot \\dfrac{\\sqrt{3}}{2} = 10\\sqrt{3} \\approx 17,3\\text{ N}$."
        },
        {
          key: "d",
          text: "Theo định luật II Newton, gia tốc chuyển động của vật trên mặt sàn ngang có độ lớn là $2,5\\text{ m/s}^2$.",
          answer: true,
          explanation: "Đúng. Vì $F_y \\approx 17,3\\text{ N} < P = mg = 40\\text{ N}$ nên vật vẫn trượt trên mặt sàn không ma sát; gia tốc ngang là $a = \\dfrac{F_x}{m} = \\dfrac{10}{4} = 2,5\\text{ m/s}^2$."
        }
      ],
      explanation: {
        summary: "Phân tích lực kéo xiên $\\vec{F}$ thành hai thành phần vuông góc và áp dụng định luật II Newton trên mặt sàn không ma sát.",
        steps: "• Phân tích lực: $F_x = F\\cos 60^\\circ = 20 \\cdot 0,5 = 10\\text{ N}$; $F_y = F\\sin 60^\\circ = 20 \\cdot \\dfrac{\\sqrt{3}}{2} = 10\\sqrt{3} \\approx 17,3\\text{ N}$.<br>• Kiểm tra điều kiện tiếp xúc sàn: $F_y \\approx 17,3\\text{ N} < P = 40\\text{ N}$, vật không bị nhấc khỏi sàn.<br>• Vì sàn không ma sát, theo phương ngang $Ox$: $$a = \\frac{F_x}{m} = \\frac{10}{4} = 2,5\\text{ m/s}^2$$",
        analysis: "Lưu ý ở ý d): nhiều bạn lấy nhầm $a = F/m = 20/4 = 5\\text{ m/s}^2$ mà quên rằng chỉ có thành phần nằm ngang $F_x$ gây ra gia tốc trượt dọc sàn."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một người đi bộ trên một con đường thẳng: đầu tiên người đó đi $120\\text{ m}$ theo hướng Đông, sau đó quay ngược lại đi $45\\text{ m}$ theo hướng Tây rồi dừng lại. Độ lớn độ dịch chuyển của người đó trong cả quá trình bằng bao nhiêu mét ($\\text{m}$)?",
      unit: "m",
      answer: 75,
      tolerance: 0.1,
      displayAnswer: "75",
      explanation: {
        summary: "Tổng hợp hai độ dịch chuyển cùng phương ngược chiều: $120\\text{ m}$ hướng Đông và $45\\text{ m}$ hướng Tây.",
        steps: "Chọn chiều dương là hướng Đông. Độ dịch chuyển tổng hợp của người đó là: $$d = d_1 + d_2 = 120 + (-45) = 75\\text{ m}$$",
        analysis: "Đáp số: $75\\text{ m}$. Đừng nhầm với quãng đường đi được $s = 120 + 45 = 165\\text{ m}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một quả bóng được ném theo phương ngang từ đỉnh tháp cao $h = 125\\text{ m}$ so với mặt đất với vận tốc ban đầu $v_0 = 15\\text{ m/s}$. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Thời gian từ lúc ném đến khi quả bóng chạm đất là bao nhiêu giây ($\\text{s}$)?",
      unit: "s",
      answer: 5,
      tolerance: 0.05,
      displayAnswer: "5",
      explanation: {
        summary: "Vật ném ngang từ độ cao $h = 125\\text{ m}$ với $v_0 = 15\\text{ m/s}$, $g = 10\\text{ m/s}^2$. Tính thời gian rơi $t$.",
        steps: "Thời gian rơi của vật ném ngang chỉ phụ thuộc vào độ cao $h$ và gia tốc $g$: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 125}{10}} = \\sqrt{25} = 5\\text{ s}$$",
        analysis: "Đáp số: $5\\text{ s}$. Dữ kiện $v_0 = 15\\text{ m/s}$ là dữ kiện gây nhiễu vì không ảnh hưởng đến thời gian rơi."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Hai bạn học sinh A và B đứng trên hai chiếc ván trượt đặt trên mặt sàn nằm ngang rất nhẵn (bỏ qua ma sát). Biết khối lượng tổng cộng của bạn A và ván trượt là $m_A = 40\\text{ kg}$, của bạn B và ván trượt là $m_B = 50\\text{ kg}$. Khi bạn A dùng tay đẩy bạn B một lực nằm ngang có độ lớn $60\\text{ N}$, độ lớn gia tốc mà bạn A thu được ngay lúc đẩy là bao nhiêu $\\text{m/s}^2$?",
      unit: "m/s²",
      answer: 1.5,
      tolerance: 0.05,
      displayAnswer: "1,5",
      explanation: {
        summary: "Tương tác giữa hai vật không ma sát: $m_A = 40\\text{ kg}$, $m_B = 50\\text{ kg}$, $F_{AB} = 60\\text{ N}$. Tính độ lớn gia tốc $a_A$.",
        steps: "• Theo định luật III Newton, khi A đẩy B lực $F_{AB} = 60\\text{ N}$ thì B cũng tác dụng ngược lại lên A một phản lực cùng độ lớn: $F_{BA} = F_{AB} = 60\\text{ N}$.<br>• Theo định luật II Newton áp dụng cho bạn A: $$a_A = \\frac{F_{BA}}{m_A} = \\frac{60}{40} = 1,5\\text{ m/s}^2$$",
        analysis: "Đáp số: $1,5\\text{ m/s}^2$. Bẫy: đề hỏi gia tốc của bạn A nên phải chia cho $m_A = 40\\text{ kg}$, không chia cho $m_B = 50\\text{ kg}$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một thùng hàng có khối lượng $m = 15\\text{ kg}$ đặt trên mặt sàn nằm ngang, hệ số ma sát trượt giữa thùng và sàn là $\\mu = 0,2$. Lấy $g = 10\\text{ m/s}^2$. Cần tác dụng lên thùng hàng một lực đẩy theo phương ngang có độ lớn bằng bao nhiêu niutơn ($\\text{N}$) để thùng chuyển động thẳng nhanh dần đều với gia tốc $a = 1,2\\text{ m/s}^2$?",
      unit: "N",
      answer: 48,
      tolerance: 0.1,
      displayAnswer: "48",
      explanation: {
        summary: "Dữ kiện: $m = 15\\text{ kg}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$, $a = 1,2\\text{ m/s}^2$ trên sàn ngang. Tìm lực đẩy ngang $F$.",
        steps: "• Phản lực của sàn: $N = P = mg = 15 \\cdot 10 = 150\\text{ N}$.<br>• Lực ma sát trượt: $F_{\\text{ms}} = \\mu N = 0,2 \\cdot 150 = 30\\text{ N}$.<br>• Theo định luật II Newton theo phương ngang: $$F - F_{\\text{ms}} = ma \\Rightarrow F = F_{\\text{ms}} + ma = 30 + 15 \\cdot 1,2 = 30 + 18 = 48\\text{ N}$$",
        analysis: "Đáp số: $48\\text{ N}$. Nhớ cộng thêm $F_{\\text{ms}}$ chứ không chỉ lấy $ma = 18\\text{ N}$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một xe máy bắt đầu khởi hành từ trạng thái nghỉ, chuyển động thẳng nhanh dần đều đạt vận tốc $12\\text{ m/s}$ sau thời gian $6\\text{ s}$. Ngay sau đó, xe máy tiếp tục chuyển động thẳng đều với vận tốc $12\\text{ m/s}$ trong thời gian $10\\text{ s}$.<br>a) Tính gia tốc của xe máy trong $6\\text{ s}$ đầu và quãng đường xe đi được trong giai đoạn này.<br>b) Tính tổng quãng đường xe máy đi được và tốc độ trung bình của xe trong suốt $16\\text{ s}$ chuyển động.",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Gia tốc của xe máy trong 6 s đầu",
          unit: "m/s²",
          points: 0.375,
          isBonus: false,
          answer: 2,
          tolerance: 0.05,
          displayAnswer: "2"
        },
        {
          id: "p4-1-a2",
          label: "a) Quãng đường xe đi được trong 6 s đầu",
          unit: "m",
          points: 0.375,
          isBonus: false,
          answer: 36,
          tolerance: 0.2,
          displayAnswer: "36"
        },
        {
          id: "p4-1-b1",
          label: "b) Tổng quãng đường xe đi được trong 16 s",
          unit: "m",
          points: 0.375,
          isBonus: false,
          answer: 156,
          tolerance: 0.5,
          displayAnswer: "156"
        },
        {
          id: "p4-1-b2",
          label: "b) Tốc độ trung bình của xe trong suốt 16 s",
          unit: "m/s",
          points: 0.375,
          isBonus: false,
          answer: 9.75,
          tolerance: 0.05,
          displayAnswer: "9,75"
        }
      ],
      explanation: {
        summary: "Chuyển động 2 giai đoạn liên tiếp: tăng tốc đều ($v_0 = 0 \\to 12\\text{ m/s}$ trong $t_1 = 6\\text{ s}$) và thẳng đều ($v = 12\\text{ m/s}$ trong $t_2 = 10\\text{ s}$).",
        steps: "a) Giai đoạn 1 (tăng tốc đều):<br>• Gia tốc: $$a_1 = \\frac{v - v_0}{t_1} = \\frac{12 - 0}{6} = 2\\text{ m/s}^2$$<br>• Quãng đường trong $6\\text{ s}$ đầu: $$s_1 = v_0 t_1 + \\frac{1}{2}a_1 t_1^2 = 0 + \\frac{1}{2} \\cdot 2 \\cdot 6^2 = 36\\text{ m}$$<br>b) Giai đoạn 2 (thẳng đều trong $t_2 = 10\\text{ s}$):<br>• Quãng đường: $s_2 = v \\cdot t_2 = 12 \\cdot 10 = 120\\text{ m}$.<br>• Tổng quãng đường: $s = s_1 + s_2 = 36 + 120 = 156\\text{ m}$.<br>• Tốc độ trung bình suốt $t = 6 + 10 = 16\\text{ s}$: $$v_{\\text{tb}} = \\frac{s}{t} = \\frac{156}{16} = 9,75\\text{ m/s}$$",
        analysis: "Lưu ý ở ý b): không lấy trung bình cộng $\\dfrac{6 + 12}{2} = 9\\text{ m/s}$ vì hai giai đoạn có thời gian khác nhau ($6\\text{ s}$ và $10\\text{ s}$)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một thùng hàng có khối lượng $m = 12\\text{ kg}$ đặt đứng yên trên mặt sàn nằm ngang. Người ta tác dụng lên thùng một lực kéo $\\vec{F}$ không đổi có độ lớn $F = 60\\text{ N}$, hướng chếch lên trên và hợp với phương ngang một góc $\\alpha = 30^\\circ$ (xem sơ đồ các lực tác dụng như hình vẽ). Biết hệ số ma sát trượt giữa thùng hàng và mặt sàn là $\\mu = 0,15$; lấy $g = 10\\text{ m/s}^2$ và $\\sqrt{3} \\approx 1,73$.<br>a) Tính độ lớn phản lực $N$ của mặt sàn tác dụng lên thùng hàng và độ lớn lực ma sát trượt $F_{\\text{ms}}$.<br>b) Tính gia tốc của thùng hàng và thời gian để thùng đi được quãng đường $s = 40\\text{ m}$ kể từ lúc bắt đầu chuyển động.",
      image: "assets/images/ly10-tsa/de6_tsa20.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Độ lớn phản lực N của mặt sàn",
          unit: "N",
          points: 0.375,
          isBonus: false,
          answer: 90,
          tolerance: 0.2,
          displayAnswer: "90"
        },
        {
          id: "p4-2-a2",
          label: "a) Độ lớn lực ma sát trượt Fms",
          unit: "N",
          points: 0.375,
          isBonus: false,
          answer: 13.5,
          tolerance: 0.1,
          displayAnswer: "13,5"
        },
        {
          id: "p4-2-b1",
          label: "b) Gia tốc của thùng hàng",
          unit: "m/s²",
          points: 0.375,
          isBonus: false,
          answer: 3.2,
          tolerance: 0.05,
          displayAnswer: "3,2"
        },
        {
          id: "p4-2-b2",
          label: "b) Thời gian để thùng đi được 40 m",
          unit: "s",
          points: 0.375,
          isBonus: false,
          answer: 5,
          tolerance: 0.05,
          displayAnswer: "5"
        }
      ],
      explanation: {
        summary: "Kéo thùng hàng bằng lực xiên lên góc $\\alpha = 30^\\circ$: $m = 12\\text{ kg}$, $F = 60\\text{ N}$, $\\mu = 0,15$, $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$.",
        steps: "Chọn hệ trục $Oxy$ ($Ox$ nằm ngang theo chiều chuyển động, $Oy$ thẳng đứng hướng lên). Phương trình định luật II Newton: $\\vec{P} + \\vec{N} + \\vec{F} + \\vec{F}_{\\text{ms}} = m\\vec{a}$.<br>a) Chiếu lên trục $Oy$ ($a_y = 0$): $$N + F\\sin 30^\\circ - P = 0 \\Rightarrow N = mg - F\\sin 30^\\circ = 12\\cdot 10 - 60\\cdot 0,5 = 120 - 30 = 90\\text{ N}$$<br>Độ lớn lực ma sát trượt: $$F_{\\text{ms}} = \\mu N = 0,15 \\cdot 90 = 13,5\\text{ N}$$<br>b) Chiếu lên trục $Ox$: $$F\\cos 30^\\circ - F_{\\text{ms}} = ma$$<br>Với $F\\cos 30^\\circ = 60 \\cdot \\dfrac{\\sqrt{3}}{2} = 30\\sqrt{3} \\approx 30 \\cdot 1,73 = 51,9\\text{ N}$, suy ra: $$a = \\frac{51,9 - 13,5}{12} = \\frac{38,4}{12} = 3,2\\text{ m/s}^2$$<br>Thời gian đi được $s = 40\\text{ m}$ từ trạng thái nghỉ ($v_0 = 0$): $$s = \\frac{1}{2}at^2 \\Rightarrow t = \\sqrt{\\frac{2s}{a}} = \\sqrt{\\frac{2 \\cdot 40}{3,2}} = \\sqrt{25} = 5\\text{ s}$$",
        analysis: "Các số liệu được thiết kế rất đẹp khi thay $\\sqrt{3} \\approx 1,73$ ($a = 3,2\\text{ m/s}^2$ và $t = 5\\text{ s}$). Hãy nhớ luôn chiếu lực lên cả $Ox$ và $Oy$ để tính đúng $N$."
      }
    }
  ]
};
