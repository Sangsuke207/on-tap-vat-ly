window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-08"] = {
  id: "ly10-de-08",
  grade: 10,
  title: "Đề 08 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 6 Đề TSA – Đề số 2",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$ (trừ khi đề bài quy định khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Một vận động viên chạy đúng một vòng khép kín quanh sân vận động dài $400\\text{ m}$ rồi dừng lại tại đúng vạch xuất phát. Độ lớn độ dịch chuyển $d$ và quãng đường đi được $s$ của vận động viên này lần lượt là",
      options: [
        { key: "A", text: "$d = 400\\text{ m}; s = 400\\text{ m}$." },
        { key: "B", text: "$d = 0\\text{ m}; s = 400\\text{ m}$." },
        { key: "C", text: "$d = 400\\text{ m}; s = 0\\text{ m}$." },
        { key: "D", text: "$d = 0\\text{ m}; s = 0\\text{ m}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Phân biệt độ dịch chuyển và quãng đường khi vật chuyển động theo quỹ đạo khép kín.",
        steps: "• Vì vận động viên trở về đúng vạch xuất phát (vị trí cuối trùng vị trí đầu) nên độ lớn độ dịch chuyển $d = 0\\text{ m}$.<br>• Quãng đường đi được bằng độ dài quỹ đạo đã chạy: $s = 400\\text{ m}$.",
        analysis: "Chọn B. Quỹ đạo khép kín luôn có độ dịch chuyển bằng $0$, nhưng quãng đường khác $0$."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một người đi xe đạp trên một đoạn đường thẳng gồm hai chặng liên tiếp: chặng đầu đi được $600\\text{ m}$ trong thời gian $100\\text{ s}$, chặng sau đi tiếp $900\\text{ m}$ trong thời gian $150\\text{ s}$. Tốc độ trung bình của người đó trên cả hai chặng là",
      options: [
        { key: "A", text: "$5\\text{ m/s}$." },
        { key: "B", text: "$6,5\\text{ m/s}$." },
        { key: "C", text: "$6\\text{ m/s}$." },
        { key: "D", text: "$7,5\\text{ m/s}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Dữ kiện: $s_1 = 600\\text{ m}, t_1 = 100\\text{ s}$; $s_2 = 900\\text{ m}, t_2 = 150\\text{ s}$. Tính tốc độ trung bình $v_{\\text{tb}}$.",
        steps: "• Tổng quãng đường: $s = 600 + 900 = 1500\\text{ m}$.<br>• Tổng thời gian: $t = 100 + 150 = 250\\text{ s}$.<br>• Tốc độ trung bình: $$v_{\\text{tb}} = \\frac{s}{t} = \\frac{1500}{250} = 6\\text{ m/s}$$",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một người đi xe đạp dọc theo một đường thẳng được biểu diễn như hình vẽ. Tốc độ của người đi xe đạp trong $40\\text{ s}$ đầu tiên là",
      image: "assets/images/ly10-tsa/de2_tsa3.png",
      options: [
        { key: "A", text: "$5\\text{ m/s}$." },
        { key: "B", text: "$4\\text{ m/s}$." },
        { key: "C", text: "$10\\text{ m/s}$." },
        { key: "D", text: "$8\\text{ m/s}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Đọc tốc độ từ độ dốc của đồ thị độ dịch chuyển – thời gian ($d - t$) trong $40\\text{ s}$ đầu.",
        steps: "Từ đồ thị $d - t$, trong $40\\text{ s}$ đầu tiên (đoạn $OA$), độ dịch chuyển tăng đều từ $0\\text{ m}$ lên $200\\text{ m}$ nên tốc độ là: $$v = \\frac{\\Delta d}{\\Delta t} = \\frac{200 - 0}{40 - 0} = 5\\text{ m/s}$$",
        analysis: "Chọn A. Độ dốc của đồ thị $d - t$ càng lớn thì tốc độ chuyển động càng lớn."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong đồ thị vận tốc – thời gian ($v - t$) của một vật chuyển động thẳng theo chiều dương quy ước, đường biểu diễn là một đoạn thẳng đi lên (xiên góc với trục thời gian $Ot$) cho biết vật đang",
      options: [
        { key: "A", text: "chuyển động thẳng đều." },
        { key: "B", text: "chuyển động thẳng chậm dần đều." },
        { key: "C", text: "đứng yên." },
        { key: "D", text: "chuyển động thẳng nhanh dần đều." }
      ],
      answer: "D",
      explanation: {
        summary: "Nhận dạng loại chuyển động từ dạng đường biểu diễn trên đồ thị $v - t$.",
        steps: "Vật chuyển động theo chiều dương ($v > 0$) và đường $v - t$ là đoạn thẳng xiên đi lên chứng tỏ $v$ tăng đều theo thời gian ($a = \\text{const} > 0$), nên vật đang chuyển động thẳng nhanh dần đều.",
        analysis: "Chọn D. Phân biệt với đồ thị $d - t$: đoạn thẳng xiên đi lên trên đồ thị $d - t$ là thẳng đều, còn trên đồ thị $v - t$ là nhanh dần đều."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Công thức liên hệ giữa vận tốc $v$, vận tốc ban đầu $v_0$, gia tốc $a$ và độ dịch chuyển $d$ trong chuyển động thẳng biến đổi đều là",
      options: [
        { key: "A", text: "$v^2 - v_0^2 = 2ad$." },
        { key: "B", text: "$v - v_0 = 2ad$." },
        { key: "C", text: "$v^2 + v_0^2 = 2ad$." },
        { key: "D", text: "$v^2 - v_0^2 = ad$." }
      ],
      answer: "A",
      explanation: {
        summary: "Công thức độc lập với thời gian trong chuyển động thẳng biến đổi đều.",
        steps: "Từ $v = v_0 + at$ và $d = v_0 t + \\dfrac{1}{2}at^2$, khử thời gian $t$ ta thu được: $$v^2 - v_0^2 = 2ad$$",
        analysis: "Chọn A. Ghi nhớ cả dấu trừ ($v^2 - v_0^2$) và hệ số $2$ ở vế phải ($2ad$)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Chuyển động của vật nào sau đây trong không khí có thể được xem là sự rơi tự do?",
      options: [
        { key: "A", text: "Một chiếc lá khô đang rơi từ trên cây xuống." },
        { key: "B", text: "Một sợi lông chim đang rơi từ tầng hai xuống sân." },
        { key: "C", text: "Một tờ giấy mỏng để phẳng đang rơi xuống sàn." },
        { key: "D", text: "Một viên bi sắt nhỏ được thả rơi từ độ cao $2\\text{ m}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Điều kiện để coi chuyển động rơi trong không khí là sự rơi tự do.",
        steps: "Trong không khí, sự rơi của vật được coi là rơi tự do khi lực cản của không khí rất nhỏ so với trọng lực tác dụng lên vật. Viên bi sắt nhỏ có kích thước gọn, khối lượng riêng lớn nên thỏa mãn điều kiện này.",
        analysis: "Chọn D. Lá khô, lông chim, tờ giấy phẳng đều chịu lực cản không khí rất lớn so với trọng lượng nên không phải rơi tự do."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một quả bóng được ném theo phương ngang từ độ cao $h = 45\\text{ m}$ so với mặt đất. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Thời gian từ lúc ném đến khi quả bóng chạm đất là",
      options: [
        { key: "A", text: "$2\\text{ s}$." },
        { key: "B", text: "$3\\text{ s}$." },
        { key: "C", text: "$4,5\\text{ s}$." },
        { key: "D", text: "$9\\text{ s}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Tính thời gian chạm đất của vật ném ngang từ độ cao $h = 45\\text{ m}$, $g = 10\\text{ m/s}^2$.",
        steps: "Áp dụng công thức thời gian rơi của chuyển động ném ngang: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 45}{10}} = \\sqrt{9} = 3\\text{ s}$$",
        analysis: "Chọn B. Chú ý lấy căn bậc hai để tránh chọn nhầm D ($9\\text{ s}$)."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hai lực đồng quy có độ lớn $F_1 = 9\\text{ N}$ và $F_2 = 12\\text{ N}$ hợp với nhau một góc $90^\\circ$. Độ lớn hợp lực của hai lực này là",
      options: [
        { key: "A", text: "$3\\text{ N}$." },
        { key: "B", text: "$21\\text{ N}$." },
        { key: "C", text: "$15\\text{ N}$." },
        { key: "D", text: "$18\\text{ N}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy vuông góc: $F_1 = 9\\text{ N}$, $F_2 = 12\\text{ N}$, $\\alpha = 90^\\circ$.",
        steps: "Vì hai lực vuông góc nhau nên: $$F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15\\text{ N}$$",
        analysis: "Chọn C. Bộ ba Pythagore $(3, 4, 5) \\times 3 = (9, 12, 15)$."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Đại lượng vật lí nào sau đây đặc trưng cho mức quán tính của một vật?",
      options: [
        { key: "A", text: "Vận tốc." },
        { key: "B", text: "Gia tốc." },
        { key: "C", text: "Trọng lượng." },
        { key: "D", text: "Khối lượng." }
      ],
      answer: "D",
      explanation: {
        summary: "Khái niệm khối lượng trong cơ học Newton.",
        steps: "Khối lượng là đại lượng vô hướng đặc trưng cho mức quán tính của một vật: vật có khối lượng càng lớn thì mức quán tính càng lớn (càng khó thay đổi vận tốc).",
        analysis: "Chọn D. Lưu ý: quán tính phụ thuộc vào khối lượng, KHÔNG phụ thuộc vào vận tốc của vật."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Theo định luật II Newton, đơn vị lực niutơn ($\\text{N}$) được biểu diễn theo các đơn vị cơ bản trong hệ SI là",
      options: [
        { key: "A", text: "$1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$." },
        { key: "B", text: "$1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}$." },
        { key: "C", text: "$1\\text{ N} = 1\\text{ kg/(m}\\cdot\\text{s}^2)$." },
        { key: "D", text: "$1\\text{ N} = 1\\text{ kg}\\cdot\\text{s}^2/\\text{m}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Phân tích thứ nguyên của đơn vị lực niutơn ($\\text{N}$) theo các đơn vị cơ bản SI.",
        steps: "Từ biểu thức độ lớn của định luật II Newton $F = m \\cdot a$, với $m$ đo bằng $\\text{kg}$ và $a$ đo bằng $\\text{m/s}^2$, ta có: $$1\\text{ N} = 1\\text{ kg} \\cdot 1\\text{ m/s}^2 = 1\\text{ kg}\\cdot\\text{m/s}^2$$",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một người dùng tay đẩy vào bức tường thẳng đứng một lực có độ lớn $50\\text{ N}$ theo phương ngang hướng sang phải. Theo định luật III Newton, bức tường tác dụng trở lại tay người đó một lực có",
      options: [
        { key: "A", text: "độ lớn $50\\text{ N}$, phương ngang, hướng sang phải." },
        { key: "B", text: "độ lớn $50\\text{ N}$, phương ngang, hướng sang trái." },
        { key: "C", text: "độ lớn $25\\text{ N}$, phương ngang, hướng sang trái." },
        { key: "D", text: "độ lớn $100\\text{ N}$, phương ngang, hướng sang trái." }
      ],
      answer: "B",
      explanation: {
        summary: "Áp dụng định luật III Newton cho tương tác giữa tay người và bức tường.",
        steps: "Theo định luật III Newton, lực và phản lực cùng giá, cùng độ lớn và ngược chiều ($\\vec{F}_{\\text{tường}\\to\\text{tay}} = -\\vec{F}_{\\text{tay}\\to\\text{tường}}$). Do đó, bức tường tác dụng lên tay một lực có độ lớn $50\\text{ N}$, phương ngang, hướng sang trái.",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Lực ma sát trượt tác dụng lên một vật đang trượt trên mặt phẳng ngang có",
      options: [
        { key: "A", text: "chiều luôn cùng chiều chuyển động của vật." },
        { key: "B", text: "độ lớn không phụ thuộc vào độ lớn áp lực lên mặt tiếp xúc." },
        { key: "C", text: "chiều luôn ngược chiều chuyển động tương đối của vật so với mặt tiếp xúc." },
        { key: "D", text: "phương luôn vuông góc với mặt tiếp xúc." }
      ],
      answer: "C",
      explanation: {
        summary: "Đặc điểm về phương, chiều và độ lớn của lực ma sát trượt.",
        steps: "Lực ma sát trượt có phương song song với mặt tiếp xúc, chiều ngược với chiều chuyển động tương đối của vật so với mặt tiếp xúc và độ lớn $F_{\\text{ms}} = \\mu N$ (tỉ lệ thuận với áp lực $N$).",
        analysis: "Chọn C. Lực vuông góc với mặt tiếp xúc là phản lực pháp tuyến $\\vec{N}$, không phải lực ma sát."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một xe máy đang chạy trên đường thẳng thì người lái xe hãm phanh cho xe chuyển động thẳng chậm dần đều đến khi dừng hẳn. Chọn chiều dương là chiều chuyển động của xe, gốc thời gian $t = 0$ lúc bắt đầu hãm phanh. Kết quả đo vận tốc $v$ của xe theo thời gian $t$ được ghi lại trong bảng sau:",
      tableHtml: '<table class="q-table"><thead><tr><th>Thời gian $t$ (s)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td><strong>Vận tốc $v$ (m/s)</strong></td><td>12</td><td>9</td><td>6</td><td>3</td><td>0</td></tr></tbody></table>',
      statements: [
        {
          key: "a",
          text: "Trong quá trình hãm phanh, vectơ gia tốc $\\vec{a}$ ngược chiều với vectơ vận tốc $\\vec{v}$.",
          answer: true,
          explanation: "Đúng. Trong chuyển động thẳng chậm dần đều, vectơ gia tốc $\\vec{a}$ luôn ngược chiều với vectơ vận tốc $\\vec{v}$ ($a \\cdot v < 0$)."
        },
        {
          key: "b",
          text: "Vận tốc ban đầu của xe máy ngay lúc bắt đầu hãm phanh là $9\\text{ m/s}$.",
          answer: false,
          explanation: "Sai. Từ bảng số liệu, tại thời điểm $t = 0\\text{ s}$ vận tốc ban đầu của xe là $v_0 = 12\\text{ m/s}$ (còn $9\\text{ m/s}$ là vận tốc tại $t = 1\\text{ s}$)."
        },
        {
          key: "c",
          text: "Gia tốc của xe máy trong quá trình hãm phanh là $a = -3\\text{ m/s}^2$.",
          answer: true,
          explanation: "Đúng. $a = \\dfrac{v - v_0}{t} = \\dfrac{0 - 12}{4} = -3\\text{ m/s}^2$ (mỗi giây vận tốc giảm đều $3\\text{ m/s}$)."
        },
        {
          key: "d",
          text: "Quãng đường xe máy đi được từ lúc bắt đầu hãm phanh đến khi dừng hẳn là $24\\text{ m}$.",
          answer: true,
          explanation: "Đúng. Quãng đường phanh là $s = v_0 t + \\dfrac{1}{2}at^2 = 12\\cdot 4 + 0,5\\cdot(-3)\\cdot 4^2 = 48 - 24 = 24\\text{ m}$."
        }
      ],
      explanation: {
        summary: "Phân tích bảng số liệu chuyển động thẳng chậm dần đều của xe máy khi hãm phanh.",
        steps: "• Tại $t = 0\\text{ s}$: $v_0 = 12\\text{ m/s}$. Tại $t = 4\\text{ s}$: $v = 0\\text{ m/s}$.<br>• Gia tốc hãm phanh: $a = \\dfrac{0 - 12}{4} = -3\\text{ m/s}^2$ (trái dấu $v_0$ nên $\\vec{a}$ ngược chiều $\\vec{v}$).<br>• Quãng đường phanh: $$s = v_0 t + \\frac{1}{2}at^2 = 12\\cdot 4 + \\frac{1}{2}(-3)\\cdot 4^2 = 48 - 24 = 24\\text{ m}$$",
        analysis: "Mẹo kiểm tra nhanh ý d): dùng công thức vận tốc trung bình $s = \\dfrac{v_0 + v}{2}\\cdot t = \\dfrac{12 + 0}{2}\\cdot 4 = 24\\text{ m}$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ cùng tác dụng lên một vật tại điểm $O$, có độ lớn lần lượt là $F_1 = 30\\text{ N}$ và $F_2 = 50\\text{ N}$, hợp với nhau một góc $\\alpha = 60^\\circ$ như hình vẽ.",
      image: "assets/images/ly10-tsa/de2_tsa14.png",
      statements: [
        {
          key: "a",
          text: "Hợp lực $\\vec{F}$ của hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ được xác định theo quy tắc hình bình hành.",
          answer: true,
          explanation: "Đúng. Hợp lực của hai lực đồng quy được biểu diễn bởi đường chéo xuất phát từ điểm đồng quy $O$ của hình bình hành tạo bởi hai vectơ thành phần."
        },
        {
          key: "b",
          text: "Khi phân tích một lực $\\vec{F}$ thành hai lực thành phần theo hai phương vuông góc $Ox$ và $Oy$ thì độ lớn mỗi lực thành phần luôn lớn hơn độ lớn của lực $\\vec{F}$.",
          answer: false,
          explanation: "Sai. Khi phân tích vuông góc, $F_x = F\\cos\\theta$ và $F_y = F\\sin\\theta$; vì $|\\cos\\theta| \\le 1$ và $|\\sin\\theta| \\le 1$ nên mỗi thành phần luôn nhỏ hơn hoặc bằng $F$."
        },
        {
          key: "c",
          text: "Khi hai lực $\\vec{F}_1$ và $\\vec{F}_2$ hợp với nhau góc $\\alpha = 60^\\circ$ như hình vẽ thì độ lớn hợp lực của chúng bằng $70\\text{ N}$.",
          answer: true,
          explanation: "Đúng. $F = \\sqrt{30^2 + 50^2 + 2\\cdot 30\\cdot 50\\cdot\\cos 60^\\circ} = \\sqrt{900 + 2500 + 1500} = \\sqrt{4900} = 70\\text{ N}$."
        },
        {
          key: "d",
          text: "Nếu giữ nguyên độ lớn hai lực nhưng tăng góc hợp giữa chúng từ $60^\\circ$ lên $90^\\circ$ thì độ lớn hợp lực tăng lên và bằng $80\\text{ N}$.",
          answer: false,
          explanation: "Sai. Khi góc $\\alpha$ tăng từ $60^\\circ$ lên $90^\\circ$, $\\cos\\alpha$ giảm nên hợp lực GIẢM xuống còn $F' = \\sqrt{30^2 + 50^2} = \\sqrt{3400} \\approx 58,31\\text{ N}$ ($80\\text{ N}$ là trường hợp cùng chiều $\\alpha = 0^\\circ$)."
        }
      ],
      explanation: {
        summary: "Tổng hợp và phân tích lực đồng quy với $F_1 = 30\\text{ N}$, $F_2 = 50\\text{ N}$, $\\alpha = 60^\\circ$.",
        steps: "• Quy tắc hình bình hành: $F = \\sqrt{F_1^2 + F_2^2 + 2F_1 F_2\\cos\\alpha}$.<br>• Với $\\alpha = 60^\\circ$: $F = \\sqrt{900 + 2500 + 1500} = \\sqrt{4900} = 70\\text{ N}$.<br>• Khi $\\alpha$ tăng từ $0^\\circ$ đến $180^\\circ$, $\\cos\\alpha$ giảm dần nên hợp lực $F$ giảm dần; tại $90^\\circ$, $F' = \\sqrt{30^2 + 50^2} \\approx 58,31\\text{ N}$.",
        analysis: "Ghi nhớ quy luật quan trọng: góc giữa hai lực càng LỚN thì độ lớn hợp lực càng NHỎ."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một học sinh đi bộ từ nhà theo hướng Đông một đoạn đường thẳng dài $60\\text{ m}$, sau đó rẽ vuông góc đi theo hướng Bắc thêm $80\\text{ m}$ nữa thì dừng lại. Tính độ lớn độ dịch chuyển của học sinh đó (theo đơn vị $\\text{m}$).",
      unit: "m",
      answer: 100,
      tolerance: 0.1,
      displayAnswer: "100",
      explanation: {
        summary: "Tổng hợp hai độ dịch chuyển vuông góc: $d_1 = 60\\text{ m}$ (Đông) và $d_2 = 80\\text{ m}$ (Bắc).",
        steps: "Do hai đoạn đường vuông góc với nhau, áp dụng định lí Pythagore: $$d = \\sqrt{d_1^2 + d_2^2} = \\sqrt{60^2 + 80^2} = \\sqrt{3600 + 6400} = \\sqrt{10000} = 100\\text{ m}$$",
        analysis: "Đáp số: $100\\text{ m}$. Đừng nhầm với tổng quãng đường $s = 60 + 80 = 140\\text{ m}$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một viên bi được ném theo phương ngang từ độ cao $h = 20\\text{ m}$ so với mặt đất với vận tốc ban đầu $v_0 = 12\\text{ m/s}$. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Tính tầm xa của viên bi (theo đơn vị $\\text{m}$).",
      unit: "m",
      answer: 24,
      tolerance: 0.1,
      displayAnswer: "24",
      explanation: {
        summary: "Vật ném ngang từ $h = 20\\text{ m}$ với $v_0 = 12\\text{ m/s}$, $g = 10\\text{ m/s}^2$. Tính tầm xa $L$.",
        steps: "• Thời gian rơi: $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2 \\cdot 20}{10}} = 2\\text{ s}$.<br>• Tầm xa theo phương ngang: $$L = v_0 \\cdot t = 12 \\cdot 2 = 24\\text{ m}$$",
        analysis: "Đáp số: $24\\text{ m}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một đèn trang trí có khối lượng $m = 1,6\\text{ kg}$ được treo đứng yên vào trần nhà bằng hai sợi dây nhẹ, không dãn, đối xứng nhau và mỗi dây hợp với phương ngang một góc $30^\\circ$. Lấy $g = 10\\text{ m/s}^2$. Tính độ lớn lực căng của mỗi sợi dây (theo đơn vị $\\text{N}$).",
      unit: "N",
      answer: 16,
      tolerance: 0.1,
      displayAnswer: "16",
      explanation: {
        summary: "Cân bằng ba lực đồng quy: đèn $m = 1,6\\text{ kg}$ treo bằng 2 dây đối xứng, mỗi dây hợp với phương ngang góc $30^\\circ$.",
        steps: "• Trọng lượng của đèn: $P = mg = 1,6 \\cdot 10 = 16\\text{ N}$.<br>• Do hai dây đối xứng nên $T_1 = T_2 = T$. Chiếu điều kiện cân bằng lên phương thẳng đứng: $$2 T \\sin 30^\\circ = P \\Rightarrow 2 \\cdot T \\cdot 0,5 = 16 \\Rightarrow T = 16\\text{ N}$$",
        analysis: "Đáp số: $16\\text{ N}$. Lưu ý đọc kỹ góc $30^\\circ$ hợp với phương NGANG (nên hình chiếu thẳng đứng dùng $\\sin 30^\\circ$, không phải $\\cos 30^\\circ$)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một thùng hàng có khối lượng $m = 10\\text{ kg}$ đang nằm yên trên sàn nằm ngang. Tác dụng lên thùng lực kéo $F = 35\\text{ N}$ theo phương nằm ngang làm thùng trượt trên sàn. Biết hệ số ma sát trượt giữa thùng và sàn là $\\mu = 0,2$; lấy $g = 10\\text{ m/s}^2$. Tính độ lớn gia tốc của thùng hàng (theo đơn vị $\\text{m/s}^2$).",
      unit: "m/s²",
      answer: 1.5,
      tolerance: 0.05,
      displayAnswer: "1,5",
      explanation: {
        summary: "Dữ kiện: $m = 10\\text{ kg}$, $F = 35\\text{ N}$ ngang, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$. Tính độ lớn gia tốc $a$.",
        steps: "• Áp lực của sàn lên thùng: $N = P = mg = 10 \\cdot 10 = 100\\text{ N}$.<br>• Lực ma sát trượt: $F_{\\text{ms}} = \\mu N = 0,2 \\cdot 100 = 20\\text{ N}$.<br>• Theo định luật II Newton theo phương ngang: $$F - F_{\\text{ms}} = ma \\Rightarrow a = \\frac{35 - 20}{10} = 1,5\\text{ m/s}^2$$",
        analysis: "Đáp số: $1,5\\text{ m/s}^2$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một ô tô đang chạy trên đường thẳng với vận tốc $18\\text{ m/s}$ thì người lái xe hãm phanh, xe chuyển động thẳng chậm dần đều và dừng hẳn sau $6\\text{ s}$. Chọn chiều dương là chiều chuyển động của ô tô.<br>a) Tính gia tốc của ô tô trong quá trình hãm phanh và vận tốc của ô tô sau $4\\text{ s}$ kể từ lúc bắt đầu hãm phanh.<br>b) Tính quãng đường ô tô đi được từ lúc bắt đầu hãm phanh cho đến khi dừng hẳn.",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Gia tốc của ô tô trong quá trình hãm phanh",
          unit: "m/s²",
          points: 0.5,
          isBonus: false,
          answer: -3,
          tolerance: 0.05,
          displayAnswer: "-3"
        },
        {
          id: "p4-1-a2",
          label: "a) Vận tốc của ô tô sau 4 s hãm phanh",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 6,
          tolerance: 0.1,
          displayAnswer: "6"
        },
        {
          id: "p4-1-b1",
          label: "b) Quãng đường ô tô đi được cho đến khi dừng hẳn",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 54,
          tolerance: 0.2,
          displayAnswer: "54"
        }
      ],
      explanation: {
        summary: "Chuyển động thẳng chậm dần đều: $v_0 = 18\\text{ m/s}$, dừng hẳn ($v = 0$) sau $t = 6\\text{ s}$, chiều dương là chiều chuyển động.",
        steps: "a) Tính gia tốc và vận tốc sau $t_1 = 4\\text{ s}$:<br>• Gia tốc của ô tô: $$a = \\frac{v - v_0}{t} = \\frac{0 - 18}{6} = -3\\text{ m/s}^2$$<br>• Vận tốc sau $t_1 = 4\\text{ s}$: $$v_1 = v_0 + a \\cdot t_1 = 18 + (-3)\\cdot 4 = 6\\text{ m/s}$$<br>b) Quãng đường đi được cho đến khi dừng hẳn:<br>$$s = v_0 t + \\frac{1}{2}at^2 = 18\\cdot 6 + \\frac{1}{2}(-3)\\cdot 6^2 = 108 - 54 = 54\\text{ m}$$<br>(Hoặc dùng $v^2 - v_0^2 = 2as \\Rightarrow s = \\dfrac{0 - 18^2}{2\\cdot(-3)} = 54\\text{ m}$.)",
        analysis: "Lưu ý dấu âm của gia tốc $a = -3\\text{ m/s}^2$ vì đề đã quy ước chiều dương là chiều chuyển động và hỏi 'gia tốc' (giá trị đại số)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một thùng hàng khối lượng $m = 10\\text{ kg}$ đang nằm yên trên mặt sàn nằm ngang. Người ta kéo thùng hàng bằng một lực $\\vec{F}$ có độ lớn $F = 40\\text{ N}$ hợp với phương ngang một góc $\\alpha = 30^\\circ$ hướng lên như sơ đồ hình vẽ. Biết hệ số ma sát trượt giữa thùng hàng và mặt sàn là $\\mu = 0,2$. Lấy $g = 10\\text{ m/s}^2$ và $\\sqrt{3} \\approx 1,73$.<br>a) Tính độ lớn phản lực $N$ của mặt sàn lên thùng hàng và độ lớn lực ma sát trượt $F_{\\text{ms}}$ tác dụng lên thùng hàng.<br>b) Tính độ lớn gia tốc của thùng hàng và vận tốc của thùng hàng sau $5\\text{ s}$ kể từ lúc bắt đầu kéo.",
      image: "assets/images/ly10-tsa/de2_tsa20.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Độ lớn phản lực N của mặt sàn",
          unit: "N",
          points: 0.375,
          isBonus: false,
          answer: 80,
          tolerance: 0.2,
          displayAnswer: "80"
        },
        {
          id: "p4-2-a2",
          label: "a) Độ lớn lực ma sát trượt Fms",
          unit: "N",
          points: 0.375,
          isBonus: false,
          answer: 16,
          tolerance: 0.1,
          displayAnswer: "16"
        },
        {
          id: "p4-2-b1",
          label: "b) Độ lớn gia tốc của thùng hàng",
          unit: "m/s²",
          points: 0.375,
          isBonus: false,
          answer: 1.86,
          tolerance: 0.02,
          displayAnswer: "1,86"
        },
        {
          id: "p4-2-b2",
          label: "b) Vận tốc của thùng hàng sau 5 s",
          unit: "m/s",
          points: 0.375,
          isBonus: false,
          answer: 9.3,
          tolerance: 0.05,
          displayAnswer: "9,3"
        }
      ],
      explanation: {
        summary: "Kéo thùng hàng trên sàn ngang bằng lực xiên lên góc $\\alpha = 30^\\circ$: $m = 10\\text{ kg}$, $F = 40\\text{ N}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$.",
        steps: "Chọn hệ trục tọa độ $Oxy$ ($Ox$ theo chiều chuyển động, $Oy$ hướng thẳng đứng lên trên). Phương trình định luật II Newton: $\\vec{P} + \\vec{N} + \\vec{F} + \\vec{F}_{\\text{ms}} = m\\vec{a}$.<br>a) Chiếu lên trục $Oy$ ($a_y = 0$): $$N + F\\sin 30^\\circ - P = 0 \\Rightarrow N = mg - F\\sin 30^\\circ = 10\\cdot 10 - 40\\cdot 0,5 = 100 - 20 = 80\\text{ N}$$<br>Độ lớn lực ma sát trượt: $$F_{\\text{ms}} = \\mu N = 0,2 \\cdot 80 = 16\\text{ N}$$<br>b) Chiếu lên trục $Ox$: $$F\\cos 30^\\circ - F_{\\text{ms}} = ma$$<br>Với $F\\cos 30^\\circ = 40\\cdot\\dfrac{\\sqrt{3}}{2} = 20\\sqrt{3} \\approx 20 \\cdot 1,73 = 34,6\\text{ N}$, suy ra: $$a = \\frac{34,6 - 16}{10} = \\frac{18,6}{10} = 1,86\\text{ m/s}^2$$<br>Vận tốc của thùng hàng sau $t = 5\\text{ s}$ (với $v_0 = 0$): $$v = v_0 + a \\cdot t = 0 + 1,86 \\cdot 5 = 9,3\\text{ m/s}$$",
        analysis: "Lực kéo xiên lên vừa kéo vật đi theo $Ox$ (thành phần $F\\cos 30^\\circ$) vừa giảm áp lực lên sàn (thành phần $F\\sin 30^\\circ$), giúp giảm lực ma sát từ $20\\text{ N}$ xuống còn $16\\text{ N}$."
      }
    }
  ]
};
