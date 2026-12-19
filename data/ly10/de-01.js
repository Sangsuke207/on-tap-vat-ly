window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-01"] = {
  id: "ly10-de-01",
  grade: 10,
  title: "Đề 01 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 4 Đề Dễ – Đề số 1",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$ (trừ khi câu hỏi nêu giá trị khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Khi vật chuyển động từ vị trí M đến vị trí N theo một đường cong bất kì, độ dịch chuyển của vật là đại lượng",
      options: [
        { key: "A", text: "vô hướng, luôn dương và có độ lớn bằng chiều dài quỹ đạo từ M đến N." },
        { key: "B", text: "vectơ, nối từ điểm đầu M đến điểm cuối N, cho biết độ dài và hướng sự thay đổi vị trí của vật." },
        { key: "C", text: "vectơ, luôn hướng tiếp tuyến với quỹ đạo chuyển động tại mọi thời điểm." },
        { key: "D", text: "vô hướng, cho biết mức độ nhanh hay chậm của chuyển động từ M đến N." }
      ],
      answer: "B",
      explanation: {
        summary: "Độ dịch chuyển $\\vec{d}$ là đại lượng vectơ nối từ vị trí đầu M đến vị trí cuối N, đặc trưng cho cả độ dài lẫn hướng của sự thay đổi vị trí.",
        steps: [
          "Định nghĩa: Độ dịch chuyển là vectơ $\\vec{d} = \\overrightarrow{MN}$ có gốc tại vị trí ban đầu M và ngọn tại vị trí cuối N.",
          "Độ lớn của độ dịch chuyển bằng khoảng cách theo đường thẳng giữa M và N, không phụ thuộc vào hình dạng đường cong quỹ đạo."
        ],
        analysis: "Bẫy thường gặp: Phương án A mô tả quãng đường đi được $s$; phương án C mô tả hướng của vectơ vận tốc tức thời $\\vec{v}$; phương án D mô tả tốc độ."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Một shipper chạy xe máy giao hàng trên đoạn đường thẳng: chặng đầu đi được $1,2\\text{ km}$ trong $2\\text{ phút}$, sau đó dừng chờ đèn đỏ mất $1\\text{ phút}$, rồi đi tiếp chặng sau dài $1,8\\text{ km}$ trong $2\\text{ phút}$. Tốc độ trung bình của shipper trên toàn bộ hành trình (tính cả thời gian chờ đèn đỏ) là",
      options: [
        { key: "A", text: "$12,5\\text{ m/s}$." },
        { key: "B", text: "$10,0\\text{ m/s}$." },
        { key: "C", text: "$15,0\\text{ m/s}$." },
        { key: "D", text: "$600\\text{ m/s}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Tốc độ trung bình bằng tổng quãng đường chia cho tổng thời gian của cả hành trình (bao gồm cả thời gian dừng chờ).",
        steps: [
          "Đổi đơn vị: $s_1 = 1,2\\text{ km} = 1200\\text{ m}$; $s_2 = 1,8\\text{ km} = 1800\\text{ m}$.",
          "Tổng quãng đường đi được: $s = s_1 + s_2 = 1200 + 1800 = 3000\\text{ m}$.",
          "Tổng thời gian (kể cả thời gian chờ đèn đỏ): $t = 2 + 1 + 2 = 5\\text{ phút} = 5 \\times 60 = 300\\text{ s}$.",
          "Tốc độ trung bình: $v_{\\text{tb}} = \\frac{s}{t} = \\frac{3000}{300} = 10,0\\text{ m/s}$."
        ],
        analysis: "Bẫy: Nếu quên cộng $1\\text{ phút}$ chờ đèn đỏ sẽ ra $3000 / 240 = 12,5\\text{ m/s}$ (đáp án A); nếu quên đổi phút sang giây sẽ ra $3000 / 5 = 600\\text{ m/phút}$ (nhầm thành đáp án D)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Một xe mô hình chuyển động thẳng dọc theo trục $Ox$ có đồ thị độ dịch chuyển – thời gian ($d - t$) như hình vẽ. Phát biểu nào sau đây đúng?",
      image: "assets/images/ly10-de/image1.png",
      options: [
        { key: "A", text: "Trong $2\\text{ s}$ đầu, xe chuyển động thẳng nhanh dần đều với gia tốc $3\\text{ m/s}^2$." },
        { key: "B", text: "Từ $t = 2\\text{ s}$ đến $t = 4\\text{ s}$, xe chuyển động thẳng đều với vận tốc $10\\text{ m/s}$." },
        { key: "C", text: "Tại thời điểm $t = 9\\text{ s}$, xe quay trở về đúng vị trí xuất phát ban đầu." },
        { key: "D", text: "Tổng quãng đường xe đi được trong $10\\text{ s}$ là $18\\text{ m}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Đọc đồ thị $d - t$: đoạn thẳng nghiêng ứng với chuyển động thẳng đều, đoạn nằm ngang ứng với trạng thái đứng yên; tổng quãng đường là tổng độ lớn các đoạn dịch chuyển ở từng giai đoạn.",
        steps: [
          "Từ $t = 0$ đến $t = 2\\text{ s}$: $d$ tăng đều từ $4\\text{ m}$ lên $10\\text{ m} \\Rightarrow$ xe chuyển động thẳng đều với $v_1 = \\frac{10 - 4}{2} = 3\\text{ m/s}$, đi được $s_1 = 6\\text{ m}$.",
          "Từ $t = 2\\text{ s}$ đến $t = 4\\text{ s}$: đồ thị nằm ngang tại $d = 10\\text{ m} \\Rightarrow$ xe đứng yên ($v_2 = 0$, $s_2 = 0$).",
          "Từ $t = 4\\text{ s}$ đến $t = 10\\text{ s}$: $d$ giảm đều từ $10\\text{ m}$ xuống $-2\\text{ m}$ (đi qua $d = 0$ lúc $t = 9\\text{ s}$) $\\Rightarrow$ xe đi ngược chiều dương, quãng đường $s_3 = |{-2} - 10| = 12\\text{ m}$.",
          "Tổng quãng đường trong $10\\text{ s}$: $s = s_1 + s_2 + s_3 = 6 + 0 + 12 = 18\\text{ m}$."
        ],
        analysis: "A sai vì nhầm đồ thị $d - t$ với đồ thị $v - t$ (đường thẳng xiên trên $d - t$ là chuyển động thẳng đều, không phải nhanh dần đều). B sai vì đoạn nằm ngang là đứng yên. C sai vì vị trí xuất phát ban đầu ở $d_0 = 4\\text{ m}$, còn lúc $t = 9\\text{ s}$ xe đi qua gốc toạ độ $d = 0$."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong chuyển động thẳng biến đổi đều dọc theo trục $Ox$, gọi $v_0$ và $v$ lần lượt là vận tốc ở thời điểm đầu và thời điểm $t$, $a$ là gia tốc và $d$ là độ dịch chuyển. Hệ thức liên hệ độc lập với thời gian nào sau đây đúng?",
      options: [
        { key: "A", text: "$v^2 + v_0^2 = 2ad$." },
        { key: "B", text: "$v - v_0 = 2ad$." },
        { key: "C", text: "$v^2 - v_0^2 = 2ad$." },
        { key: "D", text: "$v_0^2 - v^2 = 2ad$." }
      ],
      answer: "C",
      explanation: {
        summary: "Công thức độc lập thời gian trong chuyển động thẳng biến đổi đều là $v^2 - v_0^2 = 2ad$.",
        steps: [
          "Từ $v = v_0 + at \\Rightarrow t = \\frac{v - v_0}{a}$.",
          "Thay vào công thức độ dịch chuyển $d = \\frac{v + v_0}{2} \\cdot t = \\frac{v^2 - v_0^2}{2a}$.",
          "Suy ra hệ thức độc lập thời gian: $v^2 - v_0^2 = 2ad$."
        ],
        analysis: "Lưu ý thứ tự hiệu bình phương: vận tốc sau bình phương trừ vận tốc đầu bình phương ($v^2 - v_0^2$), không đảo dấu thành $v_0^2 - v^2$ hay đổi thành dấu cộng."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Đặc điểm nào sau đây không phải là đặc điểm của chuyển động rơi tự do tại một nơi gần mặt đất?",
      options: [
        { key: "A", text: "Phương chuyển động là phương thẳng đứng." },
        { key: "B", text: "Chiều chuyển động là chiều từ trên xuống dưới." },
        { key: "C", text: "Là chuyển động thẳng nhanh dần đều." },
        { key: "D", text: "Tại cùng một nơi, vật có khối lượng càng lớn thì rơi với gia tốc càng lớn." }
      ],
      answer: "D",
      explanation: {
        summary: "Tại cùng một nơi gần mặt đất, mọi vật rơi tự do đều có cùng gia tốc rơi tự do $g$, hoàn toàn không phụ thuộc vào khối lượng của vật.",
        steps: [
          "Khi vật chỉ chịu tác dụng của trọng lực $P = mg$, theo định luật II Newton: $a = \\frac{P}{m} = \\frac{mg}{m} = g$.",
          "Khối lượng $m$ bị triệt tiêu, nên vật nặng hay nhẹ đều rơi với cùng gia tốc $g$."
        ],
        analysis: "Nhầm lẫn phổ biến do cảm giác trực giác khi có lực cản không khí (tờ giấy rơi chậm hơn viên đá). Trong điều kiện rơi tự do (bỏ qua sức cản không khí), tất cả các vật rơi như nhau."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Một vật nhỏ được ném theo phương ngang với tốc độ ban đầu $v_0$ từ độ cao $h$ so với mặt đất. Bỏ qua sức cản không khí, gọi $g$ là gia tốc rơi tự do. Nếu giữ nguyên độ cao $h$ nhưng tăng $v_0$ lên gấp đôi thì thời gian từ lúc ném đến lúc vật chạm đất sẽ",
      options: [
        { key: "A", text: "tăng gấp đôi." },
        { key: "B", text: "tăng $\\sqrt{2}$ lần." },
        { key: "C", text: "không thay đổi." },
        { key: "D", text: "giảm một nửa." }
      ],
      answer: "C",
      explanation: {
        summary: "Thời gian chuyển động của vật ném ngang chỉ phụ thuộc vào độ cao $h$ và gia tốc trọng trường $g$, không phụ thuộc vào vận tốc ném ngang $v_0$.",
        steps: [
          "Theo phương thẳng đứng, vật chuyển động rơi tự do nên: $h = \\frac{1}{2}gt^2$.",
          "Suy ra thời gian chạm đất: $t = \\sqrt{\\frac{2h}{g}}$.",
          "Vì $h$ và $g$ không đổi nên khi tăng $v_0$ lên gấp đôi, thời gian $t$ vẫn không thay đổi (chỉ có tầm bay xa $L = v_0 t$ tăng gấp đôi)."
        ],
        analysis: "Học sinh hay nhầm lẫn giữa thời gian bay $t$ và tầm bay xa $L$. Khi tăng $v_0$ gấp đôi thì $L$ tăng gấp đôi, còn $t$ giữ nguyên."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một chất điểm chịu tác dụng đồng thời của ba lực đồng quy $\\vec{F}_1$, $\\vec{F}_2$, $\\vec{F}_3$ cùng nằm trong một mặt phẳng. Biết $\\vec{F}_1$ và $\\vec{F}_2$ cùng phương, ngược chiều có độ lớn lần lượt là $45\\text{ N}$ và $21\\text{ N}$; lực $\\vec{F}_3$ vuông góc với phương của $\\vec{F}_1$ và có độ lớn $10\\text{ N}$. Độ lớn hợp lực của ba lực trên là",
      options: [
        { key: "A", text: "$26\\text{ N}$." },
        { key: "B", text: "$34\\text{ N}$." },
        { key: "C", text: "$68\\text{ N}$." },
        { key: "D", text: "$14\\text{ N}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Tổng hợp hai lực cùng phương ngược chiều trước, sau đó tổng hợp kết quả với lực vuông góc thứ ba bằng định lí Pythagore.",
        steps: [
          "Tổng hợp $\\vec{F}_1$ và $\\vec{F}_2$ cùng phương, ngược chiều: $F_{12} = |F_1 - F_2| = |45 - 21| = 24\\text{ N}$ (cùng hướng với $\\vec{F}_1$).",
          "Vì $\\vec{F}_3 \\perp \\vec{F}_{12}$ nên độ lớn hợp lực tổng cộng là: $F = \\sqrt{F_{12}^2 + F_3^2} = \\sqrt{24^2 + 10^2} = \\sqrt{576 + 100} = \\sqrt{676} = 26\\text{ N}$."
        ],
        analysis: "Bẫy: Nếu cộng đại số $24 + 10 = 34\\text{ N}$ (đáp án B) hoặc trừ $24 - 10 = 14\\text{ N}$ (đáp án D) là sai vì $\\vec{F}_3$ vuông góc chứ không cùng phương với $\\vec{F}_{12}$."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Theo định luật I Newton, nếu một vật đang chuyển động mà hợp lực của tất cả các lực tác dụng lên vật đột ngột bằng không thì vật sẽ",
      options: [
        { key: "A", text: "dừng lại ngay lập tức." },
        { key: "B", text: "chuyển động chậm dần đều rồi dừng lại." },
        { key: "C", text: "tiếp tục chuyển động thẳng đều với vận tốc hiện có." },
        { key: "D", text: "tiếp tục chuyển động nhanh dần đều theo hướng cũ." }
      ],
      answer: "C",
      explanation: {
        summary: "Theo định luật I Newton (định luật quán tính), khi hợp lực tác dụng lên vật bằng không, vật giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều.",
        steps: [
          "Định luật I Newton: Nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều.",
          "Vì vật đang chuyển động nên khi hợp lực bằng không, nó tiếp tục chuyển động thẳng đều với vận tốc hiện có."
        ],
        analysis: "Thực tế ta thấy xe tắt máy rồi dừng lại là do vẫn còn lực ma sát và lực cản không khí (hợp lực khác không), không phải vì hết lực kéo."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Theo định luật II Newton, gia tốc của một vật có khối lượng không đổi luôn",
      options: [
        { key: "A", text: "ngược hướng với hợp lực tác dụng và có độ lớn tỉ lệ thuận với khối lượng của vật." },
        { key: "B", text: "cùng hướng với hợp lực tác dụng và có độ lớn tỉ lệ thuận với độ lớn hợp lực đó." },
        { key: "C", text: "cùng hướng với vận tốc của vật và có độ lớn tỉ lệ nghịch với hợp lực tác dụng." },
        { key: "D", text: "vuông góc với hợp lực tác dụng và có độ lớn không phụ thuộc vào khối lượng." }
      ],
      answer: "B",
      explanation: {
        summary: "Biểu thức định luật II Newton $\\vec{a} = \\frac{\\vec{F}}{m}$ cho thấy $\\vec{a}$ luôn cùng hướng với hợp lực $\\vec{F}$ và có độ lớn tỉ lệ thuận với $F$, tỉ lệ nghịch với khối lượng $m$.",
        steps: [
          "Xét biểu thức vectơ: $\\vec{a} = \\frac{\\vec{F}}{m}$.",
          "Vì khối lượng $m > 0$ là đại lượng vô hướng dương nên vectơ gia tốc $\\vec{a}$ luôn cùng hướng với vectơ hợp lực $\\vec{F}$.",
          "Khi khối lượng $m$ không đổi, độ lớn $a = \\frac{F}{m}$ tỉ lệ thuận với độ lớn hợp lực $F$."
        ],
        analysis: "Tránh nhầm ở phương án C: gia tốc không nhất thiết cùng hướng với vận tốc (khi chuyển động chậm dần đều, $\\vec{a}$ ngược hướng với $\\vec{v}$)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Xét cặp lực và phản lực xuất hiện khi hai vật A và B tương tác với nhau theo định luật III Newton. Nhận định nào sau đây đúng?",
      options: [
        { key: "A", text: "Hai lực này đặt vào cùng một vật nên tự cân bằng nhau." },
        { key: "B", text: "Hai lực này có cùng phương, cùng chiều và cùng độ lớn." },
        { key: "C", text: "Hai lực này xuất hiện và mất đi đồng thời, đặt vào hai vật khác nhau." },
        { key: "D", text: "Vật nào có khối lượng lớn hơn thì tác dụng lực có độ lớn lớn hơn." }
      ],
      answer: "C",
      explanation: {
        summary: "Cặp lực – phản lực trong định luật III Newton luôn cùng phương, ngược chiều, cùng độ lớn, xuất hiện và mất đi đồng thời, và đặt vào hai vật khác nhau nên không cân bằng nhau.",
        steps: [
          "Khi vật A tác dụng lên vật B lực $\\vec{F}_{AB}$ thì vật B đồng thời tác dụng lại vật A lực $\\vec{F}_{BA} = -\\vec{F}_{AB}$.",
          "Điểm đặt của $\\vec{F}_{AB}$ ở trên B, còn điểm đặt của $\\vec{F}_{BA}$ ở trên A."
        ],
        analysis: "A sai vì hai lực đặt lên hai vật khác nhau nên không triệt tiêu nhau. B sai vì chúng ngược chiều. D sai vì độ lớn lực tương tác luôn bằng nhau bất kể khối lượng hai vật."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Khi vận động viên đua thuyền dùng mái chèo đẩy nước về phía sau với một lực có độ lớn $120\\text{ N}$ thì thuyền tiến về phía trước. Lực trực tiếp đẩy thuyền (cùng người và mái chèo) tiến về phía trước là",
      options: [
        { key: "A", text: "lực của tay vận động viên tác dụng vào mái chèo, độ lớn $120\\text{ N}$." },
        { key: "B", text: "phản lực của nước tác dụng vào mái chèo, độ lớn $120\\text{ N}$ hướng về phía trước." },
        { key: "C", text: "lực cản của không khí tác dụng vào thuyền, độ lớn nhỏ hơn $120\\text{ N}$." },
        { key: "D", text: "lực của mái chèo tác dụng vào nước, độ lớn $120\\text{ N}$ hướng về phía trước." }
      ],
      answer: "B",
      explanation: {
        summary: "Theo định luật III Newton, mái chèo đẩy nước về phía sau $120\\text{ N}$ thì nước đẩy ngược lại mái chèo (gắn với hệ thuyền – người) một phản lực $120\\text{ N}$ hướng về phía trước.",
        steps: [
          "Lực tác dụng: mái chèo đẩy nước về phía sau với độ lớn $F = 120\\text{ N}$ (đặt vào nước).",
          "Phản lực: nước đẩy lại mái chèo về phía trước với độ lớn $F' = 120\\text{ N}$ (đặt vào hệ thuyền – người – mái chèo).",
          "Chính ngoại lực do nước tác dụng lên mái chèo này làm cả hệ tiến về phía trước."
        ],
        analysis: "Lực tay người tác dụng lên mái chèo (phương án A) chỉ là nội lực trong hệ thuyền – người – mái chèo nên không thể tự đẩy hệ tiến tới."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Khi một thùng gỗ đang trượt trên mặt sàn nằm ngang, hệ số ma sát trượt giữa thùng gỗ và mặt sàn phụ thuộc vào",
      options: [
        { key: "A", text: "diện tích mặt đáy của thùng gỗ." },
        { key: "B", text: "vật liệu và tình trạng hai bề mặt tiếp xúc." },
        { key: "C", text: "tốc độ trượt nhanh hay chậm của thùng gỗ." },
        { key: "D", text: "độ lớn của lực kéo tác dụng lên thùng gỗ." }
      ],
      answer: "B",
      explanation: {
        summary: "Hệ số ma sát trượt $\\mu_t$ chỉ phụ thuộc vào bản chất vật liệu và tình trạng bề mặt (độ nhám, độ ẩm, chất bôi trơn...) của hai mặt tiếp xúc.",
        steps: [
          "Công thức lực ma sát trượt: $F_{\\text{mst}} = \\mu_t N$.",
          "Thực nghiệm cho thấy $\\mu_t$ gần như không phụ thuộc vào diện tích mặt tiếp xúc, tốc độ trượt hay độ lớn lực kéo."
        ],
        analysis: "Học sinh thường nhầm diện tích tiếp xúc lớn hơn thì ma sát lớn hơn, nhưng thực tế diện tích tăng thì áp suất giảm tương ứng nên tổng lực ma sát trượt và hệ số $\\mu_t$ không đổi."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Từ mép một ban công cao $h = 45\\text{ m}$ so với mặt đất phẳng ngang, một máy bắn bóng tập tennis bắn một quả bóng theo phương ngang với tốc độ ban đầu $v_0 = 20\\text{ m/s}$ như hình vẽ. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.",
      image: "assets/images/ly10-de/image2.png",
      statements: [
        {
          key: "a",
          text: "Quỹ đạo chuyển động của quả bóng trong không khí là một nhánh parabol.",
          answer: true,
          explanation: "Phương trình quỹ đạo của vật ném ngang có dạng $y = \\frac{g}{2v_0^2}x^2$, là một nhánh của đường parabol."
        },
        {
          key: "b",
          text: "Trong suốt quá trình bay, thành phần vận tốc theo phương ngang của quả bóng tăng đều theo thời gian.",
          answer: false,
          explanation: "Do bỏ qua sức cản không khí, theo phương ngang không có lực tác dụng nên quả bóng chuyển động thẳng đều với $v_x = v_0 = 20\\text{ m/s}$ không đổi."
        },
        {
          key: "c",
          text: "Thời gian chuyển động của quả bóng từ lúc bắn đến lúc chạm đất là $3\\text{ s}$ và tầm xa $L = 60\\text{ m}$.",
          answer: true,
          explanation: "Ta có $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 45}{10}} = 3\\text{ s}$ và $L = v_0 t = 20 \\cdot 3 = 60\\text{ m}$."
        },
        {
          key: "d",
          text: "Tốc độ của quả bóng ngay trước khi chạm đất xấp xỉ bằng $36,1\\text{ m/s}$.",
          answer: true,
          explanation: "Khi chạm đất: $v_x = 20\\text{ m/s}$ và $v_y = gt = 10 \\cdot 3 = 30\\text{ m/s}$, suy ra $v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{20^2 + 30^2} = \\sqrt{1300} \\approx 36,1\\text{ m/s}$."
        }
      ],
      explanation: {
        summary: "Phân tích chuyển động ném ngang thành hai chuyển động độc lập: thẳng đều theo phương ngang ($Ox$) và rơi tự do theo phương thẳng đứng ($Oy$).",
        steps: [
          "Phương trình toạ độ: $x = v_0 t = 20t$ và $y = \\frac{1}{2}gt^2 = 5t^2 \\Rightarrow y = \\frac{1}{80}x^2$ (nhánh parabol).",
          "Thời gian bay: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{90}{10}} = 3\\text{ s}$.",
          "Tầm bay xa: $L = v_0 t = 20 \\times 3 = 60\\text{ m}$.",
          "Vận tốc chạm đất: $v = \\sqrt{v_0^2 + (gt)^2} = \\sqrt{400 + 900} = 10\\sqrt{13} \\approx 36,06 \\approx 36,1\\text{ m/s}$."
        ],
        analysis: "Lưu ý ý d: không cộng đại số $v_0 + v_y = 50\\text{ m/s}$ mà phải tổng hợp vuông góc theo Pythagore vì $\\vec{v}_x \\perp \\vec{v}_y$."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Hai công nhân dùng hai sợi dây cáp kéo một kiện hàng trượt trên sàn nhà xưởng với hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ nằm ngang, có độ lớn lần lượt là $F_1 = 90\\text{ N}$ và $F_2 = 120\\text{ N}$.",
      statements: [
        {
          key: "a",
          text: "Phép thay thế hai lực $\\vec{F}_1$ và $\\vec{F}_2$ bằng một lực $\\vec{F}$ duy nhất có tác dụng giống hệt như hai lực ấy gọi là phép tổng hợp lực.",
          answer: true,
          explanation: "Đây là định nghĩa chính xác của phép tổng hợp lực trong vật lí."
        },
        {
          key: "b",
          text: "Hai lực $\\vec{F}_1$ và $\\vec{F}_2$ là cặp lực – phản lực theo định luật III Newton.",
          answer: false,
          explanation: "Hai lực $\\vec{F}_1$ và $\\vec{F}_2$ cùng đặt lên một vật (kiện hàng) và thậm chí có độ lớn khác nhau ($90\\text{ N} \\neq 120\\text{ N}$), nên không phải cặp lực – phản lực."
        },
        {
          key: "c",
          text: "Khi hai dây kéo vuông góc với nhau thì độ lớn hợp lực của hai lực kéo bằng $150\\text{ N}$.",
          answer: true,
          explanation: "Khi $\\alpha = 90^\\circ$: $F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{90^2 + 120^2} = \\sqrt{22500} = 150\\text{ N}$."
        },
        {
          key: "d",
          text: "Nếu hai dây kéo hợp với nhau một góc $60^\\circ$ thì độ lớn hợp lực kéo kiện hàng xấp xỉ bằng $182,5\\text{ N}$.",
          answer: true,
          explanation: "Khi $\\alpha = 60^\\circ$: $F = \\sqrt{90^2 + 120^2 + 2 \\cdot 90 \\cdot 120 \\cdot \\cos 60^\\circ} = \\sqrt{22500 + 10800} = \\sqrt{33300} \\approx 182,48 \\approx 182,5\\text{ N}$."
        }
      ],
      explanation: {
        summary: "Áp dụng định nghĩa tổng hợp lực và công thức tổng quát $F = \\sqrt{F_1^2 + F_2^2 + 2F_1 F_2 \\cos\\alpha}$.",
        steps: [
          "Ý a đúng theo định nghĩa tổng hợp lực.",
          "Ý b sai vì cặp lực – phản lực luôn đặt lên hai vật khác nhau và có độ lớn bằng nhau.",
          "Ý c: Với $\\alpha = 90^\\circ$ ($\\cos 90^\\circ = 0$), $F = \\sqrt{90^2 + 120^2} = 150\\text{ N}$.",
          "Ý d: Với $\\alpha = 60^\\circ$ ($\\cos 60^\\circ = 0,5$), $F = \\sqrt{8100 + 14400 + 10800} = \\sqrt{33300} \\approx 182,5\\text{ N}$."
        ],
        analysis: "Nhớ kiểm tra máy tính đang ở chế độ độ (DEG) khi bấm $\\cos 60^\\circ$ để tránh sai số đáng tiếc."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một ô tô đang chạy thẳng đều với tốc độ $54\\text{ km/h}$ thì tài xế đạp phanh, xe chuyển động thẳng chậm dần đều và dừng hẳn sau $6\\text{ s}$. Chọn chiều dương là chiều chuyển động của ô tô. Gia tốc của ô tô trong quá trình hãm phanh bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "m/s²",
      answer: -2.5,
      tolerance: 0.05,
      displayAnswer: "-2,5",
      explanation: {
        summary: "Đổi vận tốc đầu sang $\\text{m/s}$, sau đó áp dụng công thức $a = \\frac{v - v_0}{\\Delta t}$ (chú ý dấu âm vì xe chuyển động chậm dần đều theo chiều dương).",
        steps: [
          "Đổi đơn vị vận tốc đầu: $v_0 = 54\\text{ km/h} = \\frac{54}{3,6} = 15\\text{ m/s}$.",
          "Khi xe dừng hẳn thì vận tốc cuối $v = 0$, thời gian $\\Delta t = 6\\text{ s}$.",
          "Gia tốc của ô tô: $a = \\frac{v - v_0}{\\Delta t} = \\frac{0 - 15}{6} = -2,5\\text{ m/s}^2$."
        ],
        analysis: "Bẫy: Rất nhiều học sinh quên dấu trừ và điền $2,5$. Đề đã chọn rõ chiều dương là chiều chuyển động nên khi hãm phanh chậm dần đều, gia tốc phải mang giá trị đại số âm ($a = -2,5\\text{ m/s}^2$)."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Dưới tác dụng của hợp lực có độ lớn $15\\text{ N}$, một xe lăn chuyển động với gia tốc có độ lớn $0,6\\text{ m/s}^2$. Nếu hợp lực tác dụng lên xe lăn có độ lớn $25\\text{ N}$ thì độ lớn gia tốc của xe bằng bao nhiêu $\\text{m/s}^2$?",
      unit: "m/s²",
      answer: 1,
      tolerance: 0.02,
      displayAnswer: "1",
      explanation: {
        summary: "Với cùng một vật (khối lượng $m$ không đổi), độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực tác dụng: $\\frac{a_2}{a_1} = \\frac{F_2}{F_1}$.",
        steps: [
          "Cách 1 (tìm khối lượng): $m = \\frac{F_1}{a_1} = \\frac{15}{0,6} = 25\\text{ kg}$.",
          "Khi $F_2 = 25\\text{ N}$: $a_2 = \\frac{F_2}{m} = \\frac{25}{25} = 1\\text{ m/s}^2$.",
          "Cách 2 (tỉ lệ): $a_2 = a_1 \\cdot \\frac{F_2}{F_1} = 0,6 \\cdot \\frac{25}{15} = 1\\text{ m/s}^2$."
        ],
        analysis: "Cả hai cách đều nhanh và chính xác; dùng tỉ lệ giúp tránh sai sót làm tròn ở bước trung gian."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một chậu cây cảnh có khối lượng $3,6\\text{ kg}$ được treo đứng yên cân bằng bởi hai sợi dây nhẹ không dãn nằm trong cùng mặt phẳng thẳng đứng, đối xứng nhau qua phương thẳng đứng và mỗi dây hợp với phương ngang một góc $30^\\circ$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực căng của mỗi sợi dây bằng bao nhiêu $\\text{N}$?",
      unit: "N",
      answer: 36,
      tolerance: 0.1,
      displayAnswer: "36",
      explanation: {
        summary: "Vật cân bằng nên tổng hình chiếu của hai lực căng dây theo phương thẳng đứng cân bằng với trọng lượng $P = mg$.",
        steps: [
          "Trọng lượng của chậu cây: $P = mg = 3,6 \\times 10 = 36\\text{ N}$.",
          "Do hai sợi dây đối xứng nên độ lớn lực căng hai dây bằng nhau: $T_1 = T_2 = T$.",
          "Mỗi dây hợp với phương ngang góc $\\alpha = 30^\\circ$, nên thành phần thẳng đứng của mỗi lực căng là $T \\sin 30^\\circ$.",
          "Điều kiện cân bằng theo phương thẳng đứng: $2T \\sin 30^\\circ = P \\Rightarrow 2T \\cdot 0,5 = 36 \\Rightarrow T = 36\\text{ N}$."
        ],
        analysis: "Bẫy: Học sinh dễ nhầm góc $30^\\circ$ là góc hợp với phương thẳng đứng rồi dùng $\\cos 30^\\circ$. Hãy đọc kỹ: đề cho mỗi dây hợp với phương NGANG một góc $30^\\circ$, nên chiếu lên phương thẳng đứng phải nhân $\\sin 30^\\circ$."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một kiện hàng khối lượng $10\\text{ kg}$ đặt yên trên mặt sàn nằm ngang, được kéo bằng một lực không đổi $40\\text{ N}$ theo phương ngang. Kiện hàng chuyển động thẳng nhanh dần đều và đi được quãng đường $9\\text{ m}$ sau $3\\text{ s}$ đầu tiên. Lấy $g = 10\\text{ m/s}^2$. Hệ số ma sát trượt giữa kiện hàng và mặt sàn bằng bao nhiêu?",
      unit: "",
      answer: 0.2,
      tolerance: 0.01,
      displayAnswer: "0,2",
      explanation: {
        summary: "Tìm gia tốc $a$ từ dữ kiện động học $s = \\frac{1}{2}at^2$, sau đó áp dụng định luật II Newton theo phương ngang để tính lực ma sát trượt và hệ số $\\mu_t$.",
        steps: [
          "Vì kiện hàng bắt đầu từ trạng thái đứng yên ($v_0 = 0$): $s = \\frac{1}{2}at^2 \\Rightarrow 9 = \\frac{1}{2} \\cdot a \\cdot 3^2 \\Rightarrow a = 2\\text{ m/s}^2$.",
          "Theo phương thẳng đứng, phản lực cân bằng trọng lực: $N = P = mg = 10 \\times 10 = 100\\text{ N}$.",
          "Theo phương ngang (định luật II Newton): $F_k - F_{\\text{mst}} = ma \\Rightarrow F_{\\text{mst}} = F_k - ma = 40 - 10 \\times 2 = 20\\text{ N}$.",
          "Hệ số ma sát trượt: $\\mu_t = \\frac{F_{\\text{mst}}}{N} = \\frac{20}{100} = 0,2$."
        ],
        analysis: "Chú ý: Hệ số ma sát trượt $\\mu_t$ là đại lượng không có đơn vị."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Từ sân thượng của một toà nhà cao tầng, người ta thả rơi tự do một hòn bi thép nhỏ. Sau $5\\text{ s}$ kể từ lúc thả, hòn bi chạm mặt đất. Bỏ qua sức cản của không khí, lấy $g = 10\\text{ m/s}^2$.\na) Tính độ cao của sân thượng so với mặt đất và tốc độ của hòn bi ngay trước khi chạm đất. (0,5 điểm)\nb) Tính quãng đường hòn bi rơi được trong $2\\text{ s}$ cuối cùng trước khi chạm đất. (1,0 điểm)",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Độ cao của sân thượng so với mặt đất ($h$)",
          unit: "m",
          points: 0.25,
          isBonus: false,
          answer: 125,
          tolerance: 0.5,
          displayAnswer: "125"
        },
        {
          id: "p4-1-a2",
          label: "a) Tốc độ của hòn bi ngay trước khi chạm đất ($v$)",
          unit: "m/s",
          points: 0.25,
          isBonus: false,
          answer: 50,
          tolerance: 0.2,
          displayAnswer: "50"
        },
        {
          id: "p4-1-b1",
          label: "b) Quãng đường hòn bi rơi được trong $2\\text{ s}$ cuối cùng ($\\Delta s$)",
          unit: "m",
          points: 1.0,
          isBonus: false,
          answer: 80,
          tolerance: 0.5,
          displayAnswer: "80"
        }
      ],
      explanation: {
        summary: "Áp dụng các công thức rơi tự do ($v_0 = 0$, $a = g = 10\\text{ m/s}^2$). Quãng đường trong $2\\text{ s}$ cuối bằng tổng độ cao $h$ trừ đi quãng đường rơi trong $3\\text{ s}$ đầu.",
        steps: [
          "a) Độ cao của sân thượng so với mặt đất: $h = \\frac{1}{2}gt^2 = \\frac{1}{2} \\cdot 10 \\cdot 5^2 = 125\\text{ m}$.",
          "a) Tốc độ của hòn bi ngay trước khi chạm đất: $v = gt = 10 \\cdot 5 = 50\\text{ m/s}$.",
          "b) Thời gian rơi trước $2\\text{ s}$ cuối là $t_1 = 5 - 2 = 3\\text{ s}$.",
          "b) Quãng đường hòn bi rơi trong $3\\text{ s}$ đầu tiên: $s_1 = \\frac{1}{2}gt_1^2 = \\frac{1}{2} \\cdot 10 \\cdot 3^2 = 45\\text{ m}$.",
          "b) Quãng đường hòn bi rơi trong $2\\text{ s}$ cuối cùng: $\\Delta s = h - s_1 = 125 - 45 = 80\\text{ m}$."
        ],
        analysis: "Lỗi rất hay gặp ở câu b: nhiều bạn tính nhầm $\\frac{1}{2}g(2)^2 = 20\\text{ m}$ — đó là quãng đường trong $2\\text{ s}$ ĐẦU (khi $v_0 = 0$), còn ở đầu giây thứ 4 hòn bi đã có vận tốc $v_1 = 30\\text{ m/s}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một thùng hàng khối lượng $20\\text{ kg}$ ban đầu đứng yên trên mặt sàn nằm ngang, được kéo trượt bằng một lực không đổi có độ lớn $F_k = 70\\text{ N}$ theo phương ngang. Biết lực ma sát trượt giữa thùng hàng và mặt sàn có độ lớn không đổi $F_{\\text{mst}} = 30\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$.\na) Vẽ sơ đồ biểu diễn các lực tác dụng lên thùng hàng và tính gia tốc của thùng hàng. (1,0 điểm)\nb) Tính tốc độ và quãng đường thùng hàng đi được sau $4\\text{ s}$ kể từ lúc bắt đầu chịu lực kéo. (0,5 điểm)",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Gia tốc của thùng hàng ($a$)",
          unit: "m/s²",
          points: 1.0,
          isBonus: false,
          answer: 2,
          tolerance: 0.05,
          displayAnswer: "2"
        },
        {
          id: "p4-2-b1",
          label: "b) Tốc độ của thùng hàng sau $4\\text{ s}$ ($v$)",
          unit: "m/s",
          points: 0.25,
          isBonus: false,
          answer: 8,
          tolerance: 0.05,
          displayAnswer: "8"
        },
        {
          id: "p4-2-b2",
          label: "b) Quãng đường thùng hàng đi được sau $4\\text{ s}$ ($s$)",
          unit: "m",
          points: 0.25,
          isBonus: false,
          answer: 16,
          tolerance: 0.1,
          displayAnswer: "16"
        }
      ],
      explanation: {
        summary: "Phân tích đủ 4 lực tác dụng lên thùng hàng, áp dụng định luật II Newton theo phương ngang để tìm gia tốc, rồi dùng công thức chuyển động thẳng nhanh dần đều.",
        steps: [
          "a) Sơ đồ lực tác dụng lên thùng hàng gồm 4 lực: trọng lực $\\vec{P}$ hướng thẳng đứng xuống dưới ($P = 200\\text{ N}$), phản lực $\\vec{N}$ hướng thẳng đứng lên trên ($N = P = 200\\text{ N}$), lực kéo $\\vec{F}_k$ hướng ngang theo chiều chuyển động ($70\\text{ N}$) và lực ma sát trượt $\\vec{F}_{\\text{mst}}$ hướng ngang ngược chiều chuyển động ($30\\text{ N}$).",
          "a) Chọn chiều dương là chiều chuyển động. Theo định luật II Newton chiếu lên phương ngang: $F_k - F_{\\text{mst}} = ma \\Rightarrow a = \\frac{F_k - F_{\\text{mst}}}{m} = \\frac{70 - 30}{20} = 2\\text{ m/s}^2$.",
          "b) Vì thùng hàng ban đầu đứng yên ($v_0 = 0$), tốc độ sau $t = 4\\text{ s}$: $v = v_0 + at = 0 + 2 \\cdot 4 = 8\\text{ m/s}$.",
          "b) Quãng đường đi được sau $4\\text{ s}$: $s = v_0 t + \\frac{1}{2}at^2 = \\frac{1}{2} \\cdot 2 \\cdot 4^2 = 16\\text{ m}$."
        ],
        analysis: "Khi trình bày tự luận trên giấy, nhớ vẽ đủ 4 vectơ lực với độ dài tương đối hợp lí ($P = N$, $F_k > F_{\\text{mst}}$) và ghi rõ chiều dương đã chọn trước khi chiếu phương trình vectơ."
      }
    }
  ]
};
