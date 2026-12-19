window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-11"] = {
  id: "ly10-de-11",
  grade: 10,
  title: "Đề 11 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Vừa – Đề số 1",
  durationMinutes: 45,
  constantsNote: "Bỏ qua sức cản của không khí trong các bài toán rơi tự do và ném ngang; lấy $g = 10\\text{ m/s}^2$ nếu đề không ghi khác.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Một vận động viên chạy trọn một vòng quanh sân vận động hình elip có chu vi $400\\text{ m}$, xuất phát và kết thúc tại cùng một vạch đích. Quãng đường $s$ và độ lớn độ dịch chuyển $d$ của vận động viên lần lượt là",
      options: [
        { key: "A", text: "$s = 400\\text{ m}$; $d = 400\\text{ m}$." },
        { key: "B", text: "$s = 0\\text{ m}$; $d = 400\\text{ m}$." },
        { key: "C", text: "$s = 400\\text{ m}$; $d = 0\\text{ m}$." },
        { key: "D", text: "$s = 200\\text{ m}$; $d = 200\\text{ m}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Quãng đường là tổng độ dài quỹ đạo đã chạy ($400\\text{ m}$), còn độ dịch chuyển chỉ phụ thuộc điểm đầu và điểm cuối.",
        steps: "Vận động viên chạy trọn một vòng chu vi $400\\text{ m}$ nên $s = 400\\text{ m}$.<br/>Do điểm kết thúc trùng với điểm xuất phát nên độ lớn độ dịch chuyển $d = 0\\text{ m}$.",
        analysis: "Chọn <strong>C</strong>. Mọi chuyển động theo quỹ đạo kín (quay về đúng điểm xuất phát) đều có độ dịch chuyển bằng $0$."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một ô tô khách đi thẳng không đổi chiều từ tỉnh $A$ đến tỉnh $B$: trong $2\\text{ giờ}$ đầu xe chạy với tốc độ trung bình $65\\text{ km/h}$, nghỉ giải lao $30\\text{ phút}$ ở trạm dừng chân, rồi chạy tiếp $1{,}5\\text{ giờ}$ cuối với tốc độ trung bình $60\\text{ km/h}$. Tốc độ trung bình của ô tô trên toàn bộ hành trình từ $A$ đến $B$ là",
      options: [
        { key: "A", text: "$62{,}5\\text{ km/h}$." },
        { key: "B", text: "$55{,}0\\text{ km/h}$." },
        { key: "C", text: "$62{,}9\\text{ km/h}$." },
        { key: "D", text: "$50{,}0\\text{ km/h}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Tốc độ trung bình trên toàn bộ hành trình bằng tổng quãng đường chia cho tổng thời gian (phải tính cả thời gian nghỉ giải lao $30\\text{ phút} = 0{,}5\\text{ h}$).",
        steps: "Quãng đường đi được: $s = s_1 + s_2 = 65 \\cdot 2 + 60 \\cdot 1{,}5 = 130 + 90 = 220\\text{ km}$.<br/>Tổng thời gian toàn hành trình: $t = 2 + 0{,}5 + 1{,}5 = 4\\text{ h}$.<br/>Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{220}{4} = 55{,}0\\text{ km/h}$.",
        analysis: "Chọn <strong>B</strong>. Bẫy C ($62{,}9\\text{ km/h}$) xảy ra nếu quên cộng $0{,}5\\text{ h}$ nghỉ giải lao vào tổng thời gian ($220 / 3{,}5 \\approx 62{,}9$)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Hai xe đồ chơi A và B cùng chuyển động thẳng dọc theo trục $Ox$ có đồ thị độ dịch chuyển – thời gian ($d - t$) như hình vẽ. Kết luận nào sau đây đúng?",
      image: "assets/images/ly10-vua/image1.png",
      options: [
        { key: "A", text: "Tại thời điểm $t = 3\\text{ s}$, hai xe A và B có cùng vận tốc là $30\\text{ m/s}$." },
        { key: "B", text: "Hai xe chuyển động cùng chiều nhau và xe A đi nhanh hơn xe B." },
        { key: "C", text: "Tại thời điểm $t = 3\\text{ s}$, hai xe gặp nhau tại vị trí cách gốc $O$ một đoạn $30\\text{ m}$." },
        { key: "D", text: "Tốc độ của xe B lớn gấp đôi tốc độ của xe A." }
      ],
      answer: "C",
      explanation: {
        summary: "Giao điểm của hai đường biểu diễn trên đồ thị $d - t$ cho biết thời điểm và vị trí hai vật gặp nhau.",
        steps: "Từ đồ thị $d - t$:<br/>- Hai đường thẳng cắt nhau tại điểm $(t = 3\\text{ s}; d = 30\\text{ m})$ $\\Rightarrow$ hai xe gặp nhau lúc $t = 3\\text{ s}$ tại vị trí cách gốc $O$ một đoạn $30\\text{ m}$.<br/>- Vận tốc xe A: $v_A = \\frac{60 - 0}{6} = +10\\text{ m/s}$ (đi theo chiều dương).<br/>- Vận tốc xe B: $v_B = \\frac{15 - 45}{6} = -5\\text{ m/s}$ (đi ngược chiều dương, tốc độ bằng một nửa xe A).",
        analysis: "Chọn <strong>C</strong>. Đừng nhầm giao điểm trên đồ thị $d-t$ là 'cùng vận tốc' (chỉ đúng trên đồ thị $v-t$)."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Đơn vị của gia tốc trong hệ đơn vị đo lường quốc tế SI là",
      options: [
        { key: "A", text: "$\\text{m/s}$." },
        { key: "B", text: "$\\text{km/h}$." },
        { key: "C", text: "$\\text{m}\\cdot\\text{s}^2$." },
        { key: "D", text: "$\\text{m/s}^2$." }
      ],
      answer: "D",
      explanation: {
        summary: "Gia tốc đặc trưng cho độ biến thiên vận tốc trong một đơn vị thời gian: $a = \\frac{\\Delta v}{\\Delta t}$.",
        steps: "Trong hệ SI, đơn vị vận tốc là $\\text{m/s}$, đơn vị thời gian là $\\text{s}$, nên đơn vị gia tốc là $\\frac{\\text{m/s}}{\\text{s}} = \\text{m/s}^2$.",
        analysis: "Chọn <strong>D</strong>. Cẩn thận phân biệt với $\\text{m/s}$ (vận tốc) và $\\text{m}\\cdot\\text{s}^2$ (sai thứ nguyên)."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Đồ thị vận tốc – thời gian ($v - t$) của một vật rơi tự do (chọn chiều dương hướng thẳng đứng xuống dưới, gốc thời gian lúc bắt đầu thả) là",
      options: [
        { key: "A", text: "một đường thẳng đi qua gốc tọa độ có hệ số góc dương." },
        { key: "B", text: "một đường thẳng song song với trục thời gian $Ot$." },
        { key: "C", text: "một nhánh parabol đi qua gốc tọa độ." },
        { key: "D", text: "một đường hypebol nằm ở góc phần tư thứ nhất." }
      ],
      answer: "A",
      explanation: {
        summary: "Vật rơi tự do có $v_0 = 0$ và gia tốc không đổi $g > 0$ (theo chiều dương hướng xuống), nên phương trình vận tốc là $v = gt$.",
        steps: "Hàm bậc nhất $v = gt$ (với $g > 0$) có đồ thị là một đường thẳng đi qua gốc tọa độ $O(0, 0)$ và đi lên (hệ số góc dương bằng $g$).",
        analysis: "Chọn <strong>A</strong>. Đừng nhầm với đồ thị độ dịch chuyển – thời gian $d = \\frac{1}{2}gt^2$ có dạng nhánh parabol (phương án C)."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Từ cùng một độ cao $h$ so với mặt sàn nằm ngang, tại cùng một thời điểm, viên bi A (khối lượng $m$) được thả rơi tự do còn viên bi B (khối lượng $2m$) được ném theo phương ngang với tốc độ $v_0 = 8\\text{ m/s}$. Bỏ qua sức cản của không khí. Nhận xét nào sau đây đúng?",
      options: [
        { key: "A", text: "Viên bi A chạm sàn trước vì đi theo đường thẳng ngắn hơn." },
        { key: "B", text: "Viên bi B chạm sàn trước vì có khối lượng lớn gấp đôi bi A." },
        { key: "C", text: "Hai viên bi A và B chạm sàn cùng một lúc." },
        { key: "D", text: "Viên bi B chạm sàn muộn gấp đôi thời gian rơi của viên bi A." }
      ],
      answer: "C",
      explanation: {
        summary: "Chuyển động thành phần theo phương thẳng đứng của vật ném ngang hoàn toàn giống chuyển động rơi tự do và không phụ thuộc vào khối lượng hay vận tốc ném ngang $v_0$.",
        steps: "Thời gian chạm sàn của cả hai viên bi đều bằng $t = \\sqrt{\\frac{2h}{g}}$. Do thả/ném đồng thời từ cùng độ cao $h$ nên hai viên bi chạm sàn cùng một lúc.",
        analysis: "Chọn <strong>C</strong>. Quỹ đạo của bi B dài hơn nhưng tốc độ lớn hơn, còn chuyển động hạ độ cao theo phương thẳng đứng của hai bi là hoàn toàn đồng bộ."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Cho hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ hợp với nhau một góc $\\alpha$. Công thức tổng quát xác định độ lớn hợp lực $F$ của hai lực đó là",
      options: [
        { key: "A", text: "$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha}$." },
        { key: "B", text: "$F = \\sqrt{F_1^2 + F_2^2 - 2F_1F_2\\cos\\alpha}$." },
        { key: "C", text: "$F = \\sqrt{F_1^2 + F_2^2 + F_1F_2\\cos\\alpha}$." },
        { key: "D", text: "$F = F_1 + F_2$." }
      ],
      answer: "A",
      explanation: {
        summary: "Theo quy tắc hình bình hành, độ lớn đường chéo hợp lực của hai vectơ $\\vec{F}_1, \\vec{F}_2$ hợp nhau góc $\\alpha$ được tính bằng hệ quả định lý cosin.",
        steps: "$\\vec{F} = \\vec{F}_1 + \\vec{F}_2 \\Rightarrow F^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha \\Rightarrow F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha}$.",
        analysis: "Chọn <strong>A</strong>. Nhớ dấu cộng ($+2F_1F_2\\cos\\alpha$) vì góc đối diện đường chéo hình bình hành là $(180^\\circ - \\alpha)$ và $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hành khách đang đứng trên xe buýt bỗng bị nghiêng người nhào về phía trước. Hiện tượng này xảy ra khi xe buýt",
      options: [
        { key: "A", text: "đột ngột tăng tốc." },
        { key: "B", text: "đột ngột phanh gấp." },
        { key: "C", text: "chạy thẳng đều." },
        { key: "D", text: "rẽ gấp sang bên phải." }
      ],
      answer: "B",
      explanation: {
        summary: "Do quán tính, cơ thể hành khách có xu hướng giữ nguyên vận tốc chuyển động đang có khi vận tốc của sàn xe thay đổi đột ngột.",
        steps: "Khi xe buýt đột ngột phanh gấp, bàn chân tiếp xúc với sàn xe giảm tốc độ theo xe, còn phần thân trên do quán tính vẫn tiếp tục lao về phía trước với vận tốc cũ nên hành khách bị nhào về phía trước.",
        analysis: "Chọn <strong>B</strong>. Ngược lại, khi xe đột ngột tăng tốc thì hành khách sẽ bị ngả người về phía sau."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Một vật có khối lượng $m$ không đổi chịu tác dụng của hợp lực $\\vec{F}$ thì thu được gia tốc $\\vec{a}$. Biểu thức dạng vectơ của định luật II Newton là",
      options: [
        { key: "A", text: "$\\vec{F} = -m\\vec{a}$." },
        { key: "B", text: "$\\vec{a} = m\\vec{F}$." },
        { key: "C", text: "$\\vec{a} = \\frac{\\vec{F}}{m}$." },
        { key: "D", text: "$m = \\frac{\\vec{F}}{\\vec{a}}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Định luật II Newton: gia tốc của một vật cùng hướng với lực tác dụng lên vật, độ lớn tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật.",
        steps: "Biểu thức vectơ chuẩn: $\\vec{a} = \\frac{\\vec{F}}{m}$ (hay $\\vec{F} = m\\vec{a}$).",
        analysis: "Chọn <strong>C</strong>. Lưu ý phương án D sai về mặt toán học vì không có phép chia hai vectơ."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Khi dùng búa đóng một chiếc đinh sắt vào tấm gỗ, lực do đầu búa tác dụng lên mũ đinh và phản lực do mũ đinh tác dụng ngược lại đầu búa là hai lực",
      options: [
        { key: "A", text: "cùng chiều, cùng độ lớn." },
        { key: "B", text: "trực đối (cùng giá, ngược chiều, cùng độ lớn), đặt vào hai vật khác nhau." },
        { key: "C", text: "cân bằng nhau vì cùng tác dụng vào chiếc đinh." },
        { key: "D", text: "có độ lớn khác nhau vì búa nặng hơn đinh rất nhiều." }
      ],
      answer: "B",
      explanation: {
        summary: "Đây là một cặp lực – phản lực tương tác giữa đầu búa và mũ đinh theo định luật III Newton.",
        steps: "Hai lực này cùng giá, ngược chiều, cùng độ lớn (hai lực trực đối) nhưng một lực đặt vào mũ đinh và lực kia đặt vào đầu búa (hai vật khác nhau).",
        analysis: "Chọn <strong>B</strong>. Không bị đánh lừa bởi khối lượng búa lớn hơn đinh (D) hay nhầm là hai lực cân bằng (C)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một học sinh xách một xô nước đứng yên bằng cách tác dụng vào quai xô một lực kéo thẳng đứng hướng lên có độ lớn $65\\text{ N}$. Theo định luật III Newton, lực do quai xô tác dụng ngược lại vào bàn tay học sinh có",
      options: [
        { key: "A", text: "độ lớn $65\\text{ N}$, phương thẳng đứng, chiều hướng xuống dưới." },
        { key: "B", text: "độ lớn $65\\text{ N}$, phương thẳng đứng, chiều hướng lên trên." },
        { key: "C", text: "độ lớn nhỏ hơn $65\\text{ N}$ vì xô đang đứng yên." },
        { key: "D", text: "độ lớn lớn hơn $65\\text{ N}$ vì bàn tay phải giữ chặt quai xô." }
      ],
      answer: "A",
      explanation: {
        summary: "Theo định luật III Newton, lực tay kéo quai xô và lực quai xô kéo ngược lại bàn tay luôn cùng giá, cùng độ lớn và ngược chiều nhau.",
        steps: "Vì lực của tay tác dụng lên quai xô hướng thẳng đứng lên trên với độ lớn $65\\text{ N}$, nên phản lực của quai xô tác dụng lên tay có phương thẳng đứng, chiều hướng xuống dưới và độ lớn đúng bằng $65\\text{ N}$.",
        analysis: "Chọn <strong>A</strong>. Chính lực hướng xuống $65\\text{ N}$ này làm bàn tay ta cảm thấy bị kéo căng xuống dưới khi xách xô nước."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Khi một vật đang trượt trên một mặt bàn cố định nằm ngang, vectơ lực ma sát trượt do mặt bàn tác dụng lên vật luôn có chiều",
      options: [
        { key: "A", text: "ngược chiều với vectơ vận tốc của vật." },
        { key: "B", text: "ngược chiều với vectơ gia tốc của vật." },
        { key: "C", text: "cùng chiều với vectơ vận tốc của vật." },
        { key: "D", text: "vuông góc với mặt bàn hướng từ dưới lên." }
      ],
      answer: "A",
      explanation: {
        summary: "Lực ma sát trượt xuất hiện ở mặt tiếp xúc để cản trở chuyển động trượt tương đối giữa hai bề mặt.",
        steps: "Vì mặt bàn cố định nên vận tốc tương đối của vật đối với mặt bàn chính là vận tốc $\\vec{v}$ của vật. Do đó $\\vec{F}_{\\text{mst}}$ luôn ngược chiều với vectơ vận tốc $\\vec{v}$ của vật.",
        analysis: "Chọn <strong>A</strong>. Đừng nhầm với B: nếu vật đang trượt chậm dần đều thì $\\vec{a}$ ngược chiều $\\vec{v}$, khi đó $\\vec{F}_{\\text{mst}}$ lại cùng chiều $\\vec{a}$ chứ không ngược chiều $\\vec{a}$."
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một thiết bị bay không người lái (drone) cứu hộ đang bay ngang ổn định với tốc độ $v_0$ thì thả nhẹ một túi thuốc sơ cứu xuống bãi đất trống phẳng ngang bên dưới. Biết thời gian từ lúc thả đến khi túi thuốc chạm đất là $4\\text{ s}$ và tầm bay xa theo phương ngang của túi thuốc là $60\\text{ m}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        { key: "a", text: "Đối với người quan sát đứng yên trên mặt đất, quỹ đạo rơi của túi thuốc là một nhánh parabol.", answer: true },
        { key: "b", text: "Độ cao của drone so với mặt đất tại thời điểm thả túi thuốc là $80\\text{ m}$.", answer: true },
        { key: "c", text: "Tốc độ bay ngang $v_0$ của drone lúc thả túi thuốc bằng $15\\text{ m/s}$.", answer: true },
        { key: "d", text: "Ngay trước khi chạm đất, túi thuốc có tốc độ bằng $55\\text{ m/s}$.", answer: false }
      ],
      explanation: {
        summary: "Túi thuốc thả từ drone đang bay ngang thực hiện chuyển động ném ngang với $t = 4\\text{ s}$, tầm xa $L = 60\\text{ m}$.",
        steps: "a) <strong>Đúng</strong>: Phương trình quỹ đạo ném ngang có dạng $y = \\frac{g}{2v_0^2}x^2$, là một nhánh parabol.<br/>b) <strong>Đúng</strong>: Độ cao lúc thả $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot 4^2 = 80\\text{ m}$.<br/>c) <strong>Đúng</strong>: Từ $L = v_0 t \\Rightarrow v_0 = \\frac{L}{t} = \\frac{60}{4} = 15\\text{ m/s}$.<br/>d) <strong>Sai</strong>: Ngay trước khi chạm đất, $v_x = 15\\text{ m/s}$ và $v_y = gt = 10 \\cdot 4 = 40\\text{ m/s}$. Vì $\\vec{v}_x \\perp \\vec{v}_y$ nên tốc độ tổng hợp là $v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{15^2 + 40^2} = \\sqrt{1825} \\approx 42{,}7\\text{ m/s} \\ne 55\\text{ m/s}$.",
        analysis: "Bẫy ở ý d): cộng đại số $v_x + v_y = 15 + 40 = 55\\text{ m/s}$ thay vì tổng hợp hai thành phần vận tốc vuông góc theo Pythagore."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ cùng tác dụng vào một vật nhỏ có độ lớn lần lượt là $F_1 = 15\\text{ N}$ và $F_2 = 20\\text{ N}$.",
      statements: [
        { key: "a", text: "Phân tích lực là phép thay thế một lực bằng hai hay nhiều lực thành phần có tác dụng giống hệt như lực đó.", answer: true },
        { key: "b", text: "Khi $\\vec{F}_1$ và $\\vec{F}_2$ cùng phương, cùng chiều thì hợp lực có độ lớn cực đại bằng $35\\text{ N}$.", answer: true },
        { key: "c", text: "Khi $\\vec{F}_1$ và $\\vec{F}_2$ cùng phương, ngược chiều thì hợp lực có độ lớn bằng $0\\text{ N}$.", answer: false },
        { key: "d", text: "Khi góc hợp bởi $\\vec{F}_1$ và $\\vec{F}_2$ thay đổi từ $0^\\circ$ đến $180^\\circ$, có đúng một giá trị góc $\\alpha$ để hợp lực có độ lớn bằng $25\\text{ N}$, đó là $\\alpha = 90^\\circ$.", answer: true }
      ],
      explanation: {
        summary: "Xét miền giá trị và quy tắc tổng hợp hai lực đồng quy $F_1 = 15\\text{ N}$, $F_2 = 20\\text{ N}$.",
        steps: "a) <strong>Đúng</strong>: Đúng định nghĩa sách giáo khoa về phép phân tích lực.<br/>b) <strong>Đúng</strong>: Khi $\\alpha = 0^\\circ$, $F_{\\max} = F_1 + F_2 = 15 + 20 = 35\\text{ N}$.<br/>c) <strong>Sai</strong>: Khi $\\alpha = 180^\\circ$, $F_{\\min} = |F_1 - F_2| = |15 - 20| = 5\\text{ N}$ (chỉ bằng $0$ khi $F_1 = F_2$).<br/>d) <strong>Đúng</strong>: Từ $F^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha \\Rightarrow 25^2 = 15^2 + 20^2 + 2 \\cdot 15 \\cdot 20 \\cos\\alpha \\Rightarrow 625 = 625 + 600\\cos\\alpha \\Rightarrow \\cos\\alpha = 0$. Trên đoạn $[0^\\circ, 180^\\circ]$, hàm $\\cos\\alpha$ giảm nghiêm ngặt nên có duy nhất $\\alpha = 90^\\circ$.",
        analysis: "Nhớ bất đẳng thức hợp lực $|F_1 - F_2| \\le F \\le F_1 + F_2$ và tính đơn điệu của $\\cos\\alpha$ trong $[0^\\circ, 180^\\circ]$."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một ô tô đang chạy thẳng theo chiều dương với vận tốc $22\\text{ m/s}$ thì giảm ga chuyển động thẳng chậm dần đều. Sau $8\\text{ s}$, vận tốc của ô tô giảm còn $10\\text{ m/s}$. Gia tốc của ô tô trong khoảng thời gian đó bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "$\\text{m/s}^2$",
      answer: -1.5,
      displayAnswer: "-1,5",
      tolerance: 0.05,
      explanation: {
        summary: "Ô tô đi theo chiều dương và chuyển động chậm dần đều nên gia tốc $a$ phải mang giá trị âm.",
        steps: "Áp dụng công thức $a = \\frac{v - v_0}{t} = \\frac{10 - 22}{8} = \\frac{-12}{8} = -1{,}5\\text{ m/s}^2$.",
        analysis: "Đáp số: <strong>-1,5</strong>. Đề hỏi 'gia tốc' (giá trị đại số, không phải 'độ lớn gia tốc') nên bắt buộc phải có dấu trừ."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một xe tải khi chở đầy hàng có tổng khối lượng xe và hàng là $7{,}5\\text{ tấn}$, khởi hành với gia tốc $0{,}4\\text{ m/s}^2$. Khi dỡ hết hàng xuống, xe tải không hàng khởi hành với gia tốc $0{,}6\\text{ m/s}^2$. Biết hợp lực phát động trong hai trường hợp có độ lớn bằng nhau. Khối lượng hàng hóa trên xe bằng bao nhiêu tấn?",
      unit: "$\\text{tấn}$",
      answer: 2.5,
      displayAnswer: "2,5",
      tolerance: 0.05,
      explanation: {
        summary: "Hợp lực phát động $F$ như nhau trong hai trường hợp: $F = m_{\\text{tổng}} a_1 = m_{\\text{xe}} a_2$.",
        steps: "Khối lượng xe không hàng: $m_{\\text{xe}} = m_{\\text{tổng}} \\cdot \\frac{a_1}{a_2} = 7{,}5 \\cdot \\frac{0{,}4}{0{,}6} = 5{,}0\\text{ tấn}$.<br/>Khối lượng hàng hóa trên xe: $m_{\\text{hàng}} = m_{\\text{tổng}} - m_{\\text{xe}} = 7{,}5 - 5{,}0 = 2{,}5\\text{ tấn}$.",
        analysis: "Đáp số: <strong>2,5</strong>. Đọc kỹ câu hỏi để tránh dừng ở $5{,}0\\text{ tấn}$ (đó là khối lượng vỏ xe, không phải khối lượng hàng hóa)."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Treo một túi trái cây vào móc của một lực kế lò xo cầm tay và giữ lực kế đứng yên theo phương thẳng đứng thì số chỉ ổn định của lực kế là $34{,}3\\text{ N}$. Biết gia tốc rơi tự do tại nơi đo là $g = 9{,}8\\text{ m/s}^2$. Khối lượng của túi trái cây bằng bao nhiêu $\\text{kg}$?",
      unit: "$\\text{kg}$",
      answer: 3.5,
      displayAnswer: "3,5",
      tolerance: 0.05,
      explanation: {
        summary: "Khi túi trái cây treo đứng yên cân bằng, số chỉ lực kế bằng đúng trọng lượng $P = mg$ của túi trái cây.",
        steps: "$m = \\frac{P}{g} = \\frac{34{,}3}{9{,}8} = 3{,}5\\text{ kg}$.",
        analysis: "Đáp số: <strong>3,5</strong>. Chú ý bài này cho $g = 9{,}8\\text{ m/s}^2$ chứ không phải $10\\text{ m/s}^2$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một thùng sách khối lượng $12\\text{ kg}$ đặt trên sàn lớp học nằm ngang. Học sinh kéo thùng theo phương ngang với lực $36\\text{ N}$, hệ số ma sát trượt giữa đáy thùng và sàn là $\\mu_t = 0{,}20$. Lấy $g = 10\\text{ m/s}^2$. Gia tốc chuyển động của thùng sách bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "$\\text{m/s}^2$",
      answer: 1,
      displayAnswer: "1",
      tolerance: 0.05,
      explanation: {
        summary: "Áp dụng định luật II Newton theo phương ngang: $F_k - F_{\\text{mst}} = ma$ với $F_{\\text{mst}} = \\mu_t mg$.",
        steps: "Lực ma sát trượt: $F_{\\text{mst}} = \\mu_t mg = 0{,}20 \\cdot 12 \\cdot 10 = 24\\text{ N}$.<br/>Gia tốc: $a = \\frac{F_k - F_{\\text{mst}}}{m} = \\frac{36 - 24}{12} = 1\\text{ m/s}^2$.",
        analysis: "Đáp số: <strong>1</strong>. Kiểm tra nhanh: $F_k = 36\\text{ N} > F_{\\text{mst}} = 24\\text{ N}$ nên thùng trượt theo chiều lực kéo."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Thả rơi tự do một vật nhỏ từ độ cao $h$ xuống mặt đất phẳng ngang thì mất thời gian $4\\text{ s}$ vật chạm đất. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.<br/>a) Tính độ cao $h$ nơi thả vật và tốc độ của vật ngay trước khi chạm đất. (0,5 điểm)<br/>b) Tính quãng đường vật rơi được trong $1\\text{ s}$ cuối cùng trước khi chạm đất và thời gian để vật rơi hết $35\\text{ m}$ cuối cùng. (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a1) Độ cao $h$ nơi thả vật",
          unit: "$\\text{m}$",
          points: 0.25,
          isBonus: false,
          answer: 80,
          displayAnswer: "80",
          tolerance: 0.2
        },
        {
          id: "p4-1-a2",
          label: "a2) Tốc độ $v$ của vật ngay trước khi chạm đất",
          unit: "$\\text{m/s}$",
          points: 0.25,
          isBonus: false,
          answer: 40,
          displayAnswer: "40",
          tolerance: 0.1
        },
        {
          id: "p4-1-b1",
          label: "b1) Quãng đường $\\Delta s$ vật rơi được trong $1\\text{ s}$ cuối cùng",
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false,
          answer: 35,
          displayAnswer: "35",
          tolerance: 0.1
        },
        {
          id: "p4-1-b2",
          label: "b2) Thời gian $\\Delta t$ để vật rơi hết $35\\text{ m}$ cuối cùng",
          unit: "$\\text{s}$",
          points: 0.5,
          isBonus: false,
          answer: 1,
          displayAnswer: "1",
          tolerance: 0.05
        }
      ],
      explanation: {
        summary: "Sử dụng các công thức rơi tự do với $t = 4\\text{ s}$ và $g = 10\\text{ m/s}^2$. Ý thứ hai của câu b) kiểm tra khả năng đối chiếu ngược kết quả vừa tính.",
        steps: "a) Độ cao nơi thả: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot 4^2 = 80\\text{ m}$.<br/>Tốc độ ngay trước khi chạm đất: $v = gt = 10 \\cdot 4 = 40\\text{ m/s}$.<br/>b) Quãng đường rơi trong $3\\text{ s}$ đầu: $s_3 = \\frac{1}{2} \\cdot 10 \\cdot 3^2 = 45\\text{ m}$.<br/>Quãng đường rơi trong $1\\text{ s}$ cuối cùng: $\\Delta s = h - s_3 = 80 - 45 = 35\\text{ m}$.<br/>Để rơi hết $35\\text{ m}$ cuối cùng, vật trước đó đã rơi $80 - 35 = 45\\text{ m}$ mất thời gian $t_1 = \\sqrt{\\frac{2 \\cdot 45}{10}} = 3\\text{ s}$, suy ra thời gian rơi $35\\text{ m}$ cuối cùng là $\\Delta t = 4 - 3 = 1\\text{ s}$.",
        analysis: "Nhận xét thú vị: vì quãng đường rơi trong $1\\text{ s}$ cuối cùng đúng bằng $35\\text{ m}$ nên thời gian rơi hết $35\\text{ m}$ cuối cùng tất yếu bằng $1\\text{ s}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một khối gỗ có khối lượng $m = 4\\text{ kg}$ đang nằm yên trên mặt sàn nằm ngang thì được kéo bởi lực $\\vec{F}$ không đổi có độ lớn $F = 25\\text{ N}$, hợp với phương ngang một góc $\\alpha = 30^\\circ$ chếch lên trên như hình vẽ. Biết hệ số ma sát trượt giữa khối gỗ và mặt sàn là $\\mu_t = 0{,}24$; lấy $g = 10\\text{ m/s}^2$.<br/>a) Phân tích các lực tác dụng lên khối gỗ, tính độ lớn áp lực $N$ của khối gỗ lên sàn và tính gia tốc của khối gỗ. (1,0 điểm)<br/>b) Tính tốc độ và quãng đường khối gỗ đi được sau $4\\text{ s}$ kể từ lúc bắt đầu chịu lực kéo. (0,5 điểm)",
      image: "assets/images/ly10-vua/image2.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a1) Độ lớn áp lực $N$ của khối gỗ lên sàn",
          unit: "$\\text{N}$",
          points: 0.5,
          isBonus: false,
          answer: 27.5,
          displayAnswer: "27,5",
          tolerance: 0.1
        },
        {
          id: "p4-2-a2",
          label: "a2) Gia tốc $a$ của khối gỗ (làm tròn đến 2 chữ số thập phân)",
          unit: "$\\text{m/s}^2$",
          points: 0.5,
          isBonus: false,
          answer: 3.76,
          displayAnswer: "3,76",
          tolerance: 0.05
        },
        {
          id: "p4-2-b1",
          label: "b1) Tốc độ $v$ của khối gỗ sau $4\\text{ s}$",
          unit: "$\\text{m/s}$",
          points: 0.25,
          isBonus: false,
          answer: 15.05,
          displayAnswer: "15,05",
          tolerance: 0.15
        },
        {
          id: "p4-2-b2",
          label: "b2) Quãng đường $s$ khối gỗ đi được sau $4\\text{ s}$",
          unit: "$\\text{m}$",
          points: 0.25,
          isBonus: false,
          answer: 30.1,
          displayAnswer: "30,1",
          tolerance: 0.25
        }
      ],
      explanation: {
        summary: "Khi lực kéo $\\vec{F}$ hướng chếch lên góc $\\alpha$, thành phần thẳng đứng $F\\sin\\alpha$ đỡ bớt một phần trọng lượng nên áp lực $N$ nhỏ hơn $P$, làm giảm lực ma sát trượt.",
        steps: "a) Chọn hệ trục $Oxy$ với $Ox$ ngang theo chiều chuyển động, $Oy$ thẳng đứng hướng lên.<br/>Các lực tác dụng lên khối gỗ: $\\vec{P}, \\vec{N}, \\vec{F}, \\vec{F}_{\\text{mst}}$.<br/>- Chiếu lên $Oy$: $N + F\\sin\\alpha - P = 0 \\Rightarrow N = mg - F\\sin 30^\\circ = 4 \\cdot 10 - 25 \\cdot 0{,}5 = 27{,}5\\text{ N}$.<br/>- Lực ma sát trượt: $F_{\\text{mst}} = \\mu_t N = 0{,}24 \\cdot 27{,}5 = 6{,}6\\text{ N}$.<br/>- Chiếu lên $Ox$: $F\\cos 30^\\circ - F_{\\text{mst}} = ma \\Rightarrow a = \\frac{25 \\cdot \\frac{\\sqrt{3}}{2} - 6{,}6}{4} \\approx \\frac{21{,}65 - 6{,}6}{4} \\approx 3{,}76\\text{ m/s}^2$.<br/>b) Khối gỗ bắt đầu chuyển động từ trạng thái nghỉ ($v_0 = 0$), sau $t = 4\\text{ s}$:<br/>- Tốc độ: $v = at \\approx 3{,}7627 \\cdot 4 \\approx 15{,}05\\text{ m/s}$ (nếu lấy $a = 3{,}76$ cho $15{,}04\\text{ m/s}$).<br/>- Quãng đường: $s = \\frac{1}{2}at^2 \\approx 0{,}5 \\cdot 3{,}7627 \\cdot 4^2 \\approx 30{,}1\\text{ m}$ (nếu lấy $a = 3{,}76$ cho $30{,}08\\text{ m}$).",
        analysis: "Bẫy quan trọng nhất của dạng bài kéo xiên: tuyệt đối không viết $N = P = 40\\text{ N}$! Thành phần $F_y = F\\sin 30^\\circ = 12{,}5\\text{ N}$ hướng lên làm giảm áp lực xuống còn $27{,}5\\text{ N}$."
      }
    }
  ]
};
