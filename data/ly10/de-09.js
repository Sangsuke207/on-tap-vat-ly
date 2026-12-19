window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-09"] = {
  id: "ly10-de-09",
  grade: 10,
  title: "Đề 09 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Vừa – Đề số 3",
  durationMinutes: 45,
  constantsNote: "Bỏ qua sức cản của không khí trong các bài toán rơi tự do và ném ngang; lấy $g = 10\\text{ m/s}^2$ nếu đề không ghi khác.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Một người đi bộ từ $A$ đến $B$ dài $300\\text{ m}$ theo hướng Đông, sau đó rẽ vuông góc đi thẳng từ $B$ đến $C$ dài $400\\text{ m}$ theo hướng Bắc. Quãng đường đi được $s$ và độ lớn độ dịch chuyển $d$ của người đó từ $A$ đến $C$ lần lượt là",
      options: [
        { key: "A", text: "$s = 700\\text{ m}$; $d = 500\\text{ m}$." },
        { key: "B", text: "$s = 500\\text{ m}$; $d = 700\\text{ m}$." },
        { key: "C", text: "$s = 700\\text{ m}$; $d = 700\\text{ m}$." },
        { key: "D", text: "$s = 700\\text{ m}$; $d = 100\\text{ m}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Người đi bộ đi hai đoạn thẳng vuông góc nhau: $AB = 300\\text{ m}$ (Đông) và $BC = 400\\text{ m}$ (Bắc). Quãng đường là tổng độ dài quỹ đạo, còn độ lớn độ dịch chuyển là khoảng cách thẳng từ điểm đầu $A$ đến điểm cuối $C$.",
        steps: "Quãng đường đi được: $s = AB + BC = 300 + 400 = 700\\text{ m}$.<br/>Do $\\overrightarrow{AB} \\perp \\overrightarrow{BC}$, áp dụng định lý Pythagore cho tam giác vuông $ABC$: $d = AC = \\sqrt{AB^2 + BC^2} = \\sqrt{300^2 + 400^2} = 500\\text{ m}$.",
        analysis: "Chọn <strong>A</strong>. Tránh nhầm lẫn giữa quãng đường (vô hướng, cộng đại số) và độ dịch chuyển (vectơ nối điểm đầu và điểm cuối, cộng theo quy tắc vectơ)."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một ô tô chạy thẳng từ địa điểm $M$ đến địa điểm $N$: trên $\\frac{1}{3}$ quãng đường đầu xe chạy với tốc độ $30\\text{ km/h}$, trên $\\frac{2}{3}$ quãng đường còn lại xe chạy với tốc độ $60\\text{ km/h}$. Tốc độ trung bình của ô tô trên cả quãng đường $MN$ là",
      options: [
        { key: "A", text: "$45{,}0\\text{ km/h}$." },
        { key: "B", text: "$48{,}0\\text{ km/h}$." },
        { key: "C", text: "$50{,}0\\text{ km/h}$." },
        { key: "D", text: "$40{,}0\\text{ km/h}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Gọi tổng quãng đường là $s$. Xe đi $s_1 = \\frac{s}{3}$ với $v_1 = 30\\text{ km/h}$ và $s_2 = \\frac{2s}{3}$ với $v_2 = 60\\text{ km/h}$. Tốc độ trung bình bằng tổng quãng đường chia tổng thời gian.",
        steps: "Thời gian đi từng đoạn: $t_1 = \\frac{s/3}{30} = \\frac{s}{90}$; $t_2 = \\frac{2s/3}{60} = \\frac{s}{90}$.<br/>Tổng thời gian: $t = t_1 + t_2 = \\frac{2s}{90} = \\frac{s}{45}$.<br/>Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{s}{s/45} = 45{,}0\\text{ km/h}$.",
        analysis: "Chọn <strong>A</strong>. Lưu ý: ở bài này thời gian đi hai đoạn tình cờ bằng nhau ($t_1 = t_2$) nên $v_{\\text{tb}}$ trùng với trung bình cộng $\\frac{30+60}{2} = 45\\text{ km/h}$, nhưng về nguyên tắc luôn phải dùng $v_{\\text{tb}} = \\frac{s_1 + s_2}{t_1 + t_2}$."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một xe máy chuyển động thẳng theo một chiều dương duy nhất có đồ thị vận tốc – thời gian ($v - t$) như hình vẽ. Phát biểu nào sau đây đúng?",
      image: "assets/images/ly10-vua/image5.png",
      options: [
        { key: "A", text: "Từ $t = 4\\text{ s}$ đến $t = 8\\text{ s}$, xe máy đứng yên tại một vị trí." },
        { key: "B", text: "Gia tốc của xe máy trong $4\\text{ s}$ đầu tiên là $3\\text{ m/s}^2$." },
        { key: "C", text: "Trong $2\\text{ s}$ cuối (từ $t = 8\\text{ s}$ đến $t = 10\\text{ s}$), xe quay đầu chuyển động ngược chiều dương." },
        { key: "D", text: "Quãng đường xe đi được trong $4\\text{ s}$ đầu tiên là $32\\text{ m}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Đọc đồ thị $v - t$: tại $t = 0$, $v_0 = 4\\text{ m/s}$; từ $0$ đến $4\\text{ s}$ vận tốc tăng đều lên $12\\text{ m/s}$; từ $4\\text{ s}$ đến $8\\text{ s}$ vận tốc không đổi bằng $12\\text{ m/s}$; từ $8\\text{ s}$ đến $10\\text{ s}$ vận tốc giảm đều về $0$.",
        steps: "Trong $4\\text{ s}$ đầu tiên, quãng đường đi được bằng diện tích hình thang giới hạn bởi đồ thị và trục $Ot$:<br/>$s_1 = \\frac{(v_0 + v_1) \\cdot \\Delta t}{2} = \\frac{(4 + 12) \\cdot 4}{2} = 32\\text{ m}$.<br/>Kiểm tra gia tốc $4\\text{ s}$ đầu: $a_1 = \\frac{12 - 4}{4} = 2\\text{ m/s}^2$ (không phải $3\\text{ m/s}^2$).",
        analysis: "Chọn <strong>D</strong>. Bẫy thường gặp: (A) nhầm đồ thị $v-t$ nằm ngang với đồ thị $d-t$ (xe đang đi thẳng đều $12\\text{ m/s}$, không đứng yên); (B) quên $v_0 = 4\\text{ m/s}$ nên lấy $12/4 = 3$; (C) $v$ vẫn dương nên xe chỉ đi chậm dần đều chứ không quay đầu."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Một chất điểm chuyển động thẳng có phương trình vận tốc $v = 12 - 3t$ (trong đó $v$ tính bằng $\\text{m/s}$, $t$ tính bằng $\\text{s}$). Vận tốc ban đầu $v_0$ và gia tốc $a$ của chất điểm lần lượt là",
      options: [
        { key: "A", text: "$v_0 = 12\\text{ m/s}$; $a = -3\\text{ m/s}^2$." },
        { key: "B", text: "$v_0 = 12\\text{ m/s}$; $a = 3\\text{ m/s}^2$." },
        { key: "C", text: "$v_0 = -3\\text{ m/s}$; $a = 12\\text{ m/s}^2$." },
        { key: "D", text: "$v_0 = 12\\text{ m/s}$; $a = -1{,}5\\text{ m/s}^2$." }
      ],
      answer: "A",
      explanation: {
        summary: "Phương trình vận tốc tổng quát của chuyển động thẳng biến đổi đều là $v = v_0 + at$.",
        steps: "So sánh $v = 12 - 3t$ với $v = v_0 + at$, ta đọc trực tiếp được: $v_0 = 12\\text{ m/s}$ và $a = -3\\text{ m/s}^2$.",
        analysis: "Chọn <strong>A</strong>. Cẩn thận đừng bỏ sót dấu trừ trước hệ số của $t$ (bẫy B) và đừng chia đôi hệ số gia tốc như trong phương trình tọa độ (bẫy D)."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Công thức tính quãng đường $s$ mà một vật rơi tự do đi được sau thời gian $t$ kể từ lúc bắt đầu thả rơi tại nơi có gia tốc rơi tự do $g$ là",
      options: [
        { key: "A", text: "$s = gt$." },
        { key: "B", text: "$s = \\frac{1}{2}gt^2$." },
        { key: "C", text: "$s = gt^2$." },
        { key: "D", text: "$s = 2gt^2$." }
      ],
      answer: "B",
      explanation: {
        summary: "Sự rơi tự do là chuyển động thẳng nhanh dần đều không vận tốc đầu ($v_0 = 0$) với gia tốc $a = g$.",
        steps: "Thay $v_0 = 0$ và $a = g$ vào công thức $s = v_0 t + \\frac{1}{2}at^2$, ta thu được $s = \\frac{1}{2}gt^2$.",
        analysis: "Chọn <strong>B</strong>. Lưu ý $v = gt$ là công thức vận tốc, còn $s = \\frac{1}{2}gt^2$ mới là công thức quãng đường."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Một vật được ném ngang từ độ cao $h$ với tốc độ ban đầu $v_0$, đạt tầm bay xa $L$ trên mặt đất ngang (bỏ qua sức cản không khí). Nếu đồng thời tăng tốc độ ném ban đầu lên $2$ lần ($2v_0$) và tăng độ cao nơi ném lên $2$ lần ($2h$) thì tầm bay xa mới của vật bằng",
      options: [
        { key: "A", text: "$4L$." },
        { key: "B", text: "$2L$." },
        { key: "C", text: "$2\\sqrt{2}L$." },
        { key: "D", text: "$8L$." }
      ],
      answer: "C",
      explanation: {
        summary: "Tầm bay xa của vật ném ngang tỉ lệ thuận với tốc độ đầu $v_0$ và tỉ lệ thuận với căn bậc hai của độ cao $h$.",
        steps: "Công thức tầm bay xa: $L = v_0\\sqrt{\\frac{2h}{g}}$.<br/>Khi $v_0' = 2v_0$ và $h' = 2h$: $L' = 2v_0\\sqrt{\\frac{2(2h)}{g}} = 2\\sqrt{2} \\cdot v_0\\sqrt{\\frac{2h}{g}} = 2\\sqrt{2}L$.",
        analysis: "Chọn <strong>C</strong>. Bẫy phổ biến là quên dấu căn ở độ cao $h$, dẫn đến nhân $2 \\times 2 = 4L$ (phương án A)."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một vật nhỏ đứng yên cân bằng dưới tác dụng đồng thời của ba lực đồng quy $\\vec{F}_1$, $\\vec{F}_2$ và $\\vec{F}_3$. Biết $\\vec{F}_1$ và $\\vec{F}_2$ vuông góc với nhau, có độ lớn $F_1 = 24\\text{ N}$ và $F_2 = 32\\text{ N}$. Độ lớn của lực $\\vec{F}_3$ phải bằng",
      options: [
        { key: "A", text: "$56\\text{ N}$." },
        { key: "B", text: "$8\\text{ N}$." },
        { key: "C", text: "$40\\text{ N}$." },
        { key: "D", text: "$28\\text{ N}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Vật cân bằng dưới tác dụng của ba lực khi hợp lực của hai lực bất kỳ cân bằng với lực thứ ba: $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0} \\Rightarrow \\vec{F}_3 = -(\\vec{F}_1 + \\vec{F}_2)$.",
        steps: "Do $\\vec{F}_1 \\perp \\vec{F}_2$, độ lớn hợp lực của hai lực đầu là:<br/>$F_{12} = \\sqrt{F_1^2 + F_2^2} = \\sqrt{24^2 + 32^2} = \\sqrt{576 + 1024} = \\sqrt{1600} = 40\\text{ N}$.<br/>Suy ra $F_3 = F_{12} = 40\\text{ N}$.",
        analysis: "Chọn <strong>C</strong>. Bộ số $(24, 32, 40)$ là bội số nhân $8$ của bộ Pythagore quen thuộc $(3, 4, 5)$, giúp nhẩm nhanh và chính xác."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hiện tượng nào dưới đây là ứng dụng của quán tính trong đời sống?",
      options: [
        { key: "A", text: "Vẩy mạnh nhiệt kế y tế trước khi đo để cột thủy ngân tụt xuống bầu." },
        { key: "B", text: "Bôi dầu mỡ vào ổ bi xe đạp để đạp xe nhẹ hơn." },
        { key: "C", text: "Khắc các rãnh sâu trên bề mặt lốp xe ô tô." },
        { key: "D", text: "Thả quả táo từ trên tay xuống thì quả táo rơi chạm đất." }
      ],
      answer: "A",
      explanation: {
        summary: "Quán tính là tính chất bảo toàn vận tốc (trạng thái đứng yên hoặc chuyển động thẳng đều) của mọi vật.",
        steps: "Khi vẩy mạnh nhiệt kế rồi dừng tay đột ngột, vỏ thủy tinh dừng lại ngay nhưng cột thủy ngân do có quán tính nên tiếp tục chuyển động về phía bầu nhiệt kế và tụt xuống qua chỗ thắt.",
        analysis: "Chọn <strong>A</strong>. Các phương án B (giảm ma sát), C (tăng ma sát) và D (tác dụng của trọng lực) không phải ứng dụng của quán tính."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Hai vật có khối lượng $m_1$ và $m_2 = 3m_1$ chịu tác dụng của hai hợp lực có cùng độ lớn $F$. Tỉ số độ lớn gia tốc $\\frac{a_1}{a_2}$ của hai vật là",
      options: [
        { key: "A", text: "$\\frac{1}{3}$." },
        { key: "B", text: "$3$." },
        { key: "C", text: "$9$." },
        { key: "D", text: "$\\frac{1}{9}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Theo định luật II Newton, khi cùng chịu hợp lực có độ lớn $F$ không đổi, gia tốc của vật tỉ lệ nghịch với khối lượng của nó.",
        steps: "Ta có $a = \\frac{F}{m} \\Rightarrow \\frac{a_1}{a_2} = \\frac{m_2}{m_1} = \\frac{3m_1}{m_1} = 3$.",
        analysis: "Chọn <strong>B</strong>. Vật có khối lượng nhỏ hơn thì mức quán tính nhỏ hơn nên thu được gia tốc lớn hơn; tránh đảo ngược tỉ số thành $1/3$."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một quả bóng bay đập vào bức tường thẳng đứng rồi bật ngược trở lại. Trong thời gian va chạm, lực của bóng tác dụng vào tường và lực của tường tác dụng vào bóng",
      options: [
        { key: "A", text: "có độ lớn bằng nhau và ngược chiều nhau." },
        { key: "B", text: "lực của tường lớn hơn nên bóng mới bị bật ngược lại." },
        { key: "C", text: "lực của bóng lớn hơn vì bóng đang chuyển động còn tường đứng yên." },
        { key: "D", text: "cùng tác dụng vào quả bóng nên làm bóng đổi chiều." }
      ],
      answer: "A",
      explanation: {
        summary: "Lực bóng tác dụng vào tường và lực tường tác dụng vào bóng là một cặp lực và phản lực theo định luật III Newton.",
        steps: "Theo định luật III Newton: $\\vec{F}_{\\text{bóng}\\to\\text{tường}} = -\\vec{F}_{\\text{tường}\\to\\text{bóng}}$. Hai lực này luôn cùng giá, ngược chiều và có độ lớn bằng nhau.",
        analysis: "Chọn <strong>A</strong>. Quả bóng bị bật ngược lại còn bức tường đứng yên là do khối lượng (mức quán tính) của bóng rất nhỏ so với tường, không phải vì lực tường tác dụng lớn hơn."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một con ngựa kéo một chiếc xe gỗ chuyển động tăng tốc về phía trước. Theo định luật III Newton, lực ngựa kéo xe và lực xe kéo lại ngựa luôn có cùng độ lớn. Sở dĩ xe vẫn chuyển động tăng tốc về phía trước được là vì",
      options: [
        { key: "A", text: "lực ngựa kéo xe thực ra lớn hơn lực xe kéo ngựa một chút." },
        { key: "B", text: "hai lực đó đặt vào hai vật khác nhau; xét riêng chiếc xe thì lực ngựa kéo xe lớn hơn lực cản mặt đường tác dụng lên xe." },
        { key: "C", text: "trọng lượng của con ngựa lớn hơn trọng lượng của chiếc xe." },
        { key: "D", text: "lực ma sát mặt đường tác dụng lên xe cùng chiều chuyển động của xe." }
      ],
      answer: "B",
      explanation: {
        summary: "Cặp lực – phản lực đặt vào hai vật khác nhau nên không bao giờ triệt tiêu nhau. Để xét chuyển động của chiếc xe, ta chỉ xét các lực đặt lên riêng chiếc xe.",
        steps: "Các lực theo phương ngang tác dụng lên chiếc xe gồm lực ngựa kéo xe $\\vec{F}_{\\text{kéo}}$ (hướng tới trước) và lực cản/ma sát mặt đường $\\vec{F}_{\\text{cản}}$ (hướng về sau). Vì $F_{\\text{kéo}} > F_{\\text{cản}}$ nên hợp lực tác dụng lên xe hướng về phía trước, làm xe tăng tốc.",
        analysis: "Chọn <strong>B</strong>. Đây là bài toán kinh điển làm rõ sự khác biệt giữa cặp lực cân bằng (đặt vào cùng một vật) và cặp lực – phản lực (đặt vào hai vật khác nhau)."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một kiện hàng có khối lượng $5\\text{ kg}$ đặt yên trên sàn nằm ngang, hệ số ma sát nghỉ cực đại và hệ số ma sát trượt với sàn đều bằng $0{,}30$. Lấy $g = 10\\text{ m/s}^2$. Nếu tác dụng lực kéo nằm ngang có độ lớn $12\\text{ N}$ vào kiện hàng thì gia tốc của kiện hàng bằng",
      options: [
        { key: "A", text: "$0{,}6\\text{ m/s}^2$." },
        { key: "B", text: "$2{,}4\\text{ m/s}^2$." },
        { key: "C", text: "$0\\text{ m/s}^2$." },
        { key: "D", text: "$5{,}4\\text{ m/s}^2$." }
      ],
      answer: "C",
      explanation: {
        summary: "Phải kiểm tra điều kiện để vật bắt đầu trượt: so sánh lực kéo $F_k$ với lực ma sát nghỉ cực đại $F_{\\text{msn max}} = \\mu_n N$.",
        steps: "Trên mặt sàn nằm ngang: $N = P = mg = 5 \\cdot 10 = 50\\text{ N}$.<br/>Lực ma sát nghỉ cực đại: $F_{\\text{msn max}} = \\mu_n N = 0{,}30 \\cdot 50 = 15\\text{ N}$.<br/>Vì lực kéo $F_k = 12\\text{ N} < F_{\\text{msn max}} = 15\\text{ N}$ nên kiện hàng chưa bị trượt, vẫn đứng yên ($F_{\\text{msn}} = 12\\text{ N}$) và có gia tốc $a = 0\\text{ m/s}^2$.",
        analysis: "Chọn <strong>C</strong>. Bẫy rất hay gặp là thay thẳng vào $a = \\frac{F_k - F_{\\text{mst}}}{m} = \\frac{12 - 15}{5} = -0{,}6\\text{ m/s}^2$ rồi lấy độ lớn $0{,}6\\text{ m/s}^2$ (phương án A) — lực ma sát không bao giờ làm vật tự chuyển động ngược lại!"
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Trên mặt bàn nhẵn nằm ngang cao $h = 0{,}80\\text{ m}$ so với sàn nhà, một viên bi thép lăn thẳng đều đến mép bàn rồi rời khỏi bàn bay ra ngoài theo phương ngang với tốc độ $v_0 = 3{,}0\\text{ m/s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        { key: "a", text: "Sau khi rời khỏi mép bàn, viên bi chỉ chịu tác dụng của trọng lực nên có gia tốc hướng thẳng đứng xuống dưới bằng $g$.", answer: true },
        { key: "b", text: "Thời gian viên bi bay trong không khí từ lúc rời mép bàn đến lúc chạm sàn là $0{,}4\\text{ s}$.", answer: true },
        { key: "c", text: "Điểm chạm sàn của viên bi cách chân bàn (theo phương ngang) một đoạn $2{,}4\\text{ m}$.", answer: false },
        { key: "d", text: "Ngay trước khi chạm sàn, vectơ vận tốc của viên bi hợp với phương nằm ngang một góc xấp xỉ $53{,}1^\\circ$.", answer: true }
      ],
      explanation: {
        summary: "Chuyển động của viên bi sau khi rời mép bàn là chuyển động ném ngang từ độ cao $h = 0{,}80\\text{ m}$ với vận tốc đầu $v_0 = 3{,}0\\text{ m/s}$.",
        steps: "a) <strong>Đúng</strong>: Bỏ qua sức cản không khí, vật chỉ chịu tác dụng của trọng lực $\\vec{P} = m\\vec{g}$ nên có gia tốc $\\vec{a} = \\vec{g}$ hướng thẳng đứng xuống dưới.<br/>b) <strong>Đúng</strong>: Thời gian rơi $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 0{,}80}{10}} = \\sqrt{0{,}16} = 0{,}4\\text{ s}$.<br/>c) <strong>Sai</strong>: Tầm bay xa theo phương ngang là $L = v_0 t = 3{,}0 \\cdot 0{,}4 = 1{,}2\\text{ m}$ (không phải $2{,}4\\text{ m}$).<br/>d) <strong>Đúng</strong>: Ngay trước khi chạm sàn, $v_x = v_0 = 3{,}0\\text{ m/s}$ và $v_y = gt = 10 \\cdot 0{,}4 = 4{,}0\\text{ m/s}$. Góc hợp bởi $\\vec{v}$ và phương ngang thỏa mãn $\\tan\\alpha = \\frac{v_y}{v_x} = \\frac{4}{3} \\Rightarrow \\alpha \\approx 53{,}13^\\circ \\approx 53{,}1^\\circ$.",
        analysis: "Lưu ý ở ý d): nhiều bạn nhầm $\\tan\\alpha = \\frac{v_x}{v_y} = \\frac{3}{4} \\Rightarrow 36{,}9^\\circ$; hãy vẽ hình chữ nhật vận tốc để thấy $v_y$ là cạnh đối, $v_x$ là cạnh kề của góc hợp với phương ngang."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một thiết bị bay quay phim (flycam) có khối lượng $m = 1{,}2\\text{ kg}$ đang hoạt động trong không trung, chịu tác dụng của ba lực đồng quy nằm trong cùng mặt phẳng thẳng đứng như hình vẽ: trọng lực $\\vec{P}$ hướng thẳng đứng xuống, lực nâng của cánh quạt $\\vec{F}_n$ hướng thẳng đứng lên có độ lớn $15\\text{ N}$, và lực đẩy ngang của gió $\\vec{F}_g$ có độ lớn $4\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$.",
      image: "assets/images/ly10-vua/image6.png",
      statements: [
        { key: "a", text: "Trọng lượng của flycam có độ lớn $P = 12\\text{ N}$.", answer: true },
        { key: "b", text: "Hợp lực của hai lực theo phương thẳng đứng ($\\vec{F}_n$ và $\\vec{P}$) hướng thẳng đứng xuống dưới và có độ lớn $3\\text{ N}$.", answer: false },
        { key: "c", text: "Độ lớn hợp lực của cả ba lực tác dụng lên flycam bằng $5\\text{ N}$.", answer: true },
        { key: "d", text: "Dưới tác dụng của ba lực trên, độ lớn gia tốc của flycam xấp xỉ bằng $4{,}17\\text{ m/s}^2$.", answer: true }
      ],
      explanation: {
        summary: "Tổng hợp ba lực đồng quy theo hai phương vuông góc: phương thẳng đứng ($\\vec{F}_n$ ngược chiều $\\vec{P}$) và phương nằm ngang ($\\vec{F}_g$), sau đó áp dụng định luật II Newton.",
        steps: "a) <strong>Đúng</strong>: $P = mg = 1{,}2 \\cdot 10 = 12\\text{ N}$.<br/>b) <strong>Sai</strong>: Vì $F_n = 15\\text{ N} > P = 12\\text{ N}$ nên hợp lực theo phương thẳng đứng $F_y = F_n - P = 3\\text{ N}$ phải hướng <strong>thẳng đứng lên trên</strong> (cùng chiều lực lớn hơn).<br/>c) <strong>Đúng</strong>: Vì $\\vec{F}_y \\perp \\vec{F}_g$, độ lớn hợp lực tổng cộng là $F = \\sqrt{F_y^2 + F_g^2} = \\sqrt{3^2 + 4^2} = 5\\text{ N}$.<br/>d) <strong>Đúng</strong>: Theo định luật II Newton, $a = \\frac{F}{m} = \\frac{5}{1{,}2} \\approx 4{,}17\\text{ m/s}^2$.",
        analysis: "Cẩn thận đọc kỹ chiều của vectơ ở ý b): số $3\\text{ N}$ là đúng nhưng chiều hướng xuống dưới là sai vì lực nâng lớn hơn trọng lượng."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một ô tô đang chạy thẳng với tốc độ $72\\text{ km/h}$ thì hãm phanh chuyển động thẳng chậm dần đều với độ lớn gia tốc $4\\text{ m/s}^2$. Quãng đường ô tô đi thêm được kể từ lúc hãm phanh đến khi dừng hẳn bằng bao nhiêu mét?",
      unit: "$\\text{m}$",
      answer: 50,
      displayAnswer: "50",
      tolerance: 0.1,
      explanation: {
        summary: "Xe chuyển động thẳng chậm dần đều từ $v_0 = 72\\text{ km/h}$ đến khi dừng hẳn ($v = 0$) với gia tốc $a = -4\\text{ m/s}^2$ (chọn chiều dương là chiều chuyển động).",
        steps: "Đổi đơn vị: $v_0 = 72\\text{ km/h} = \\frac{72}{3{,}6} = 20\\text{ m/s}$.<br/>Áp dụng hệ thức độc lập thời gian $v^2 - v_0^2 = 2as$:<br/>$s = \\frac{v^2 - v_0^2}{2a} = \\frac{0^2 - 20^2}{2 \\cdot (-4)} = \\frac{-400}{-8} = 50\\text{ m}$.",
        analysis: "Đáp số: <strong>50</strong>. Nhớ đổi $\\text{km/h} \\to \\text{m/s}$ bằng cách chia cho $3{,}6$ và lấy dấu âm cho gia tốc khi xe chuyển động chậm dần đều."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Một hợp lực không đổi $F$ tác dụng vào vật thứ nhất có khối lượng $m_1$ thì gây ra gia tốc $6\\text{ m/s}^2$; tác dụng vào vật thứ hai có khối lượng $m_2$ thì gây ra gia tốc $3\\text{ m/s}^2$. Nếu gắn chặt hai vật đó thành một vật có khối lượng $(m_1 + m_2)$ rồi tác dụng cùng hợp lực $F$ nói trên thì độ lớn gia tốc thu được bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "$\\text{m/s}^2$",
      answer: 2,
      displayAnswer: "2",
      tolerance: 0.05,
      explanation: {
        summary: "Từ định luật II Newton $m = \\frac{F}{a}$, biểu diễn $m_1$ và $m_2$ theo $F$, sau đó tính gia tốc khi khối lượng là $m = m_1 + m_2$.",
        steps: "Ta có $m_1 = \\frac{F}{a_1}$ và $m_2 = \\frac{F}{a_2}$.<br/>Khi ghép hai vật: $a = \\frac{F}{m_1 + m_2} = \\frac{F}{\\frac{F}{a_1} + \\frac{F}{a_2}} = \\frac{a_1 a_2}{a_1 + a_2}$.<br/>Thay số: $a = \\frac{6 \\cdot 3}{6 + 3} = \\frac{18}{9} = 2\\text{ m/s}^2$.",
        analysis: "Đáp số: <strong>2</strong>. Vì khối lượng tăng lên nên gia tốc thu được phải nhỏ hơn cả $a_1$ và $a_2$ — tránh cộng trực tiếp $a_1 + a_2$ hay lấy trung bình cộng."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một đèn trang trí nặng $4{,}5\\text{ kg}$ được treo cân bằng vào trần nhà bằng hai sợi dây nhẹ giống hệt nhau, hợp với nhau một góc $120^\\circ$ và đối xứng nhau qua phương thẳng đứng. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực căng của mỗi sợi dây bằng bao nhiêu $\\text{N}$?",
      unit: "$\\text{N}$",
      answer: 45,
      displayAnswer: "45",
      tolerance: 0.1,
      explanation: {
        summary: "Đèn cân bằng dưới tác dụng của trọng lực $\\vec{P}$ và hai lực căng dây $\\vec{T}_1, \\vec{T}_2$ đối xứng nhau ($T_1 = T_2 = T$, góc giữa hai dây là $120^\\circ$, mỗi dây hợp với phương thẳng đứng góc $60^\\circ$).",
        steps: "Trọng lượng của đèn: $P = mg = 4{,}5 \\cdot 10 = 45\\text{ N}$.<br/>Điều kiện cân bằng theo phương thẳng đứng: $T_1 \\cos 60^\\circ + T_2 \\cos 60^\\circ = P \\Rightarrow 2T \\cdot \\frac{1}{2} = P \\Rightarrow T = P = 45\\text{ N}$.",
        analysis: "Đáp số: <strong>45</strong>. Mẹo nhớ nhanh: hai lực bằng nhau hợp với nhau góc $120^\\circ$ có hợp lực bằng đúng độ lớn của mỗi lực thành phần ($T_{12} = T = P$)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một vận động viên đẩy một tạ trượt (curling) có khối lượng $20\\text{ kg}$ trượt trên mặt băng phẳng ngang với tốc độ ban đầu $3\\text{ m/s}$ rồi buông tay. Tạ trượt chậm dần đều được quãng đường $22{,}5\\text{ m}$ thì dừng hẳn. Lấy $g = 10\\text{ m/s}^2$. Hệ số ma sát trượt giữa tạ và mặt băng bằng bao nhiêu?",
      unit: "",
      answer: 0.02,
      displayAnswer: "0,02",
      tolerance: 0.002,
      explanation: {
        summary: "Sau khi buông tay, theo phương ngang tạ chỉ chịu tác dụng của lực ma sát trượt $F_{\\text{mst}} = \\mu_t mg$ đóng vai trò lực hãm làm tạ chuyển động chậm dần đều.",
        steps: "Từ công thức $v^2 - v_0^2 = 2as$ (với $v = 0$):<br/>$a = \\frac{0 - 3^2}{2 \\cdot 22{,}5} = \\frac{-9}{45} = -0{,}2\\text{ m/s}^2$.<br/>Theo định luật II Newton: $-F_{\\text{mst}} = ma \\Rightarrow -\\mu_t mg = ma \\Rightarrow \\mu_t = \\frac{|a|}{g} = \\frac{0{,}2}{10} = 0{,}02$.",
        analysis: "Đáp số: <strong>0,02</strong>. Gia tốc hãm do ma sát trên mặt phẳng ngang không phụ thuộc vào khối lượng $m$ (dữ kiện $20\\text{ kg}$ triệt tiêu); hệ số ma sát trượt trên mặt băng rất nhỏ là hoàn toàn hợp lý với thực tế."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Từ một vách đá dựng đứng bên bờ biển, người ta thả rơi tự do một hòn đá xuống mặt nước và thấy trong giây cuối cùng trước khi chạm mặt nước hòn đá rơi được quãng đường $35\\text{ m}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.<br/>a) Tính tổng thời gian rơi của hòn đá từ lúc thả đến lúc chạm mặt nước. (0,75 điểm)<br/>b) Tính độ cao nơi thả hòn đá so với mặt nước và tốc độ của hòn đá ngay khi chạm mặt nước. (0,75 điểm)",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "a) Tổng thời gian rơi $t$ của hòn đá",
          unit: "$\\text{s}$",
          points: 0.75,
          isBonus: false,
          answer: 4,
          displayAnswer: "4",
          tolerance: 0.05
        },
        {
          id: "p4-1-b1",
          label: "b1) Độ cao $h$ nơi thả hòn đá so với mặt nước",
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false,
          answer: 80,
          displayAnswer: "80",
          tolerance: 0.2
        },
        {
          id: "p4-1-b2",
          label: "b2) Tốc độ $v$ của hòn đá ngay khi chạm mặt nước",
          unit: "$\\text{m/s}$",
          points: 0.25,
          isBonus: false,
          answer: 40,
          displayAnswer: "40",
          tolerance: 0.1
        }
      ],
      explanation: {
        summary: "Gọi $t$ (s) là tổng thời gian rơi tự do của hòn đá. Quãng đường đi được trong giây cuối cùng bằng hiệu quãng đường rơi trong $t$ giây và quãng đường rơi trong $(t - 1)$ giây đầu tiên.",
        steps: "a) Quãng đường rơi trong giây cuối cùng:<br/>$\\Delta s = s(t) - s(t - 1) = \\frac{1}{2}gt^2 - \\frac{1}{2}g(t - 1)^2 = \\frac{1}{2}g(2t - 1) = g\\left(t - \\frac{1}{2}\\right)$.<br/>Thay $\\Delta s = 35\\text{ m}$ và $g = 10\\text{ m/s}^2$: $35 = 10(t - 0{,}5) \\Rightarrow t - 0{,}5 = 3{,}5 \\Rightarrow t = 4\\text{ s}$.<br/>b) Độ cao nơi thả hòn đá: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot 4^2 = 80\\text{ m}$.<br/>Tốc độ ngay khi chạm mặt nước: $v = gt = 10 \\cdot 4 = 40\\text{ m/s}$.",
        analysis: "Kiểm tra lại: sau $3\\text{ s}$ vật rơi được $s(3) = 5 \\cdot 3^2 = 45\\text{ m}$; sau $4\\text{ s}$ vật rơi được $80\\text{ m}$; suy ra giây thứ $4$ rơi được $80 - 45 = 35\\text{ m}$ (chính xác!)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một thùng hàng khối lượng $m = 8\\text{ kg}$ đặt đứng yên trên sàn nằm ngang, được kéo bằng một lực $\\vec{F}_k$ không đổi theo phương ngang có độ lớn $28\\text{ N}$. Hệ số ma sát trượt giữa thùng hàng và mặt sàn là $\\mu_t = 0{,}20$. Lấy $g = 10\\text{ m/s}^2$.<br/>a) Vẽ sơ đồ các lực tác dụng lên thùng hàng và tính gia tốc của thùng hàng. (1,0 điểm)<br/>b) Tính thời gian để thùng hàng đi được quãng đường $27\\text{ m}$ kể từ lúc bắt đầu chuyển động và tốc độ của thùng hàng tại vị trí đó. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a1) Độ lớn lực ma sát trượt $F_{\\text{mst}}$ tác dụng lên thùng hàng",
          unit: "$\\text{N}$",
          points: 0.5,
          isBonus: false,
          answer: 16,
          displayAnswer: "16",
          tolerance: 0.1
        },
        {
          id: "p4-2-a2",
          label: "a2) Gia tốc $a$ của thùng hàng",
          unit: "$\\text{m/s}^2$",
          points: 0.5,
          isBonus: false,
          answer: 1.5,
          displayAnswer: "1,5",
          tolerance: 0.05
        },
        {
          id: "p4-2-b1",
          label: "b1) Thời gian $t$ để thùng hàng đi được $27\\text{ m}$",
          unit: "$\\text{s}$",
          points: 0.25,
          isBonus: false,
          answer: 6,
          displayAnswer: "6",
          tolerance: 0.05
        },
        {
          id: "p4-2-b2",
          label: "b2) Tốc độ $v$ của thùng hàng khi đi được $27\\text{ m}$",
          unit: "$\\text{m/s}$",
          points: 0.25,
          isBonus: false,
          answer: 9,
          displayAnswer: "9",
          tolerance: 0.1
        }
      ],
      explanation: {
        summary: "Thùng hàng chịu tác dụng của 4 lực: trọng lực $\\vec{P}$ (xuống), phản lực $\\vec{N}$ (lên), lực kéo $\\vec{F}_k$ (ngang, cùng chiều chuyển động) và lực ma sát trượt $\\vec{F}_{\\text{mst}}$ (ngang, ngược chiều chuyển động).",
        steps: "a) Chọn hệ trục $Oxy$ với $Ox$ theo chiều chuyển động, $Oy$ hướng lên:<br/>- Phương $Oy$: $N - P = 0 \\Rightarrow N = P = mg = 8 \\cdot 10 = 80\\text{ N}$.<br/>- Lực ma sát trượt: $F_{\\text{mst}} = \\mu_t N = 0{,}20 \\cdot 80 = 16\\text{ N}$.<br/>- Phương $Ox$: $F_k - F_{\\text{mst}} = ma \\Rightarrow a = \\frac{28 - 16}{8} = \\frac{12}{8} = 1{,}5\\text{ m/s}^2$.<br/>b) Thùng hàng bắt đầu chuyển động từ trạng thái nghỉ ($v_0 = 0$):<br/>- Từ $s = \\frac{1}{2}at^2 \\Rightarrow t = \\sqrt{\\frac{2s}{a}} = \\sqrt{\\frac{2 \\cdot 27}{1{,}5}} = \\sqrt{36} = 6\\text{ s}$.<br/>- Tốc độ lúc đó: $v = at = 1{,}5 \\cdot 6 = 9\\text{ m/s}$.",
        analysis: "Cần chú ý trừ lực ma sát khi tính hợp lực theo phương ngang; nếu quên $F_{\\text{mst}}$ sẽ tính sai gia tốc thành $28/8 = 3{,}5\\text{ m/s}^2$ kéo theo sai toàn bộ câu b)."
      }
    }
  ]
};
