window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-10"] = {
  id: "ly10-de-10",
  grade: 10,
  title: "Đề 10 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Vừa – Đề số 2",
  durationMinutes: 45,
  constantsNote: "Bỏ qua sức cản của không khí trong các bài toán rơi tự do và ném ngang; lấy $g = 10\\text{ m/s}^2$ nếu đề không ghi khác.",

  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Một chất điểm chuyển động dọc theo một đường thẳng nhưng có đổi chiều chuyển động một lần (chưa quay lại vị trí xuất phát). Khi đó, giữa quãng đường đi được $s$ và độ lớn của độ dịch chuyển $|d|$ có mối liên hệ là",
      options: [
        { key: "A", text: "$s = |d|$." },
        { key: "B", text: "$s > |d|$." },
        { key: "C", text: "$s < |d|$." },
        { key: "D", text: "$s = 0$ và $|d| > 0$." }
      ],
      answer: "B",
      explanation: {
        summary: "Chỉ khi vật chuyển động thẳng và KHÔNG đổi chiều thì $s = |d|$. Khi vật đã đổi chiều, phần đường quay lại vẫn cộng thêm vào quãng đường $s$ nhưng lại làm giảm độ lớn độ dịch chuyển $|d|$.",
        steps: "Giả sử vật đi đoạn $s_1 > 0$ theo chiều dương rồi quay lại đoạn $s_2 > 0$ ($s_2 \\ne s_1$):<br/>Quãng đường: $s = s_1 + s_2$.<br/>Độ lớn độ dịch chuyển: $|d| = |s_1 - s_2|$.<br/>Vì $s_1, s_2 > 0$ nên luôn có $s_1 + s_2 > |s_1 - s_2| \\Rightarrow s > |d|$.",
        analysis: "Chọn <strong>B</strong>. Lưu ý tổng quát cho mọi chuyển động: luôn có $s \\ge |d|$, không bao giờ xảy ra $s < |d|$."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một vận động viên bơi dọc theo bể bơi thẳng dài $50\\text{ m}$: lượt đi từ đầu bể đến cuối bể hết $20\\text{ s}$, sau đó chạm thành bể quay đầu bơi ngay về chỗ xuất phát hết $30\\text{ s}$. Tốc độ trung bình $v_{\\text{tb}}$ và độ lớn vận tốc trung bình $|\\vec{v}_{\\text{tb}}|$ của vận động viên trên cả hành trình đi và về lần lượt là",
      options: [
        { key: "A", text: "$v_{\\text{tb}} = 2{,}0\\text{ m/s}$; $|\\vec{v}_{\\text{tb}}| = 0\\text{ m/s}$." },
        { key: "B", text: "$v_{\\text{tb}} = 0\\text{ m/s}$; $|\\vec{v}_{\\text{tb}}| = 2{,}0\\text{ m/s}$." },
        { key: "C", text: "$v_{\\text{tb}} = 2{,}0\\text{ m/s}$; $|\\vec{v}_{\\text{tb}}| = 2{,}0\\text{ m/s}$." },
        { key: "D", text: "$v_{\\text{tb}} = 2{,}08\\text{ m/s}$; $|\\vec{v}_{\\text{tb}}| = 0\\text{ m/s}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Vận động viên bơi đi rồi quay lại đúng chỗ xuất phát: tổng quãng đường là $s = 50 + 50 = 100\\text{ m}$, tổng độ dịch chuyển $d = 0\\text{ m}$, tổng thời gian $t = 20 + 30 = 50\\text{ s}$.",
        steps: "Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{100}{50} = 2{,}0\\text{ m/s}$.<br/>Độ lớn vận tốc trung bình: $|\\vec{v}_{\\text{tb}}| = \\frac{|d|}{t} = \\frac{0}{50} = 0\\text{ m/s}$.",
        analysis: "Chọn <strong>A</strong>. Bẫy D ($2{,}08\\text{ m/s}$) xuất hiện khi lấy trung bình cộng hai tốc độ lượt đi ($2{,}5\\text{ m/s}$) và lượt về ($1{,}67\\text{ m/s}$); còn bẫy B đảo ngược khái niệm tốc độ và vận tốc."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Đồ thị độ dịch chuyển – thời gian ($d - t$) của một vật chuyển động thẳng dọc theo trục $Ox$ được cho như hình vẽ. Vật chuyển động thẳng đều ngược chiều dương trong khoảng thời gian nào?",
      image: "assets/images/ly10-vua/image3.png",
      options: [
        { key: "A", text: "Từ $t = 0$ đến $t = 3\\text{ s}$." },
        { key: "B", text: "Từ $t = 3\\text{ s}$ đến $t = 6\\text{ s}$." },
        { key: "C", text: "Từ $t = 6\\text{ s}$ đến $t = 8\\text{ s}$." },
        { key: "D", text: "Từ $t = 0$ đến $t = 6\\text{ s}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Trên đồ thị $d - t$, độ dốc (hệ số góc) của đoạn thẳng chính là vận tốc $v = \\frac{\\Delta d}{\\Delta t}$. Vật chuyển động thẳng đều ngược chiều dương khi đồ thị là đoạn thẳng đi xuống ($v < 0$).",
        steps: "- Từ $0$ đến $3\\text{ s}$: $d = 12\\text{ m}$ không đổi $\\Rightarrow$ vật đứng yên ($v = 0$).<br/>- Từ $3\\text{ s}$ đến $6\\text{ s}$: $d$ giảm đều từ $12\\text{ m}$ về $0\\text{ m}$ $\\Rightarrow v = \\frac{0 - 12}{6 - 3} = -4\\text{ m/s} < 0$ (thẳng đều ngược chiều dương).<br/>- Từ $6\\text{ s}$ đến $8\\text{ s}$: $d$ tăng đều từ $0$ lên $6\\text{ m}$ $\\Rightarrow v = +3\\text{ m/s} > 0$ (thẳng đều theo chiều dương).",
        analysis: "Chọn <strong>B</strong>. Đừng nhầm lẫn đoạn nằm ngang ($0 - 3\\text{ s}$) trên đồ thị $d-t$ là chuyển động thẳng đều — đó là trạng thái đứng yên."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Phát biểu nào sau đây <strong>sai</strong> khi nói về chuyển động thẳng nhanh dần đều?",
      options: [
        { key: "A", text: "Vectơ gia tốc có độ lớn không đổi và luôn cùng chiều với vectơ vận tốc." },
        { key: "B", text: "Tốc độ tức thời của vật tăng đều theo thời gian." },
        { key: "C", text: "Đồ thị vận tốc – thời gian ($v - t$) là một đoạn thẳng nằm ngang song song với trục $Ot$." },
        { key: "D", text: "Tích của gia tốc $a$ và vận tốc $v$ (trong cùng hệ trục tọa độ) luôn dương ($a \\cdot v > 0$)." }
      ],
      answer: "C",
      explanation: {
        summary: "Chuyển động thẳng nhanh dần đều có gia tốc không đổi và cùng chiều vận tốc ($a \\cdot v > 0$), nên vận tốc biến thiên bậc nhất theo thời gian.",
        steps: "Đồ thị $v - t$ của chuyển động thẳng nhanh dần đều phải là một đường thẳng <strong>xiên góc</strong> với trục $Ot$. Đường thẳng nằm ngang song song trục $Ot$ ứng với vận tốc không đổi, tức là chuyển động thẳng đều ($a = 0$).",
        analysis: "Chọn <strong>C</strong>. Đọc kỹ yêu cầu đề là tìm phát biểu <em>sai</em>."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Tại cùng một nơi gần mặt đất, hai viên bi sắt đặc có khối lượng $m_1 = 50\\text{ g}$ và $m_2 = 500\\text{ g}$ được thả rơi tự do đồng thời từ cùng một độ cao. Bỏ qua sức cản của không khí. Khi chạm đất,",
      options: [
        { key: "A", text: "viên bi $m_2$ có tốc độ lớn gấp $10$ lần viên bi $m_1$." },
        { key: "B", text: "viên bi $m_2$ có thời gian rơi nhỏ bằng $\\frac{1}{10}$ viên bi $m_1$." },
        { key: "C", text: "hai viên bi chạm đất cùng lúc với cùng một tốc độ." },
        { key: "D", text: "viên bi $m_1$ chạm đất trước vì có mức quán tính nhỏ hơn." }
      ],
      answer: "C",
      explanation: {
        summary: "Tại cùng một nơi trên Trái Đất, mọi vật rơi tự do đều có cùng gia tốc rơi tự do $g$, không phụ thuộc vào khối lượng của vật.",
        steps: "Thời gian rơi $t = \\sqrt{\\frac{2h}{g}}$ và tốc độ chạm đất $v = \\sqrt{2gh}$ đều không chứa khối lượng $m$. Do thả cùng độ cao $h$ cùng lúc nên hai viên bi chạm đất đồng thời với tốc độ như nhau.",
        analysis: "Chọn <strong>C</strong>. Đây là kết luận nổi tiếng của thí nghiệm Galilei, bác bỏ trực giác sai lầm rằng vật nặng hơn thì rơi nhanh hơn."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Một vật được ném ngang từ độ cao $h$ tại nơi có gia tốc rơi tự do $g$ (bỏ qua sức cản không khí). Nếu giữ nguyên tốc độ ném $v_0$ nhưng tăng độ cao nơi ném lên gấp $4$ lần ($4h$) thì thời gian chuyển động của vật cho đến khi chạm đất sẽ",
      options: [
        { key: "A", text: "tăng $4$ lần." },
        { key: "B", text: "tăng $2$ lần." },
        { key: "C", text: "tăng $16$ lần." },
        { key: "D", text: "không đổi." }
      ],
      answer: "B",
      explanation: {
        summary: "Thời gian chuyển động của vật ném ngang chỉ phụ thuộc vào độ cao $h$ và gia tốc trọng trường $g$, tỉ lệ thuận với $\\sqrt{h}$.",
        steps: "Ta có $t = \\sqrt{\\frac{2h}{g}}$.<br/>Khi $h' = 4h$: $t' = \\sqrt{\\frac{2(4h)}{g}} = 2\\sqrt{\\frac{2h}{g}} = 2t$.",
        analysis: "Chọn <strong>B</strong>. Lưu ý không nhầm sang tăng $4$ lần vì thời gian tỉ lệ với căn bậc hai của độ cao."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có cùng độ lớn $F_1 = F_2 = 40\\text{ N}$, góc hợp bởi hai vectơ lực là $60^\\circ$. Độ lớn hợp lực của hai lực này bằng",
      options: [
        { key: "A", text: "$40\\text{ N}$." },
        { key: "B", text: "$80\\text{ N}$." },
        { key: "C", text: "$40\\sqrt{2}\\text{ N}$." },
        { key: "D", text: "$40\\sqrt{3}\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Áp dụng công thức tổng hợp hai lực đồng quy cùng độ lớn $F_1 = F_2$: $F = 2F_1\\cos\\frac{\\alpha}{2}$ (hoặc công thức tổng quát).",
        steps: "$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos 60^\\circ} = \\sqrt{40^2 + 40^2 + 2 \\cdot 40 \\cdot 40 \\cdot 0{,}5} = \\sqrt{3 \\cdot 40^2} = 40\\sqrt{3}\\text{ N}$.",
        analysis: "Chọn <strong>D</strong>. Nên nhớ bộ 3 góc đặc biệt khi $F_1 = F_2 = F_0$: $\\alpha = 60^\\circ \\Rightarrow F = F_0\\sqrt{3}$; $\\alpha = 90^\\circ \\Rightarrow F = F_0\\sqrt{2}$; $\\alpha = 120^\\circ \\Rightarrow F = F_0$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Nội dung chính của định luật I Newton khẳng định rằng nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không thì",
      options: [
        { key: "A", text: "vật đang đứng yên sẽ bắt đầu chuyển động nhanh dần đều." },
        { key: "B", text: "vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều." },
        { key: "C", text: "vật đang chuyển động sẽ chuyển động chậm dần rồi dừng lại hẳn." },
        { key: "D", text: "vật luôn chuyển động tròn đều với tốc độ không đổi." }
      ],
      answer: "B",
      explanation: {
        summary: "Định luật I Newton (định luật quán tính) phát biểu về trạng thái chuyển động của vật khi hợp lực bằng không.",
        steps: "Khi $\\sum \\vec{F} = \\vec{0}$, vận tốc của vật không thay đổi ($\\vec{v} = \\text{const}$): nếu vật đang đứng yên sẽ tiếp tục đứng yên, nếu đang chuyển động sẽ tiếp tục chuyển động thẳng đều.",
        analysis: "Chọn <strong>B</strong>. Lực không phải là nguyên nhân duy trì chuyển động, mà là nguyên nhân làm thay đổi vận tốc (gây ra gia tốc)."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Nếu hợp lực tác dụng lên một vật có hướng không đổi và độ lớn tăng lên gấp $3$ lần (khối lượng vật không đổi) thì độ lớn gia tốc của vật sẽ",
      options: [
        { key: "A", text: "giảm đi $3$ lần." },
        { key: "B", text: "tăng lên $9$ lần." },
        { key: "C", text: "tăng lên $3$ lần." },
        { key: "D", text: "không thay đổi." }
      ],
      answer: "C",
      explanation: {
        summary: "Theo định luật II Newton, khi khối lượng $m$ không đổi, độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực tác dụng.",
        steps: "$a = \\frac{F}{m}$. Khi $F' = 3F$ và $m$ không đổi thì $a' = \\frac{3F}{m} = 3a$.",
        analysis: "Chọn <strong>C</strong>. Tránh nhầm sang tỉ lệ nghịch (A) hoặc tỉ lệ bình phương (B)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Lực và phản lực trong định luật III Newton luôn có đặc điểm",
      options: [
        { key: "A", text: "cùng bản chất, cùng giá, ngược chiều và cùng độ lớn." },
        { key: "B", text: "khác bản chất, cùng giá, ngược chiều và cùng độ lớn." },
        { key: "C", text: "cùng đặt vào một vật nên triệt tiêu lẫn nhau." },
        { key: "D", text: "xuất hiện nối tiếp nhau: lực xuất hiện trước, phản lực xuất hiện sau." }
      ],
      answer: "A",
      explanation: {
        summary: "Lực và phản lực là cặp lực tương tác giữa hai vật theo định luật III Newton.",
        steps: "Đặc điểm của lực và phản lực: xuất hiện và mất đi đồng thời; cùng bản chất vật lý; cùng giá, ngược chiều, cùng độ lớn; đặt vào hai vật khác nhau nên không cân bằng nhau.",
        analysis: "Chọn <strong>A</strong>. Các phương án B, C, D đều nêu sai một đặc tính cốt lõi của cặp lực – phản lực."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Một quyển từ điển đặt nằm yên trên mặt bàn nằm ngang. Xét trọng lực $\\vec{P}$ do Trái Đất tác dụng lên quyển từ điển và phản lực vuông góc $\\vec{N}$ do mặt bàn tác dụng lên quyển từ điển. Nhận định nào sau đây đúng?",
      options: [
        { key: "A", text: "$\\vec{P}$ và $\\vec{N}$ là một cặp lực – phản lực theo định luật III Newton." },
        { key: "B", text: "$\\vec{P}$ và $\\vec{N}$ là hai lực cân bằng vì cùng đặt lên quyển từ điển, cùng giá, ngược chiều và cùng độ lớn." },
        { key: "C", text: "$\\vec{P}$ luôn có độ lớn lớn hơn $\\vec{N}$ nên quyển từ điển mới đè lên bàn." },
        { key: "D", text: "$\\vec{P}$ và $\\vec{N}$ đặt vào hai vật khác nhau nên không thể cân bằng nhau." }
      ],
      answer: "B",
      explanation: {
        summary: "Cả $\\vec{P}$ (lực hấp dẫn) và $\\vec{N}$ (lực đàn hồi) đều tác dụng lên cùng một vật là quyển từ điển.",
        steps: "Vì quyển từ điển nằm yên nên hợp lực tác dụng lên nó bằng không: $\\vec{P} + \\vec{N} = \\vec{0}$. Do đó $\\vec{P}$ và $\\vec{N}$ là hai lực cân bằng (cùng đặt vào quyển từ điển, cùng giá, ngược chiều, cùng độ lớn).",
        analysis: "Chọn <strong>B</strong>. Bẫy kinh điển là phương án A: $\\vec{P}$ và $\\vec{N}$ KHÔNG phải cặp lực – phản lực vì chúng đặt vào cùng một vật và khác bản chất (phản lực của $\\vec{N}$ là áp lực từ điển đè lên mặt bàn)."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Trong các trường hợp sau, trường hợp nào lực ma sát đóng vai trò <strong>có lợi</strong>?",
      options: [
        { key: "A", text: "Ma sát trượt làm mòn ổ trục bánh xe máy sau thời gian dài sử dụng." },
        { key: "B", text: "Ma sát nghỉ giữa đế giày và mặt sàn giúp con người bước đi không bị trượt ngã." },
        { key: "C", text: "Ma sát trượt giữa xích xe đạp khô dầu với líp xe làm đạp xe nặng nề." },
        { key: "D", text: "Ma sát làm nóng và mài mòn chi tiết piston – xilanh trong động cơ." }
      ],
      answer: "B",
      explanation: {
        summary: "Lực ma sát có lợi khi giúp giữ vật không trượt hoặc tạo lực phát động giúp người và xe di chuyển; có hại khi làm mài mòn chi tiết máy và hao phí năng lượng.",
        steps: "Khi bước đi, chân đạp mặt sàn về phía sau, lực ma sát nghỉ của mặt sàn tác dụng lên đế giày hướng về phía trước giúp người tiến tới và không bị trượt ngã.",
        analysis: "Chọn <strong>B</strong>. Các trường hợp A, C, D đều là ma sát có hại cần giảm bằng bôi trơn hoặc ổ bi."
      }
    }
  ],

  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Một máy bay trực thăng cứu hộ đang bay ngang ở độ cao $h = 125\\text{ m}$ với tốc độ không đổi $180\\text{ km/h}$ thì thả một phao cứu sinh xuống vùng nước lặng bên dưới. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.",
      statements: [
        { key: "a", text: "Đối với mặt đất, chuyển động của phao cứu sinh là chuyển động ném ngang với tốc độ ban đầu $v_0 = 50\\text{ m/s}$.", answer: true },
        { key: "b", text: "Đối với người phi công ngồi trên trực thăng (trực thăng vẫn giữ nguyên vận tốc bay ngang), phao cứu sinh luôn nằm ngay trên đường thẳng đứng bên dưới trực thăng khi rơi.", answer: true },
        { key: "c", text: "Thời gian phao cứu sinh rơi từ lúc thả đến lúc chạm mặt nước là $5\\text{ s}$.", answer: true },
        { key: "d", text: "Để phao rơi trúng vị trí người gặp nạn, phi công phải thả phao khi khoảng cách theo phương ngang từ trực thăng đến người gặp nạn là $900\\text{ m}$.", answer: false }
      ],
      explanation: {
        summary: "Vật thả từ máy bay đang bay ngang sẽ có vận tốc đầu theo phương ngang bằng đúng vận tốc máy bay: $v_0 = 180\\text{ km/h} = 50\\text{ m/s}$.",
        steps: "a) <strong>Đúng</strong>: Đổi đơn vị $v_0 = \\frac{180}{3{,}6} = 50\\text{ m/s}$, vật chuyển động ném ngang so với mặt đất.<br/>b) <strong>Đúng</strong>: Trong suốt quá trình rơi (bỏ qua cản khí), thành phần vận tốc ngang của phao luôn bằng $v_0$ giống trực thăng nên tọa độ ngang của phao luôn trùng với trực thăng.<br/>c) <strong>Đúng</strong>: Thời gian rơi $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 125}{10}} = \\sqrt{25} = 5\\text{ s}$.<br/>d) <strong>Sai</strong>: Khoảng cách ngang cần thả trước là tầm bay xa $L = v_0 t = 50 \\cdot 5 = 250\\text{ m}$ (không phải $900\\text{ m}$).",
        analysis: "Bẫy ở ý d): lấy $180 \\cdot 5 = 900\\text{ m}$ do quên đổi $180\\text{ km/h}$ sang $\\text{m/s}$ trước khi nhân với $t = 5\\text{ s}$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Hai tàu kéo cùng lai dắt một chiếc xà lan chết máy dọc theo trục thẳng của một con kênh như hình vẽ. Mỗi tàu kéo bằng một dây cáp tạo với trục chuyển động của xà lan góc $30^\\circ$ về hai phía (góc hợp bởi hai dây cáp là $60^\\circ$), với độ lớn lực căng hai dây bằng nhau $F_1 = F_2 = 4000\\text{ N}$.",
      image: "assets/images/ly10-vua/image4.png",
      statements: [
        { key: "a", text: "Hai lực kéo $\\vec{F}_1$ và $\\vec{F}_2$ tác dụng lên xà lan là hai lực đồng quy.", answer: true },
        { key: "b", text: "Hợp lực của hai lực kéo $\\vec{F}_1$ và $\\vec{F}_2$ có hướng vuông góc với bờ kênh làm xà lan lao vào bờ.", answer: false },
        { key: "c", text: "Độ lớn hợp lực của hai tàu kéo tác dụng lên xà lan xấp xỉ bằng $6928\\text{ N}$.", answer: true },
        { key: "d", text: "Nếu xà lan chuyển động thẳng đều dọc theo con kênh dưới tác dụng của hai tàu kéo thì độ lớn lực cản của nước tác dụng lên xà lan bằng $8000\\text{ N}$.", answer: false }
      ],
      explanation: {
        summary: "Hai lực $\\vec{F}_1, \\vec{F}_2$ đồng quy tại mũi xà lan, đối xứng nhau qua trục con kênh với $F_1 = F_2 = 4000\\text{ N}$ và góc xen giữa $\\alpha = 60^\\circ$.",
        steps: "a) <strong>Đúng</strong>: Giá của hai lực cắt nhau tại điểm buộc dây ở mũi xà lan nên là hai lực đồng quy.<br/>b) <strong>Sai</strong>: Do $F_1 = F_2$ và đối xứng qua trục kênh nên hợp lực nằm dọc theo trục con kênh (đường phân giác), kéo xà lan đi thẳng chứ không lao vào bờ.<br/>c) <strong>Đúng</strong>: $F = 2F_1\\cos 30^\\circ = 2 \\cdot 4000 \\cdot \\frac{\\sqrt{3}}{2} = 4000\\sqrt{3} \\approx 6928\\text{ N}$.<br/>d) <strong>Sai</strong>: Khi xà lan chuyển động thẳng đều, lực cản của nước cân bằng với hợp lực kéo: $F_c = F \\approx 6928\\text{ N}$ (không phải $F_1 + F_2 = 8000\\text{ N}$).",
        analysis: "Chú ý ở ý d): nhiều bạn cộng đại số $4000 + 4000 = 8000\\text{ N}$ mà quên rằng hai lực kéo hợp với nhau góc $60^\\circ$ nên tổng hợp lực chỉ bằng $4000\\sqrt{3}\\text{ N}$."
      }
    }
  ],

  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một xe máy đang chạy với tốc độ $36\\text{ km/h}$ thì tăng ga chuyển động thẳng nhanh dần đều, sau $5\\text{ s}$ xe đạt tốc độ $72\\text{ km/h}$. Độ lớn gia tốc của xe máy bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "$\\text{m/s}^2$",
      answer: 2,
      displayAnswer: "2",
      tolerance: 0.05,
      explanation: {
        summary: "Đổi hai tốc độ từ $\\text{km/h}$ sang $\\text{m/s}$ rồi áp dụng công thức định nghĩa gia tốc $a = \\frac{v - v_0}{t}$.",
        steps: "Đổi đơn vị: $v_0 = 36\\text{ km/h} = 10\\text{ m/s}$; $v = 72\\text{ km/h} = 20\\text{ m/s}$.<br/>Gia tốc: $a = \\frac{v - v_0}{t} = \\frac{20 - 10}{5} = 2\\text{ m/s}^2$.",
        analysis: "Đáp số: <strong>2</strong>. Luôn đồng nhất đơn vị sang hệ SI ($\\text{m/s}$ và $\\text{s}$) trước khi tính gia tốc."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Dưới tác dụng của một hợp lực có độ lớn $18\\text{ N}$, một vật chuyển động với gia tốc có độ lớn $1{,}2\\text{ m/s}^2$. Khối lượng của vật đó bằng bao nhiêu $\\text{kg}$?",
      unit: "$\\text{kg}$",
      answer: 15,
      displayAnswer: "15",
      tolerance: 0.1,
      explanation: {
        summary: "Áp dụng định luật II Newton: $F = ma \\Rightarrow m = \\frac{F}{a}$.",
        steps: "$m = \\frac{18}{1{,}2} = 15\\text{ kg}$.",
        analysis: "Đáp số: <strong>15</strong>. Kiểm tra lại đơn vị: $\\frac{\\text{N}}{\\text{m/s}^2} = \\text{kg}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một tấm biển quảng cáo nặng $8\\text{ kg}$ được treo đứng yên cân bằng bằng hai sợi dây cáp nhẹ tạo với nhau một góc vuông ($90^\\circ$), trong đó dây thứ nhất hợp với phương ngang góc $30^\\circ$ và dây thứ hai hợp với phương ngang góc $60^\\circ$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực căng của sợi dây thứ nhất (dây hợp với phương ngang góc $30^\\circ$) bằng bao nhiêu $\\text{N}$?",
      unit: "$\\text{N}$",
      answer: 40,
      displayAnswer: "40",
      tolerance: 0.1,
      explanation: {
        summary: "Tấm biển cân bằng dưới tác dụng của $\\vec{P}$, $\\vec{T}_1$ và $\\vec{T}_2$ với $\\vec{T}_1 \\perp \\vec{T}_2$. Hợp lực $\\vec{T}_{12}$ cân bằng với $\\vec{P}$ nên thẳng đứng hướng lên và có độ lớn $P = 80\\text{ N}$.",
        steps: "Trọng lượng: $P = mg = 8 \\cdot 10 = 80\\text{ N}$.<br/>Do dây 1 hợp phương ngang góc $30^\\circ$ nên nó hợp với phương thẳng đứng góc $60^\\circ$. Trong hình chữ nhật lực tạo bởi $\\vec{T}_1, \\vec{T}_2$ có đường chéo bằng $P$:<br/>$T_1 = P \\cos 60^\\circ = 80 \\cdot 0{,}5 = 40\\text{ N}$.<br/>(Hoặc chiếu hệ phương trình: $T_1 \\cos 30^\\circ = T_2 \\cos 60^\\circ \\Rightarrow T_2 = T_1\\sqrt{3}$; $T_1 \\sin 30^\\circ + T_2 \\sin 60^\\circ = P \\Rightarrow 2T_1 = 80 \\Rightarrow T_1 = 40\\text{ N}$.)",
        analysis: "Đáp số: <strong>40</strong>. Dây nằm nghiêng gần phương thẳng đứng hơn (dây 2, góc $60^\\circ$ với ngang) sẽ chịu lực căng lớn hơn ($T_2 = 40\\sqrt{3} \\approx 69{,}3\\text{ N}$), còn dây 1 chịu lực nhỏ hơn ($40\\text{ N}$)."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một ô tô có khối lượng $1{,}6\\text{ tấn}$ đang chuyển động thẳng đều trên mặt đường nằm ngang với hệ số ma sát giữa bánh xe và mặt đường là $\\mu = 0{,}05$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực phát động của động cơ ô tô lúc này bằng bao nhiêu $\\text{N}$?",
      unit: "$\\text{N}$",
      answer: 800,
      displayAnswer: "800",
      tolerance: 1,
      explanation: {
        summary: "Ô tô chuyển động thẳng đều ($a = 0$) nên lực phát động cân bằng với lực ma sát trên mặt đường nằm ngang.",
        steps: "Đổi khối lượng: $m = 1{,}6\\text{ tấn} = 1600\\text{ kg}$.<br/>Lực phát động: $F = F_{\\text{ms}} = \\mu N = \\mu mg = 0{,}05 \\cdot 1600 \\cdot 10 = 800\\text{ N}$.",
        analysis: "Đáp số: <strong>800</strong>. Đừng quên đổi $1{,}6\\text{ tấn} = 1600\\text{ kg}$ trước khi thay vào công thức."
      }
    }
  ],

  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Một vật nhỏ được thả rơi tự do từ đỉnh một tháp cao xuống mặt đất và chạm đất sau thời gian $6\\text{ s}$. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.<br/>a) Tính độ cao của tháp và tốc độ của vật khi vừa chạm đất. (0,5 điểm)<br/>b) Tính độ cao của vật so với mặt đất tại thời điểm $2\\text{ s}$ kể từ lúc thả và thời gian để vật rơi hết nửa độ cao cuối cùng của tháp (làm tròn đến chữ số hàng phần trăm). (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a1) Độ cao $h$ của tháp",
          unit: "$\\text{m}$",
          points: 0.25,
          isBonus: false,
          answer: 180,
          displayAnswer: "180",
          tolerance: 0.2
        },
        {
          id: "p4-1-a2",
          label: "a2) Tốc độ $v$ của vật khi vừa chạm đất",
          unit: "$\\text{m/s}$",
          points: 0.25,
          isBonus: false,
          answer: 60,
          displayAnswer: "60",
          tolerance: 0.1
        },
        {
          id: "p4-1-b1",
          label: "b1) Độ cao $h_1$ của vật so với mặt đất tại $t = 2\\text{ s}$",
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false,
          answer: 160,
          displayAnswer: "160",
          tolerance: 0.2
        },
        {
          id: "p4-1-b2",
          label: "b2) Thời gian $\\Delta t$ để vật rơi hết nửa độ cao cuối cùng của tháp",
          unit: "$\\text{s}$",
          points: 0.5,
          isBonus: false,
          answer: 1.76,
          displayAnswer: "1,76",
          tolerance: 0.02
        }
      ],
      explanation: {
        summary: "Áp dụng các công thức rơi tự do $h = \\frac{1}{2}gt^2$ và $v = gt$. Chú ý phân biệt 'quãng đường rơi được' với 'độ cao so với mặt đất'.",
        steps: "a) Độ cao của tháp: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot 6^2 = 180\\text{ m}$.<br/>Tốc độ vừa chạm đất: $v = gt = 10 \\cdot 6 = 60\\text{ m/s}$.<br/>b) Quãng đường vật rơi được trong $2\\text{ s}$ đầu: $s_1 = \\frac{1}{2} \\cdot 10 \\cdot 2^2 = 20\\text{ m}$.<br/>Độ cao so với mặt đất tại $t = 2\\text{ s}$: $h_1 = h - s_1 = 180 - 20 = 160\\text{ m}$.<br/>Thời gian rơi nửa độ cao đầu tiên ($h/2 = 90\\text{ m}$): $t_{\\text{đầu}} = \\sqrt{\\frac{2 \\cdot 90}{10}} = \\sqrt{18} = 3\\sqrt{2} \\approx 4{,}24\\text{ s}$.<br/>Thời gian rơi nửa độ cao cuối cùng: $\\Delta t = t - t_{\\text{đầu}} = 6 - 3\\sqrt{2} \\approx 1{,}76\\text{ s}$.",
        analysis: "Hai bẫy phổ biến ở câu b): (1) trả lời $20\\text{ m}$ (quãng đường rơi) thay vì $160\\text{ m}$ (độ cao còn lại so với mặt đất); (2) chia đôi thời gian thành $3\\text{ s}$ cho nửa độ cao cuối (sai vì vật càng rơi càng nhanh)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một kiện hàng có khối lượng $m = 10\\text{ kg}$ đặt đứng yên trên mặt sàn nằm ngang, được kéo trượt bằng một lực không đổi $F_k = 35\\text{ N}$ theo phương ngang. Hệ số ma sát trượt giữa kiện hàng và mặt sàn là $\\mu_t = 0{,}15$. Lấy $g = 10\\text{ m/s}^2$.<br/>a) Vẽ hình biểu diễn các lực tác dụng lên kiện hàng và tính gia tốc chuyển động của kiện hàng. (1,0 điểm)<br/>b) Sau khi kéo được $3\\text{ s}$, người ta ngừng tác dụng lực kéo $F_k$. Tính quãng đường kiện hàng còn trượt thêm được kể từ lúc ngừng kéo cho đến khi dừng hẳn. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a1) Độ lớn lực ma sát trượt $F_{\\text{mst}}$ tác dụng lên kiện hàng",
          unit: "$\\text{N}$",
          points: 0.5,
          isBonus: false,
          answer: 15,
          displayAnswer: "15",
          tolerance: 0.1
        },
        {
          id: "p4-2-a2",
          label: "a2) Gia tốc $a_1$ của kiện hàng trong giai đoạn có lực kéo",
          unit: "$\\text{m/s}^2$",
          points: 0.5,
          isBonus: false,
          answer: 2,
          displayAnswer: "2",
          tolerance: 0.05
        },
        {
          id: "p4-2-b",
          label: "b) Quãng đường $s_2$ kiện hàng trượt thêm sau khi ngừng kéo cho đến khi dừng hẳn",
          unit: "$\\text{m}$",
          points: 0.5,
          isBonus: false,
          answer: 12,
          displayAnswer: "12",
          tolerance: 0.1
        }
      ],
      explanation: {
        summary: "Bài toán gồm hai giai đoạn chuyển động thẳng biến đổi đều: giai đoạn 1 tăng tốc dưới tác dụng của $\\vec{F}_k$ và $\\vec{F}_{\\text{mst}}$; giai đoạn 2 chậm dần đều chỉ còn $\\vec{F}_{\\text{mst}}$ sau khi ngừng kéo.",
        steps: "a) Chọn $Ox$ theo chiều chuyển động, $Oy$ hướng lên:<br/>- $N = P = mg = 10 \\cdot 10 = 100\\text{ N} \\Rightarrow F_{\\text{mst}} = \\mu_t N = 0{,}15 \\cdot 100 = 15\\text{ N}$.<br/>- Gia tốc giai đoạn 1: $a_1 = \\frac{F_k - F_{\\text{mst}}}{m} = \\frac{35 - 15}{10} = 2\\text{ m/s}^2$.<br/>b) Tốc độ kiện hàng tại thời điểm ngừng kéo ($t_1 = 3\\text{ s}$):<br/>$v_1 = v_0 + a_1 t_1 = 0 + 2 \\cdot 3 = 6\\text{ m/s}$.<br/>Sau khi ngừng kéo, chỉ còn lực ma sát trượt cản trở chuyển động:<br/>$a_2 = \\frac{-F_{\\text{mst}}}{m} = \\frac{-15}{10} = -1{,}5\\text{ m/s}^2$.<br/>Quãng đường trượt thêm đến khi dừng ($v_2 = 0$):<br/>$s_2 = \\frac{v_2^2 - v_1^2}{2a_2} = \\frac{0 - 6^2}{2 \\cdot (-1{,}5)} = \\frac{-36}{-3} = 12\\text{ m}$.",
        analysis: "Mấu chốt của bài toán hai giai đoạn là vận tốc cuối giai đoạn 1 ($v_1 = 6\\text{ m/s}$) trở thành vận tốc đầu của giai đoạn 2, và gia tốc giai đoạn 2 đổi giá trị thành $a_2 = -\\mu_t g = -1{,}5\\text{ m/s}^2$."
      }
    }
  ]
};
