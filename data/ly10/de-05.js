window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-05"] = {
  id: "ly10-de-05",
  grade: 10,
  title: "Đề 05 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 6 Đề TSA – Đề số 4",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$ (trừ khi đề bài quy định khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Khi so sánh giữa quãng đường đi được và độ dịch chuyển của một vật chuyển động, phát biểu nào sau đây là đúng?",
      options: [
        { key: "A", text: "Độ dịch chuyển là đại lượng vectơ cho biết độ dài và hướng của sự thay đổi vị trí, còn quãng đường là đại lượng vô hướng không âm." },
        { key: "B", text: "Quãng đường đi được có thể nhận giá trị âm, còn độ dịch chuyển luôn dương." },
        { key: "C", text: "Độ lớn độ dịch chuyển luôn lớn hơn quãng đường đi được trong mọi chuyển động." },
        { key: "D", text: "Quãng đường đi được và độ dịch chuyển luôn có giá trị bằng nhau khi vật đi theo đường cong." }
      ],
      answer: "A",
      explanation: {
        summary: "Phân biệt bản chất giữa hai đại lượng động học cơ bản: độ dịch chuyển $\\vec{d}$ và quãng đường đi được $s$.",
        steps: "• Độ dịch chuyển $\\vec{d}$ là đại lượng vectơ, nối từ vị trí đầu đến vị trí cuối, cho biết cả độ dài và hướng thay đổi vị trí (hình chiếu $d$ có thể dương, âm hoặc bằng $0$).<br>• Quãng đường $s$ là độ dài quỹ đạo vật đi được, luôn là đại lượng vô hướng không âm ($s \\ge 0$).",
        analysis: "Chọn A. Lưu ý bẫy: luôn có $|\\vec{d}| \\le s$; dấu bằng chỉ xảy ra khi vật chuyển động thẳng và không đổi chiều."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Trong hệ đơn vị đo lường quốc tế (SI), đơn vị của vận tốc trung bình và công thức tính độ lớn vận tốc trung bình trong chuyển động thẳng theo một chiều xác định là",
      options: [
        { key: "A", text: "$\\text{m/s}^2$ và $v = \\Delta d \\cdot \\Delta t$." },
        { key: "B", text: "$\\text{m/s}$ và $v = \\dfrac{\\Delta d}{\\Delta t}$." },
        { key: "C", text: "$\\text{km/h}$ và $v = \\dfrac{\\Delta t}{\\Delta d}$." },
        { key: "D", text: "$\\text{m/s}$ và $v = \\dfrac{\\Delta t}{\\Delta d}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Xác định công thức định nghĩa vận tốc trung bình và đơn vị chuẩn trong hệ SI.",
        steps: "• Vận tốc trung bình bằng thương số giữa độ dịch chuyển $\\Delta d$ và khoảng thời gian thực hiện độ dịch chuyển đó $\\Delta t$: $$v = \\frac{\\Delta d}{\\Delta t}$$<br>• Trong hệ SI, $\\Delta d$ đo bằng mét ($\\text{m}$), $\\Delta t$ đo bằng giây ($\\text{s}$), nên đơn vị của vận tốc là $\\text{m/s}$.",
        analysis: "Chọn B. Đừng nhầm với $\\text{m/s}^2$ (đơn vị gia tốc) hoặc đảo ngược tử – mẫu thành $\\Delta t / \\Delta d$."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Hình vẽ bên dưới là đồ thị độ dịch chuyển – thời gian ($d - t$) của một người đi bộ trên một đoạn đường thẳng. Vận tốc của người đó trong $40\\text{ s}$ đầu tiên và trạng thái chuyển động của người đó trong khoảng thời gian từ $t = 40\\text{ s}$ đến $t = 60\\text{ s}$ lần lượt là",
      image: "assets/images/ly10-tsa/de4_tsa3.png",
      options: [
        { key: "A", text: "$2\\text{ m/s}$ và chuyển động thẳng đều." },
        { key: "B", text: "$3\\text{ m/s}$ và chuyển động thẳng đều." },
        { key: "C", text: "$3\\text{ m/s}$ và đứng yên." },
        { key: "D", text: "$4\\text{ m/s}$ và đứng yên." }
      ],
      answer: "C",
      explanation: {
        summary: "Đọc đồ thị độ dịch chuyển – thời gian ($d - t$): độ dốc của đồ thị chính là vận tốc.",
        steps: "• Trong $40\\text{ s}$ đầu (từ $t_1 = 0\\text{ s}$ đến $t_2 = 40\\text{ s}$), độ dịch chuyển tăng đều từ $0\\text{ m}$ đến $120\\text{ m}$: $$v = \\frac{\\Delta d}{\\Delta t} = \\frac{120 - 0}{40 - 0} = 3\\text{ m/s}$$<br>• Từ $t = 40\\text{ s}$ đến $t = 60\\text{ s}$, đồ thị là đoạn thẳng nằm ngang tại $d = 120\\text{ m}$ (vị trí không đổi theo thời gian) nên người đó đứng yên.",
        analysis: "Chọn C. Bẫy kinh điển: đoạn nằm ngang trên đồ thị $d - t$ là ĐỨNG YÊN, còn trên đồ thị $v - t$ mới là chuyển động thẳng đều."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Một chất điểm chuyển động thẳng biến đổi đều có vận tốc $v$ và gia tốc $a$. Chất điểm đang chuyển động thẳng chậm dần đều khi",
      options: [
        { key: "A", text: "$a > 0$ và $v > 0$." },
        { key: "B", text: "$a < 0$ và $v < 0$." },
        { key: "C", text: "$a \\cdot v > 0$." },
        { key: "D", text: "$a \\cdot v < 0$." }
      ],
      answer: "D",
      explanation: {
        summary: "Điều kiện dấu của vận tốc $v$ và gia tốc $a$ trong chuyển động thẳng chậm dần đều.",
        steps: "• Trong chuyển động thẳng chậm dần đều, vectơ gia tốc $\\vec{a}$ ngược chiều với vectơ vận tốc $\\vec{v}$.<br>• Chiếu lên trục tọa độ, $a$ và $v$ luôn trái dấu nhau, nghĩa là tích đại số $a \\cdot v < 0$.",
        analysis: "Chọn D. Lưu ý: $a < 0$ chưa chắc đã chậm dần đều — nếu đồng thời $v < 0$ thì $a \\cdot v > 0$, vật đang nhanh dần đều theo chiều âm."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một ô tô đang chạy trên đường thẳng với vận tốc $8\\text{ m/s}$ thì tăng tốc chuyển động thẳng nhanh dần đều với gia tốc $1,5\\text{ m/s}^2$. Sau $6\\text{ s}$ kể từ lúc bắt đầu tăng tốc, vận tốc của ô tô là",
      options: [
        { key: "A", text: "$17\\text{ m/s}$." },
        { key: "B", text: "$14\\text{ m/s}$." },
        { key: "C", text: "$20\\text{ m/s}$." },
        { key: "D", text: "$15,5\\text{ m/s}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Dữ kiện: $v_0 = 8\\text{ m/s}$, $a = 1,5\\text{ m/s}^2$ (nhanh dần đều nên cùng dấu $v_0$), $t = 6\\text{ s}$. Tính $v$.",
        steps: "Áp dụng công thức vận tốc trong chuyển động thẳng biến đổi đều: $$v = v_0 + a \\cdot t = 8 + 1,5 \\cdot 6 = 8 + 9 = 17\\text{ m/s}$$",
        analysis: "Chọn A. Cần kiểm tra đơn vị đã thống nhất về $\\text{m/s}$ và $\\text{s}$ trước khi thay số."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Phát biểu nào sau đây là đúng khi nói về sự rơi tự do của các vật tại cùng một nơi trên Trái Đất?",
      options: [
        { key: "A", text: "Vật có khối lượng càng lớn thì rơi tự do với gia tốc càng lớn." },
        { key: "B", text: "Mọi vật đều rơi thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống dưới với cùng một gia tốc $g$." },
        { key: "C", text: "Sự rơi tự do là chuyển động thẳng đều theo phương thẳng đứng." },
        { key: "D", text: "Quãng đường đi được trong sự rơi tự do tỉ lệ thuận với thời gian rơi." }
      ],
      answer: "B",
      explanation: {
        summary: "Đặc điểm cơ bản của chuyển động rơi tự do (bỏ qua sức cản không khí).",
        steps: "• Rơi tự do là chuyển động thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống dưới.<br>• Tại cùng một nơi trên Trái Đất, mọi vật rơi tự do với cùng gia tốc $g$, không phụ thuộc vào khối lượng của vật.<br>• Quãng đường rơi $h = \\dfrac{1}{2}gt^2$ tỉ lệ thuận với bình phương thời gian rơi.",
        analysis: "Chọn B. Các phương án A, C, D đều sai về bản chất: $g$ độc lập với $m$, rơi tự do không phải thẳng đều, và $h \\propto t^2$ chứ không phải $h \\propto t$."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một viên bi được ném theo phương nằm ngang từ độ cao $h = 20\\text{ m}$ so với mặt đất với vận tốc ban đầu $v_0 = 10\\text{ m/s}$. Bỏ qua sức cản của không khí và lấy $g = 10\\text{ m/s}^2$. Tầm xa của viên bi khi chạm đất là",
      options: [
        { key: "A", text: "$10\\text{ m}$." },
        { key: "B", text: "$15\\text{ m}$." },
        { key: "C", text: "$20\\text{ m}$." },
        { key: "D", text: "$40\\text{ m}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Bài toán chuyển động ném ngang với $h = 20\\text{ m}$, $v_0 = 10\\text{ m/s}$, $g = 10\\text{ m/s}^2$. Tìm tầm xa $L$.",
        steps: "• Thời gian rơi của viên bi: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 20}{10}} = \\sqrt{4} = 2\\text{ s}$$<br>• Tầm xa theo phương ngang: $$L = v_0 \\cdot t = 10 \\cdot 2 = 20\\text{ m}$$",
        analysis: "Chọn C. Tầm xa phụ thuộc đồng thời vào vận tốc ném $v_0$ và thời gian rơi $t = \\sqrt{2h/g}$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Một chất điểm chịu tác dụng đồng thời của hai lực $\\vec{F}_1$ và $\\vec{F}_2$. Chất điểm ở trạng thái cân bằng khi hai lực này",
      options: [
        { key: "A", text: "cùng giá, cùng độ lớn và cùng chiều." },
        { key: "B", text: "có giá vuông góc với nhau và cùng độ lớn." },
        { key: "C", text: "cùng chiều nhưng khác độ lớn." },
        { key: "D", text: "cùng giá, cùng độ lớn và ngược chiều." }
      ],
      answer: "D",
      explanation: {
        summary: "Điều kiện cân bằng của chất điểm dưới tác dụng của hai lực đồng quy.",
        steps: "• Điều kiện cân bằng: hợp lực tác dụng lên chất điểm bằng vectơ không: $$\\vec{F}_1 + \\vec{F}_2 = \\vec{0} \\Rightarrow \\vec{F}_1 = -\\vec{F}_2$$<br>• Điều này tương đương hai lực cùng giá, cùng độ lớn và ngược chiều nhau.",
        analysis: "Chọn D. Chú ý: hai lực cân bằng phải cùng đặt vào MỘT vật."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Hai lực đồng quy có giá vuông góc với nhau và có độ lớn lần lượt là $F_1 = 12\\text{ N}$ và $F_2 = 16\\text{ N}$. Độ lớn hợp lực của hai lực này bằng",
      options: [
        { key: "A", text: "$20\\text{ N}$." },
        { key: "B", text: "$28\\text{ N}$." },
        { key: "C", text: "$4\\text{ N}$." },
        { key: "D", text: "$14\\text{ N}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy vuông góc: $F_1 = 12\\text{ N}$, $F_2 = 16\\text{ N}$, $\\alpha = 90^\\circ$.",
        steps: "Vì $\\vec{F}_1 \\perp \\vec{F}_2$ ($\\cos 90^\\circ = 0$), áp dụng định lí Pythagore: $$F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{12^2 + 16^2} = \\sqrt{144 + 256} = \\sqrt{400} = 20\\text{ N}$$",
        analysis: "Chọn A. Nhận diện nhanh bộ ba Pythagore $(3, 4, 5) \\times 4 = (12, 16, 20)$ giúp tính nhẩm chính xác."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Khi đầu búa bị lỏng khỏi cán, người thợ thường dựng thẳng đứng chiếc búa rồi gõ mạnh đuôi cán búa xuống nền cứng để đầu búa chặt lại vào cán. Cách làm này ứng dụng hiện tượng nào sau đây?",
      options: [
        { key: "A", text: "Lực hấp dẫn giữa đầu búa và Trái Đất tăng đột ngột." },
        { key: "B", text: "Quán tính của đầu búa khiến nó tiếp tục chuyển động xuống dưới khi cán búa dừng lại đột ngột." },
        { key: "C", text: "Lực ma sát giữa cán búa và không khí đẩy đầu búa xuống." },
        { key: "D", text: "Phản lực của nền cứng tác dụng trực tiếp lên đầu búa hướng xuống dưới." }
      ],
      answer: "B",
      explanation: {
        summary: "Giải thích hiện tượng thực tế dựa trên quán tính (Định luật I Newton).",
        steps: "• Ban đầu cả cán búa và đầu búa cùng chuyển động hướng xuống dưới.<br>• Khi đuôi cán chạm nền cứng, cán búa dừng lại đột ngột; còn đầu búa do có quán tính nên vẫn tiếp tục chuyển động xuống dưới theo vận tốc cũ và cắm chặt vào cán.",
        analysis: "Chọn B. Mọi vật đều có xu hướng bảo toàn vận tốc (cả hướng và độ lớn) khi không có lực cản tức thời làm nó dừng theo."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một chiếc đèn chùm có khối lượng $m = 2\\text{ kg}$ được treo đứng yên vào trần nhà bằng một sợi dây mảnh không dãn. Lấy gia tốc trọng trường $g = 10\\text{ m/s}^2$. Độ lớn lực căng của sợi dây là",
      options: [
        { key: "A", text: "$2\\text{ N}$." },
        { key: "B", text: "$10\\text{ N}$." },
        { key: "C", text: "$20\\text{ N}$." },
        { key: "D", text: "$40\\text{ N}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Vật khối lượng $m = 2\\text{ kg}$ treo đứng yên cân bằng trên một sợi dây thẳng đứng, $g = 10\\text{ m/s}^2$.",
        steps: "• Đèn đứng yên nên trọng lực $\\vec{P}$ và lực căng dây $\\vec{T}$ cân bằng nhau: $$\\vec{T} + \\vec{P} = \\vec{0} \\Rightarrow T = P = m \\cdot g = 2 \\cdot 10 = 20\\text{ N}$$",
        analysis: "Chọn C. Lực căng dây lúc này bằng đúng trọng lượng của vật treo."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một khối gỗ có khối lượng $5\\text{ kg}$ đang trượt trên mặt sàn nằm ngang. Biết hệ số ma sát trượt giữa khối gỗ và mặt sàn là $\\mu = 0,2$ và lấy $g = 10\\text{ m/s}^2$. Độ lớn lực ma sát trượt tác dụng lên khối gỗ là",
      options: [
        { key: "A", text: "$1\\text{ N}$." },
        { key: "B", text: "$5\\text{ N}$." },
        { key: "C", text: "$25\\text{ N}$." },
        { key: "D", text: "$10\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Tính độ lớn lực ma sát trượt trên mặt phẳng ngang với $m = 5\\text{ kg}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$.",
        steps: "• Trên mặt sàn nằm ngang (không có lực xiên theo phương thẳng đứng), áp lực $N = P = m \\cdot g = 5 \\cdot 10 = 50\\text{ N}$.<br>• Độ lớn lực ma sát trượt: $$F_{\\text{ms}} = \\mu \\cdot N = 0,2 \\cdot 50 = 10\\text{ N}$$",
        analysis: "Chọn D. Nhớ nhân với $g = 10\\text{ m/s}^2$ để ra trọng lượng $P = 50\\text{ N}$, tránh lỗi quên $g$ ra $0,2 \\times 5 = 1\\text{ N}$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Đồ thị vận tốc – thời gian ($v - t$) của một chiếc xe buýt chạy trên một đoạn đường thẳng từ trạm A đến trạm B gồm 3 giai đoạn (1), (2), (3) được biểu diễn như hình vẽ dưới đây.",
      image: "assets/images/ly10-tsa/de4_tsa13.png",
      statements: [
        {
          key: "a",
          text: "Trong khoảng thời gian từ $t = 10\\text{ s}$ đến $t = 30\\text{ s}$, xe buýt chuyển động thẳng đều với vận tốc $15\\text{ m/s}$.",
          answer: true,
          explanation: "Đúng. Ở giai đoạn (2) từ $t = 10\\text{ s}$ đến $t = 30\\text{ s}$, đồ thị $v - t$ là đoạn thẳng nằm ngang tại $v = 15\\text{ m/s}$ nên vận tốc không đổi, xe chuyển động thẳng đều."
        },
        {
          key: "b",
          text: "Gia tốc của xe buýt trong giai đoạn (1) ($10\\text{ s}$ đầu tiên) có độ lớn bằng $1,5\\text{ m/s}^2$.",
          answer: true,
          explanation: "Đúng. Trong $10\\text{ s}$ đầu tiên, vận tốc tăng đều từ $0$ lên $15\\text{ m/s}$ nên $a_1 = \\dfrac{15 - 0}{10 - 0} = 1,5\\text{ m/s}^2$."
        },
        {
          key: "c",
          text: "Trong giai đoạn (3) (từ $t = 30\\text{ s}$ đến $t = 40\\text{ s}$), xe buýt chuyển động ngược chiều dương với gia tốc $1,5\\text{ m/s}^2$.",
          answer: false,
          explanation: "Sai. Trong giai đoạn (3), đồ thị vẫn nằm phía trên trục $Ot$ ($v > 0$, giảm từ $15\\text{ m/s}$ về $0$) nên xe vẫn chuyển động theo chiều dương (chậm dần đều) với gia tốc $a_3 = \\dfrac{0 - 15}{40 - 30} = -1,5\\text{ m/s}^2$."
        },
        {
          key: "d",
          text: "Tổng quãng đường xe buýt đi được trong suốt $40\\text{ s}$ là $450\\text{ m}$.",
          answer: true,
          explanation: "Đúng. Quãng đường bằng diện tích hình thang giới hạn bởi đồ thị $v - t$ và trục thời gian: $s = \\dfrac{(40 + 20) \\cdot 15}{2} = 450\\text{ m}$."
        }
      ],
      explanation: {
        summary: "Phân tích đồ thị $v - t$ gồm 3 giai đoạn: tăng tốc đều ($0 \\to 10\\text{ s}$), chạy thẳng đều ($10 \\to 30\\text{ s}$) và hãm phanh chậm dần đều ($30 \\to 40\\text{ s}$).",
        steps: "• Giai đoạn (1): $a_1 = \\dfrac{15 - 0}{10} = 1,5\\text{ m/s}^2$; $s_1 = \\dfrac{1}{2} \\cdot 10 \\cdot 15 = 75\\text{ m}$.<br>• Giai đoạn (2): $v = 15\\text{ m/s}$ không đổi trong $20\\text{ s}$; $s_2 = 15 \\cdot 20 = 300\\text{ m}$.<br>• Giai đoạn (3): $v > 0$ giảm về $0$ nên xe đi chậm dần đều theo chiều dương, $a_3 = \\dfrac{0 - 15}{10} = -1,5\\text{ m/s}^2$; $s_3 = \\dfrac{1}{2} \\cdot 10 \\cdot 15 = 75\\text{ m}$.<br>• Tổng quãng đường: $s = s_1 + s_2 + s_3 = 75 + 300 + 75 = 450\\text{ m}$.",
        analysis: "Bẫy hay gặp ở ý c): đường đồ thị $v - t$ đi xuống chỉ có nghĩa là vận tốc giảm (gia tốc âm), KHÔNG có nghĩa là vật quay ngược chiều chuyển động chừng nào $v$ vẫn dương."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Xét các nhận định và tình huống thực tế sau đây liên quan đến lực ma sát trượt và ba định luật Newton:",
      statements: [
        {
          key: "a",
          text: "Lực ma sát trượt luôn xuất hiện ở mặt tiếp xúc giữa hai vật và có chiều ngược với chiều chuyển động trượt của vật so với bề mặt tiếp xúc.",
          answer: true,
          explanation: "Đúng. Đây là đặc điểm về điểm đặt, phương và chiều của lực ma sát trượt."
        },
        {
          key: "b",
          text: "Theo định luật III Newton, khi cầu thủ dùng chân đá vào quả bóng, lực của chân tác dụng lên bóng và lực của bóng tác dụng ngược lại chân là hai lực cân bằng.",
          answer: false,
          explanation: "Sai. Đó là cặp lực và phản lực (trực đối) đặt vào hai vật khác nhau (bóng và chân), không phải hai lực cân bằng (phải đặt vào cùng một vật)."
        },
        {
          key: "c",
          text: "Nếu một vật đang trượt trên mặt sàn nằm ngang và đột nhiên tất cả các lực tác dụng lên nó cân bằng nhau thì vật sẽ dừng lại ngay lập tức.",
          answer: false,
          explanation: "Sai. Theo định luật I Newton, khi hợp lực bằng không thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều chứ không dừng lại."
        },
        {
          key: "d",
          text: "Một thùng hàng khối lượng $20\\text{ kg}$ trượt thẳng đều trên sàn nằm ngang dưới tác dụng của lực đẩy ngang có độ lớn $50\\text{ N}$ (lấy $g = 10\\text{ m/s}^2$). Hệ số ma sát trượt giữa thùng hàng và mặt sàn là $0,25$.",
          answer: true,
          explanation: "Đúng. Trượt thẳng đều nên $F_{\\text{ms}} = F = 50\\text{ N}$; áp lực $N = P = m\\cdot g = 20 \\cdot 10 = 200\\text{ N} \\Rightarrow \\mu = \\dfrac{F_{\\text{ms}}}{N} = \\dfrac{50}{200} = 0,25$."
        }
      ],
      explanation: {
        summary: "Kiểm tra hiểu biết sâu về lực ma sát trượt và ba định luật Newton.",
        steps: "• Ý a): Đúng định nghĩa lực ma sát trượt.<br>• Ý b): Cặp lực – phản lực luôn đặt vào 2 vật khác nhau nên không bao giờ triệt tiêu hay cân bằng nhau.<br>• Ý c): Hợp lực $\\vec{F}_{\\text{hl}} = \\vec{0} \\Rightarrow \\vec{a} = \\vec{0} \\Rightarrow \\vec{v} = \\text{const}$ (chuyển động thẳng đều).<br>• Ý d): $N = mg = 200\\text{ N}$, $F_{\\text{ms}} = F = 50\\text{ N} \\Rightarrow \\mu = \\dfrac{50}{200} = 0,25$.",
        analysis: "Hai lỗi nhận thức phổ biến nhất chương Động lực học: nhầm cặp lực – phản lực với hai lực cân bằng (ý b) và nghĩ rằng không có hợp lực thì vật sẽ dừng lại (ý c)."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một vận động viên chạy bộ trên một đoạn đường thẳng gồm hai chặng liên tiếp: chặng đầu chạy được $420\\text{ m}$ trong thời gian $60\\text{ s}$, chặng sau chạy tiếp $630\\text{ m}$ trong thời gian $90\\text{ s}$. Tính tốc độ trung bình của vận động viên trên cả đoạn đường (đơn vị: $\\text{m/s}$).",
      unit: "m/s",
      answer: 7,
      tolerance: 0.05,
      displayAnswer: "7",
      explanation: {
        summary: "Dữ kiện: $s_1 = 420\\text{ m}, t_1 = 60\\text{ s}$; $s_2 = 630\\text{ m}, t_2 = 90\\text{ s}$. Tính tốc độ trung bình $v_{\\text{tb}}$.",
        steps: "• Tổng quãng đường đi được: $s = s_1 + s_2 = 420 + 630 = 1050\\text{ m}$.<br>• Tổng thời gian chuyển động: $t = t_1 + t_2 = 60 + 90 = 150\\text{ s}$.<br>• Tốc độ trung bình trên cả đoạn đường: $$v_{\\text{tb}} = \\frac{s}{t} = \\frac{1050}{150} = 7\\text{ m/s}$$",
        analysis: "Đáp số: $7\\text{ m/s}$. Luôn dùng công thức tổng quãng đường chia tổng thời gian, không tự ý lấy trung bình cộng tốc độ từng chặng."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Thả một hòn sỏi rơi tự do không vận tốc ban đầu từ độ cao $125\\text{ m}$ so với mặt đất tại nơi có gia tốc trọng trường $g = 10\\text{ m/s}^2$. Tính thời gian kể từ lúc thả đến khi hòn sỏi chạm đất (đơn vị: $\\text{s}$).",
      unit: "s",
      answer: 5,
      tolerance: 0.05,
      displayAnswer: "5",
      explanation: {
        summary: "Vật rơi tự do từ độ cao $h = 125\\text{ m}$ với $g = 10\\text{ m/s}^2$. Tính thời gian rơi $t$.",
        steps: "Áp dụng công thức quãng đường rơi tự do $h = \\dfrac{1}{2}gt^2$: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 125}{10}} = \\sqrt{25} = 5\\text{ s}$$",
        analysis: "Đáp số: $5\\text{ s}$. Nhớ có hệ số $2$ ở tử số khi rút $t$ từ $h = \\dfrac{1}{2}gt^2$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một vật đang đứng yên trên mặt phẳng nằm ngang nhẵn (bỏ qua ma sát). Tác dụng lên vật một lực kéo nằm ngang không đổi có độ lớn $12\\text{ N}$ thì sau $4\\text{ s}$ vật đạt vận tốc $6\\text{ m/s}$. Tính khối lượng của vật (đơn vị: $\\text{kg}$).",
      unit: "kg",
      answer: 8,
      tolerance: 0.05,
      displayAnswer: "8",
      explanation: {
        summary: "Dữ kiện: $v_0 = 0$, $F = 12\\text{ N}$ (không ma sát), sau $t = 4\\text{ s}$ đạt $v = 6\\text{ m/s}$. Tìm khối lượng $m$.",
        steps: "• Gia tốc của vật: $$a = \\frac{v - v_0}{t} = \\frac{6 - 0}{4} = 1,5\\text{ m/s}^2$$<br>• Theo định luật II Newton ($F = m \\cdot a$): $$m = \\frac{F}{a} = \\frac{12}{1,5} = 8\\text{ kg}$$",
        analysis: "Đáp số: $8\\text{ kg}$. Bài toán kết hợp công thức động học tìm $a$ và định luật II Newton tìm $m$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một thùng gỗ khối lượng $15\\text{ kg}$ đặt trên sàn nhà nằm ngang. Biết hệ số ma sát trượt giữa thùng gỗ và mặt sàn là $\\mu = 0,24$ và lấy $g = 10\\text{ m/s}^2$. Tính độ lớn lực kéo theo phương ngang cần thiết để duy trì cho thùng gỗ chuyển động thẳng đều trên sàn (đơn vị: $\\text{N}$).",
      unit: "N",
      answer: 36,
      tolerance: 0.1,
      displayAnswer: "36",
      explanation: {
        summary: "Dữ kiện: $m = 15\\text{ kg}$, $\\mu = 0,24$, $g = 10\\text{ m/s}^2$, chuyển động thẳng đều trên sàn ngang. Tìm $F$.",
        steps: "• Phản lực pháp tuyến của sàn lên thùng gỗ: $$N = P = m \\cdot g = 15 \\cdot 10 = 150\\text{ N}$$<br>• Để thùng chuyển động thẳng đều theo phương ngang thì hợp lực bằng không, nên lực kéo cân bằng với lực ma sát trượt: $$F = F_{\\text{ms}} = \\mu \\cdot N = 0,24 \\cdot 150 = 36\\text{ N}$$",
        analysis: "Đáp số: $36\\text{ N}$. Chú ý cụm từ 'chuyển động thẳng đều' đồng nghĩa với $a = 0 \\Rightarrow F = F_{\\text{ms}}$."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một đoàn tàu bắt đầu rời ga (từ trạng thái đứng yên) chuyển động thẳng nhanh dần đều. Sau $10\\text{ s}$, đoàn tàu đạt vận tốc $15\\text{ m/s}$.<br>a) Tính gia tốc của đoàn tàu và quãng đường tàu đi được trong $10\\text{ s}$ đầu tiên.<br>b) Giả sử đoàn tàu tiếp tục giữ nguyên gia tốc trên, tính quãng đường tàu đi được trong $5\\text{ s}$ tiếp theo (từ $t = 10\\text{ s}$ đến $t = 15\\text{ s}$).",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Gia tốc của đoàn tàu",
          unit: "m/s²",
          points: 0.5,
          isBonus: false,
          answer: 1.5,
          tolerance: 0.02,
          displayAnswer: "1,5"
        },
        {
          id: "p4-1-a2",
          label: "a) Quãng đường tàu đi được trong 10 s đầu tiên",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 75,
          tolerance: 0.2,
          displayAnswer: "75"
        },
        {
          id: "p4-1-b1",
          label: "b) Quãng đường tàu đi được trong 5 s tiếp theo",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 93.75,
          tolerance: 0.1,
          displayAnswer: "93,75"
        }
      ],
      explanation: {
        summary: "Chuyển động thẳng nhanh dần đều từ trạng thái nghỉ ($v_0 = 0$), sau $t_1 = 10\\text{ s}$ đạt $v_1 = 15\\text{ m/s}$.",
        steps: "a) Chọn chiều dương là chiều chuyển động của đoàn tàu:<br>• Gia tốc của đoàn tàu: $$a = \\frac{v_1 - v_0}{t_1} = \\frac{15 - 0}{10} = 1,5\\text{ m/s}^2$$<br>• Quãng đường trong $10\\text{ s}$ đầu: $$s_1 = v_0 t_1 + \\frac{1}{2} a t_1^2 = 0 + \\frac{1}{2} \\cdot 1,5 \\cdot 10^2 = 75\\text{ m}$$<br>b) Quãng đường trong $5\\text{ s}$ tiếp theo (từ $t = 10\\text{ s}$ đến $t = 15\\text{ s}$):<br>• Cách 1: $s_{15} = \\dfrac{1}{2} \\cdot 1,5 \\cdot 15^2 = 168,75\\text{ m} \\Rightarrow \\Delta s = s_{15} - s_1 = 168,75 - 75 = 93,75\\text{ m}$.<br>• Cách 2: Tại $t = 10\\text{ s}$ tàu có $v_1 = 15\\text{ m/s}$, nên trong $\\Delta t = 5\\text{ s}$ tiếp theo: $$\\Delta s = v_1 \\Delta t + \\frac{1}{2} a (\\Delta t)^2 = 15 \\cdot 5 + \\frac{1}{2} \\cdot 1,5 \\cdot 5^2 = 75 + 18,75 = 93,75\\text{ m}$$",
        analysis: "Bẫy phổ biến ở ý b): nhiều bạn thay nhầm $s = \\dfrac{1}{2}a \\cdot 5^2 = 18,75\\text{ m}$ vì quên rằng tại $t = 10\\text{ s}$ tàu đã có vận tốc đầu $v_1 = 15\\text{ m/s}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một hành khách kéo một chiếc vali có khối lượng $m = 10\\text{ kg}$ trượt trên mặt sàn sân bay nằm ngang bằng một lực kéo không đổi $F = 40\\text{ N}$ hợp với phương ngang một góc $\\alpha = 60^\\circ$ hướng lên trên như sơ đồ hình vẽ. Biết hệ số ma sát trượt giữa vali và mặt sàn là $\\mu = 0,2$. Lấy $g = 10\\text{ m/s}^2$ và $\\sqrt{3} \\approx 1,73$.<br>a) Tính độ lớn phản lực pháp tuyến $N$ của mặt sàn tác dụng lên vali và độ lớn lực ma sát trượt $F_{\\text{ms}}$.<br>b) Tính gia tốc của vali và quãng đường vali đi được sau $4\\text{ s}$ kể từ lúc bắt đầu chuyển động từ trạng thái đứng yên.",
      image: "assets/images/ly10-tsa/de4_tsa20.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Độ lớn phản lực pháp tuyến N",
          unit: "N",
          points: 0.375,
          isBonus: false,
          answer: 65.4,
          tolerance: 0.2,
          displayAnswer: "65,4"
        },
        {
          id: "p4-2-a2",
          label: "a) Độ lớn lực ma sát trượt Fms",
          unit: "N",
          points: 0.375,
          isBonus: false,
          answer: 13.08,
          tolerance: 0.1,
          displayAnswer: "13,08"
        },
        {
          id: "p4-2-b1",
          label: "b) Gia tốc của vali (làm tròn 2–3 chữ số thập phân)",
          unit: "m/s²",
          points: 0.375,
          isBonus: false,
          answer: 0.692,
          tolerance: 0.02,
          displayAnswer: "0,692 (hoặc 0,69)"
        },
        {
          id: "p4-2-b2",
          label: "b) Quãng đường vali đi được sau 4 s",
          unit: "m",
          points: 0.375,
          isBonus: false,
          answer: 5.54,
          tolerance: 0.05,
          displayAnswer: "5,54"
        }
      ],
      explanation: {
        summary: "Bài toán động lực học kéo vật bằng lực xiên lên góc $\\alpha = 60^\\circ$: $m = 10\\text{ kg}$, $F = 40\\text{ N}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$, $\\sqrt{3} \\approx 1,73$.",
        steps: "Chọn hệ trục tọa độ $Oxy$ ($Ox$ nằm ngang theo chiều chuyển động, $Oy$ thẳng đứng hướng lên). Các lực tác dụng lên vali gồm: $\\vec{P}, \\vec{N}, \\vec{F}, \\vec{F}_{\\text{ms}}$.<br>Phương trình định luật II Newton: $\\vec{P} + \\vec{N} + \\vec{F} + \\vec{F}_{\\text{ms}} = m\\vec{a}$.<br>a) Chiếu lên trục $Oy$ ($a_y = 0$): $$N + F\\sin 60^\\circ - P = 0 \\Rightarrow N = mg - F\\frac{\\sqrt{3}}{2} = 10\\cdot 10 - 40\\cdot\\frac{1,73}{2} = 100 - 34,6 = 65,4\\text{ N}$$<br>Độ lớn lực ma sát trượt: $$F_{\\text{ms}} = \\mu N = 0,2 \\cdot 65,4 = 13,08\\text{ N}$$<br>b) Chiếu lên trục $Ox$: $$F\\cos 60^\\circ - F_{\\text{ms}} = ma \\Rightarrow a = \\frac{40 \\cdot 0,5 - 13,08}{10} = \\frac{6,92}{10} = 0,692\\text{ m/s}^2 \\approx 0,69\\text{ m/s}^2$$<br>Quãng đường vali đi được sau $t = 4\\text{ s}$ từ trạng thái nghỉ ($v_0 = 0$): $$s = \\frac{1}{2} a t^2 = \\frac{1}{2} \\cdot 0,692 \\cdot 4^2 = 5,536\\text{ m} \\approx 5,54\\text{ m}$$",
        analysis: "Bẫy kinh điển: vì lực kéo hướng xiên lên nên thành phần $F\\sin\\alpha$ đỡ bớt một phần trọng lượng, làm phản lực $N = P - F\\sin\\alpha < P$. Nếu lấy nhầm $N = P = 100\\text{ N}$ sẽ sai toàn bộ bài toán."
      }
    }
  ]
};
