window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly10-de-07"] = {
  id: "ly10-de-07",
  grade: 10,
  title: "Đề 07 – Ôn tập CKI Vật lý 10",
  subtitle: "Nguồn: Bộ 6 Đề TSA – Đề số 3",
  durationMinutes: 45,
  constantsNote: "Lấy gia tốc rơi tự do $g = 10\\text{ m/s}^2$ (trừ khi đề bài quy định khác).",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt: "Nhận xét nào sau đây đúng về độ dịch chuyển $d$ của một vật chuyển động dọc theo một đường thẳng (chọn chiều dương cố định)?",
      options: [
        { key: "A", text: "Độ dịch chuyển có thể nhận giá trị dương, âm hoặc bằng $0$." },
        { key: "B", text: "Độ dịch chuyển luôn có giá trị dương." },
        { key: "C", text: "Độ dịch chuyển luôn lớn hơn quãng đường đi được." },
        { key: "D", text: "Độ dịch chuyển là đại lượng vô hướng không âm." }
      ],
      answer: "A",
      explanation: {
        summary: "Xác định tính chất dấu của độ dịch chuyển đại số $d$ trên một trục tọa độ thẳng.",
        steps: "Trên một đường thẳng đã chọn chiều dương cố định:<br>• $d > 0$ khi vật dịch chuyển theo chiều dương.<br>• $d < 0$ khi vật dịch chuyển ngược chiều dương.<br>• $d = 0$ khi vật trở về đúng vị trí ban đầu.",
        analysis: "Chọn A. Khác với quãng đường $s$ luôn không âm, độ dịch chuyển $d$ mang dấu phụ thuộc hướng chuyển động."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt: "Đại lượng nào sau đây là đại lượng vectơ, cho biết cả sự nhanh chậm và hướng của chuyển động?",
      options: [
        { key: "A", text: "Quãng đường đi được." },
        { key: "B", text: "Tốc độ trung bình." },
        { key: "C", text: "Vận tốc." },
        { key: "D", text: "Thời gian chuyển động." }
      ],
      answer: "C",
      explanation: {
        summary: "Phân biệt đại lượng vectơ (vận tốc) với các đại lượng vô hướng (quãng đường, tốc độ, thời gian).",
        steps: "Vận tốc $\\vec{v} = \\dfrac{\\vec{d}}{\\Delta t}$ là đại lượng vectơ, cho biết cả sự nhanh chậm (độ lớn) và hướng của chuyển động.",
        analysis: "Chọn C. Bẫy hay gặp: nhầm tốc độ trung bình (vô hướng) với vận tốc (vectơ)."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt: "Hình bên là đồ thị độ dịch chuyển – thời gian ($d - t$) của hai xe (1) và (2) chuyển động thẳng đều trên cùng một đường thẳng. Hai xe gặp nhau tại thời điểm và vị trí cách gốc tọa độ lần lượt là",
      image: "assets/images/ly10-tsa/de3_tsa3.png",
      options: [
        { key: "A", text: "$t = 2\\text{ h}; d = 60\\text{ km}$." },
        { key: "B", text: "$t = 2\\text{ h}; d = 80\\text{ km}$." },
        { key: "C", text: "$t = 3\\text{ h}; d = 80\\text{ km}$." },
        { key: "D", text: "$t = 3\\text{ h}; d = 120\\text{ km}$." }
      ],
      answer: "B",
      explanation: {
        summary: "Đọc giao điểm của hai đường thẳng trên đồ thị độ dịch chuyển – thời gian ($d - t$).",
        steps: "Hai xe gặp nhau khi chúng có cùng tọa độ (độ dịch chuyển) tại cùng một thời điểm, ứng với giao điểm của hai đường đồ thị. Chiếu giao điểm lên hai trục tọa độ ta đọc được $t = 2\\text{ h}$ và $d = 80\\text{ km}$.",
        analysis: "Chọn B. Lưu ý: giao điểm trên đồ thị $d - t$ là vị trí gặp nhau, còn trên đồ thị $v - t$ chỉ là thời điểm hai xe có cùng vận tốc."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt: "Trong chuyển động thẳng biến đổi đều, đại lượng đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc theo thời gian là gia tốc. Đơn vị của gia tốc trong hệ SI là",
      options: [
        { key: "A", text: "$\\text{m/s}$." },
        { key: "B", text: "$\\text{km/h}$." },
        { key: "C", text: "$\\text{m}\\cdot\\text{s}$." },
        { key: "D", text: "$\\text{m/s}^2$." }
      ],
      answer: "D",
      explanation: {
        summary: "Xác định đơn vị chuẩn SI của gia tốc.",
        steps: "Theo định nghĩa $a = \\dfrac{\\Delta v}{\\Delta t}$, trong hệ SI $\\Delta v$ có đơn vị $\\text{m/s}$ và $\\Delta t$ có đơn vị $\\text{s}$ nên đơn vị của gia tốc là $\\text{m/s}^2$.",
        analysis: "Chọn D."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt: "Một ô tô đang chạy với tốc độ $10\\text{ m/s}$ thì tăng tốc chuyển động thẳng nhanh dần đều với gia tốc $2\\text{ m/s}^2$. Sau $5\\text{ s}$ kể từ lúc tăng tốc, vận tốc của ô tô là",
      options: [
        { key: "A", text: "$20\\text{ m/s}$." },
        { key: "B", text: "$15\\text{ m/s}$." },
        { key: "C", text: "$25\\text{ m/s}$." },
        { key: "D", text: "$30\\text{ m/s}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Dữ kiện: $v_0 = 10\\text{ m/s}$, $a = 2\\text{ m/s}^2$, $t = 5\\text{ s}$. Tính vận tốc $v$.",
        steps: "Áp dụng công thức vận tốc của chuyển động thẳng nhanh dần đều: $$v = v_0 + a \\cdot t = 10 + 2 \\cdot 5 = 20\\text{ m/s}$$",
        analysis: "Chọn A. Sau mỗi giây vận tốc tăng thêm $2\\text{ m/s}$, nên sau $5\\text{ s}$ tăng thêm $10\\text{ m/s}$."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Đặc điểm nào sau đây không đúng với sự rơi tự do của một vật gần mặt đất (bỏ qua sức cản của không khí)?",
      options: [
        { key: "A", text: "Phương thẳng đứng, chiều từ trên xuống dưới." },
        { key: "B", text: "Là chuyển động thẳng đều với vận tốc không đổi." },
        { key: "C", text: "Là chuyển động thẳng nhanh dần đều với vận tốc đầu bằng $0$." },
        { key: "D", text: "Tại một nơi nhất định, mọi vật rơi tự do với cùng gia tốc $g$." }
      ],
      answer: "B",
      explanation: {
        summary: "Tìm phát biểu KHÔNG ĐÚNG về sự rơi tự do.",
        steps: "Sự rơi tự do là chuyển động thẳng nhanh dần đều theo phương thẳng đứng từ trên xuống dưới với $v_0 = 0$ và gia tốc không đổi $g$. Do đó, phát biểu nói rằng rơi tự do là 'chuyển động thẳng đều với vận tốc không đổi' là sai.",
        analysis: "Chọn B. Đọc kỹ từ khóa 'không đúng' trong đề bài."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt: "Một viên bi được ném theo phương ngang từ độ cao $20\\text{ m}$ so với mặt đất với vận tốc ban đầu $v_0 = 5\\text{ m/s}$. Lấy $g = 10\\text{ m/s}^2$ và bỏ qua sức cản không khí. Thời gian từ lúc ném đến khi viên bi chạm đất là",
      options: [
        { key: "A", text: "$1\\text{ s}$." },
        { key: "B", text: "$4\\text{ s}$." },
        { key: "C", text: "$2\\text{ s}$." },
        { key: "D", text: "$2,5\\text{ s}$." }
      ],
      answer: "C",
      explanation: {
        summary: "Vật ném ngang từ độ cao $h = 20\\text{ m}$, $v_0 = 5\\text{ m/s}$, $g = 10\\text{ m/s}^2$. Tính thời gian rơi $t$.",
        steps: "Thời gian rơi của vật ném ngang chỉ phụ thuộc vào độ cao $h$ và gia tốc $g$: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 20}{10}} = \\sqrt{4} = 2\\text{ s}$$",
        analysis: "Chọn C. Đừng để dữ kiện $v_0 = 5\\text{ m/s}$ đánh lừa (vận tốc ném ngang không ảnh hưởng thời gian rơi)."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Hai lực đồng quy có độ lớn $F_1 = 5\\text{ N}$ và $F_2 = 9\\text{ N}$. Độ lớn hợp lực $F$ của hai lực này không thể nhận giá trị nào sau đây?",
      options: [
        { key: "A", text: "$4\\text{ N}$." },
        { key: "B", text: "$10\\text{ N}$." },
        { key: "C", text: "$14\\text{ N}$." },
        { key: "D", text: "$3\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Xác định miền giá trị có thể của độ lớn hợp lực hai lực đồng quy $F_1 = 5\\text{ N}, F_2 = 9\\text{ N}$.",
        steps: "Độ lớn hợp lực $F$ luôn thỏa mãn bất đẳng thức tam giác: $$|F_1 - F_2| \\le F \\le F_1 + F_2 \\Rightarrow |5 - 9| \\le F \\le 5 + 9 \\Rightarrow 4\\text{ N} \\le F \\le 14\\text{ N}$$Giá trị $3\\text{ N}$ nằm ngoài đoạn $[4; 14]$ nên không thể xảy ra.",
        analysis: "Chọn D. Hợp lực cực tiểu là $|F_1 - F_2| = 4\\text{ N}$ (khi hai lực ngược chiều) và cực đại là $F_1 + F_2 = 14\\text{ N}$ (khi cùng chiều)."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Khi ô tô đang đứng yên mà đột ngột tăng tốc chạy thẳng về phía trước, hành khách ngồi trên xe có xu hướng bị ngả người về phía sau. Hiện tượng này là biểu hiện của",
      options: [
        { key: "A", text: "quán tính của hành khách (Định luật I Newton)." },
        { key: "B", text: "lực ma sát nghỉ giữa bánh xe và mặt đường." },
        { key: "C", text: "lực hấp dẫn giữa hành khách và ghế ngồi." },
        { key: "D", text: "trọng lực tác dụng lên ô tô." }
      ],
      answer: "A",
      explanation: {
        summary: "Giải thích hiện tượng hành khách bị ngả người về phía sau khi xe đột ngột tăng tốc.",
        steps: "Khi ô tô đột ngột chạy về phía trước, phần thân dưới tiếp xúc với ghế chuyển động theo xe, còn phần thân trên do có quán tính vẫn giữ nguyên trạng thái đứng yên ban đầu nên bị ngả về phía sau so với xe.",
        analysis: "Chọn A. Đây là minh họa trực quan của Định luật I Newton."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt: "Một lực có độ lớn không đổi $F = 12\\text{ N}$ tác dụng lên một vật có khối lượng $m = 4\\text{ kg}$ đang nằm yên trên mặt phẳng ngang không ma sát. Gia tốc mà vật thu được có độ lớn là",
      options: [
        { key: "A", text: "$48\\text{ m/s}^2$." },
        { key: "B", text: "$3\\text{ m/s}^2$." },
        { key: "C", text: "$8\\text{ m/s}^2$." },
        { key: "D", text: "$0,33\\text{ m/s}^2$." }
      ],
      answer: "B",
      explanation: {
        summary: "Áp dụng định luật II Newton với $F = 12\\text{ N}$, $m = 4\\text{ kg}$ trên mặt ngang không ma sát.",
        steps: "Theo định luật II Newton: $$a = \\frac{F}{m} = \\frac{12}{4} = 3\\text{ m/s}^2$$",
        analysis: "Chọn B. Chú ý không nhân nhầm $F \\cdot m$ ra $48$."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt: "Dùng búa đóng một chiếc đinh vào tấm gỗ. So sánh độ lớn lực $F_1$ do búa tác dụng lên đinh và độ lớn lực $F_2$ do đinh tác dụng ngược lại lên búa trong lúc va chạm, ta có",
      options: [
        { key: "A", text: "$F_1 > F_2$ vì đinh bị đóng sâu vào gỗ." },
        { key: "B", text: "$F_1 < F_2$ vì búa bật nhẹ trở lại." },
        { key: "C", text: "$F_1 = F_2$ theo định luật III Newton." },
        { key: "D", text: "$F_1 > F_2$ vì khối lượng của búa lớn hơn khối lượng của đinh." }
      ],
      answer: "C",
      explanation: {
        summary: "So sánh cặp lực tương tác giữa búa và đinh theo định luật III Newton.",
        steps: "Lực búa tác dụng lên đinh ($\\vec{F}_1$) và lực đinh tác dụng ngược lại lên búa ($\\vec{F}_2$) là cặp lực – phản lực, nên luôn có cùng độ lớn: $$F_1 = F_2$$",
        analysis: "Chọn C. Bẫy trực giác rất mạnh: đinh cắm sâu vào gỗ không phải vì $F_1 > F_2$, mà vì khối lượng và lực cản lên đinh nhỏ hơn nhiều so với búa."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt: "Một thùng gỗ khối lượng $m = 10\\text{ kg}$ trượt trên sàn nhà nằm ngang có hệ số ma sát trượt $\\mu = 0,2$. Lấy $g = 10\\text{ m/s}^2$. Độ lớn lực ma sát trượt tác dụng lên thùng gỗ là",
      options: [
        { key: "A", text: "$2\\text{ N}$." },
        { key: "B", text: "$50\\text{ N}$." },
        { key: "C", text: "$100\\text{ N}$." },
        { key: "D", text: "$20\\text{ N}$." }
      ],
      answer: "D",
      explanation: {
        summary: "Tính độ lớn lực ma sát trượt trên sàn ngang với $m = 10\\text{ kg}$, $\\mu = 0,2$, $g = 10\\text{ m/s}^2$.",
        steps: "• Trên sàn ngang, áp lực $N = P = mg = 10 \\cdot 10 = 100\\text{ N}$.<br>• Độ lớn lực ma sát trượt: $$F_{\\text{ms}} = \\mu N = 0,2 \\cdot 100 = 20\\text{ N}$$",
        analysis: "Chọn D. Đừng quên nhân với $g = 10\\text{ m/s}^2$ để tránh ra nhầm $2\\text{ N}$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt: "Tại cùng một nơi có gia tốc rơi tự do $g = 10\\text{ m/s}^2$, người ta thả rơi tự do hai viên bi kim loại (1) và (2) (bỏ qua sức cản của không khí). Viên bi (1) có khối lượng $m_1 = 100\\text{ g}$ được thả từ độ cao $h_1 = 20\\text{ m}$; viên bi (2) có khối lượng $m_2 = 200\\text{ g}$ được thả từ độ cao $h_2 = 45\\text{ m}$. Xét các phát biểu sau:",
      statements: [
        {
          key: "a",
          text: "Gia tốc rơi tự do của hai viên bi là như nhau và không phụ thuộc vào khối lượng của chúng.",
          answer: true,
          explanation: "Đúng. Tại cùng một nơi trên Trái Đất và bỏ qua sức cản không khí, mọi vật rơi tự do với cùng gia tốc $g = 10\\text{ m/s}^2$, không phụ thuộc khối lượng."
        },
        {
          key: "b",
          text: "Thời gian rơi của viên bi (1) cho đến khi chạm đất là $2\\text{ s}$.",
          answer: true,
          explanation: "Đúng. $t_1 = \\sqrt{\\dfrac{2h_1}{g}} = \\sqrt{\\dfrac{2 \\cdot 20}{10}} = \\sqrt{4} = 2\\text{ s}$."
        },
        {
          key: "c",
          text: "Vận tốc của viên bi (2) ngay trước khi chạm đất là $25\\text{ m/s}$.",
          answer: false,
          explanation: "Sai. Vận tốc chạm đất của viên bi (2) là $v_2 = \\sqrt{2gh_2} = \\sqrt{2 \\cdot 10 \\cdot 45} = \\sqrt{900} = 30\\text{ m/s}$ (không phải $25\\text{ m/s}$)."
        },
        {
          key: "d",
          text: "Nếu hai viên bi được thả rơi đồng thời thì viên bi (2) chạm đất sau viên bi (1) một khoảng thời gian là $1\\text{ s}$.",
          answer: true,
          explanation: "Đúng. $t_2 = \\sqrt{\\dfrac{2h_2}{g}} = \\sqrt{\\dfrac{2 \\cdot 45}{10}} = \\sqrt{9} = 3\\text{ s}$, nên $\\Delta t = t_2 - t_1 = 3 - 2 = 1\\text{ s}$."
        }
      ],
      explanation: {
        summary: "So sánh chuyển động rơi tự do của hai vật khác khối lượng thả từ hai độ cao $h_1 = 20\\text{ m}$ và $h_2 = 45\\text{ m}$ với $g = 10\\text{ m/s}^2$.",
        steps: "• Cả hai viên bi đều rơi với cùng gia tốc $g = 10\\text{ m/s}^2$ (độc lập $m_1, m_2$).<br>• Viên bi (1): $t_1 = \\sqrt{\\dfrac{2 \\cdot 20}{10}} = 2\\text{ s}$.<br>• Viên bi (2): $t_2 = \\sqrt{\\dfrac{2 \\cdot 45}{10}} = 3\\text{ s}$; $v_2 = g t_2 = 10 \\cdot 3 = 30\\text{ m/s}$.<br>• Độ chênh lệch thời gian chạm đất: $\\Delta t = t_2 - t_1 = 3 - 2 = 1\\text{ s}$.",
        analysis: "Các dữ kiện khối lượng $m_1 = 100\\text{ g}, m_2 = 200\\text{ g}$ được đưa vào để kiểm tra học sinh có hiểu bản chất rơi tự do không phụ thuộc khối lượng hay không."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt: "Một quả cầu đồng chất khối lượng $m = 2\\text{ kg}$ được treo đứng yên vào trần nhà bằng một sợi dây nhẹ, không dãn như hình vẽ. Lấy $g = 10\\text{ m/s}^2$. Xét các phát biểu sau:",
      image: "assets/images/ly10-tsa/de3_tsa14.png",
      statements: [
        {
          key: "a",
          text: "Hai lực tác dụng lên quả cầu là trọng lực $\\vec{P}$ có phương thẳng đứng hướng xuống và lực căng dây $\\vec{T}$ có phương thẳng đứng hướng lên.",
          answer: true,
          explanation: "Đúng. Quả cầu chịu tác dụng của trọng lực $\\vec{P}$ (thẳng đứng hướng xuống) và lực căng dây $\\vec{T}$ (thẳng đứng hướng lên)."
        },
        {
          key: "b",
          text: "Trọng lượng của quả cầu có độ lớn bằng $20\\text{ N}$.",
          answer: true,
          explanation: "Đúng. Trọng lượng của quả cầu là $P = mg = 2 \\cdot 10 = 20\\text{ N}$."
        },
        {
          key: "c",
          text: "Do quả cầu đứng yên nên trọng lực $\\vec{P}$ và lực căng dây $\\vec{T}$ là cặp lực và phản lực theo định luật III Newton.",
          answer: false,
          explanation: "Sai. $\\vec{P}$ và $\\vec{T}$ cùng tác dụng vào MỘT vật (quả cầu) nên chúng là hai lực cân bằng, không phải cặp lực – phản lực (phải tác dụng vào hai vật khác nhau)."
        },
        {
          key: "d",
          text: "Nếu dây treo chịu được lực căng tối đa là $35\\text{ N}$ thì có thể treo thêm vào quả cầu một vật nặng tối đa có khối lượng $1,5\\text{ kg}$ để dây không bị đứt.",
          answer: true,
          explanation: "Đúng. Điều kiện dây không đứt: $T = (m + \\Delta m)g \\le 35\\text{ N} \\Rightarrow 2 + \\Delta m \\le 3,5\\text{ kg} \\Rightarrow \\Delta m \\le 1,5\\text{ kg}$."
        }
      ],
      explanation: {
        summary: "Phân tích lực cân bằng trên quả cầu treo dây ($m = 2\\text{ kg}$, $g = 10\\text{ m/s}^2$) và điều kiện giới hạn bền của dây.",
        steps: "• Quả cầu chịu 2 lực $\\vec{P}$ (hướng xuống) và $\\vec{T}$ (hướng lên), cùng đặt vào quả cầu nên là cặp lực cân bằng.<br>• $P = mg = 2 \\cdot 10 = 20\\text{ N}$.<br>• Khi treo thêm $\\Delta m$, tổng lực căng $T = (2 + \\Delta m) \\cdot 10 \\le 35 \\Rightarrow \\Delta m \\le 1,5\\text{ kg}$.",
        analysis: "Ý c) là bẫy kinh điển của Định luật III Newton: phản lực của trọng lực $\\vec{P}$ (Trái Đất hút quả cầu) là lực quả cầu hút Trái Đất, KHÔNG phải lực căng dây $\\vec{T}$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt: "Một đoàn tàu đang chuyển động thẳng đều với vận tốc $10\\text{ m/s}$ thì tăng tốc chuyển động thẳng nhanh dần đều với gia tốc $0,5\\text{ m/s}^2$ cho đến khi đạt vận tốc $22\\text{ m/s}$. Tính thời gian tăng tốc của đoàn tàu (theo đơn vị $\\text{s}$).",
      unit: "s",
      answer: 24,
      tolerance: 0.1,
      displayAnswer: "24",
      explanation: {
        summary: "Dữ kiện: $v_0 = 10\\text{ m/s}$, $v = 22\\text{ m/s}$, $a = 0,5\\text{ m/s}^2$. Tìm thời gian tăng tốc $t$.",
        steps: "Áp dụng công thức $v = v_0 + a \\cdot t$: $$t = \\frac{v - v_0}{a} = \\frac{22 - 10}{0,5} = \\frac{12}{0,5} = 24\\text{ s}$$",
        analysis: "Đáp số: $24\\text{ s}$. Chia cho $0,5$ tương đương nhân với $2$."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt: "Hai lực đồng quy $\\vec{F}_1$ và $\\vec{F}_2$ có độ lớn lần lượt là $F_1 = 3\\text{ N}$ và $F_2 = 5\\text{ N}$, hợp với nhau một góc $\\alpha = 60^\\circ$. Tính độ lớn hợp lực của hai lực này (theo đơn vị $\\text{N}$).",
      unit: "N",
      answer: 7,
      tolerance: 0.05,
      displayAnswer: "7",
      explanation: {
        summary: "Tổng hợp hai lực đồng quy $F_1 = 3\\text{ N}$, $F_2 = 5\\text{ N}$ hợp nhau góc $\\alpha = 60^\\circ$.",
        steps: "Áp dụng định lí hàm cosin từ quy tắc hình bình hành: $$F = \\sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \\cos\\alpha} = \\sqrt{3^2 + 5^2 + 2 \\cdot 3 \\cdot 5 \\cdot 0,5} = \\sqrt{9 + 25 + 15} = \\sqrt{49} = 7\\text{ N}$$",
        analysis: "Đáp số: $7\\text{ N}$. Chú ý dấu CỘNG ($+2F_1 F_2 \\cos\\alpha$) trong công thức hợp lực."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt: "Một người đẩy một thùng hàng khối lượng $m = 25\\text{ kg}$ chuyển động thẳng đều trên sàn ngang bằng một lực nằm ngang có độ lớn $F = 60\\text{ N}$. Lấy $g = 10\\text{ m/s}^2$. Tính hệ số ma sát trượt $\\mu$ giữa thùng hàng và mặt sàn (làm tròn đến hai chữ số thập phân).",
      unit: "",
      answer: 0.24,
      tolerance: 0.01,
      displayAnswer: "0,24",
      explanation: {
        summary: "Dữ kiện: $m = 25\\text{ kg}$, $F = 60\\text{ N}$, chuyển động thẳng đều trên sàn ngang, $g = 10\\text{ m/s}^2$. Tìm $\\mu$.",
        steps: "• Vì thùng chuyển động thẳng đều trên sàn ngang nên $F_{\\text{ms}} = F = 60\\text{ N}$ và $N = P = mg = 25 \\cdot 10 = 250\\text{ N}$.<br>• Hệ số ma sát trượt: $$\\mu = \\frac{F_{\\text{ms}}}{N} = \\frac{60}{250} = 0,24$$",
        analysis: "Đáp số: $0,24$. Hệ số ma sát trượt là đại lượng không có đơn vị."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt: "Một vật khối lượng $m = 6\\text{ kg}$ đang đứng yên trên mặt sàn nằm ngang thì chịu tác dụng của lực kéo nằm ngang không đổi có độ lớn $F = 33\\text{ N}$. Biết hệ số ma sát trượt giữa vật và mặt sàn là $\\mu = 0,3$; lấy $g = 10\\text{ m/s}^2$. Tính độ lớn gia tốc của vật (theo đơn vị $\\text{m/s}^2$).",
      unit: "m/s²",
      answer: 2.5,
      tolerance: 0.05,
      displayAnswer: "2,5",
      explanation: {
        summary: "Dữ kiện: $m = 6\\text{ kg}$, $F = 33\\text{ N}$ theo phương ngang, $\\mu = 0,3$, $g = 10\\text{ m/s}^2$. Tìm $a$.",
        steps: "• Lực ma sát trượt: $F_{\\text{ms}} = \\mu N = \\mu mg = 0,3 \\cdot 6 \\cdot 10 = 18\\text{ N}$.<br>• Theo định luật II Newton theo phương ngang: $$F - F_{\\text{ms}} = ma \\Rightarrow a = \\frac{33 - 18}{6} = \\frac{15}{6} = 2,5\\text{ m/s}^2$$",
        analysis: "Đáp số: $2,5\\text{ m/s}^2$. Luôn lấy hiệu $(F - F_{\\text{ms}})$ làm hợp lực kéo vật trượt."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt: "Từ đỉnh một tòa tháp có độ cao $h = 80\\text{ m}$ so với mặt đất, một vật nhỏ được ném theo phương ngang với vận tốc ban đầu $v_0 = 15\\text{ m/s}$. Lấy $g = 10\\text{ m/s}^2$ và bỏ qua sức cản của không khí.<br>a) Tính thời gian chuyển động của vật từ lúc ném đến khi chạm đất và tầm xa $L$ mà vật đạt được theo phương ngang.<br>b) Tính độ lớn vận tốc của vật ngay trước khi chạm đất (làm tròn đến một chữ số thập phân).",
      subQuestions: [
        {
          id: "p4-1-a1",
          label: "a) Thời gian chuyển động từ lúc ném đến khi chạm đất",
          unit: "s",
          points: 0.5,
          isBonus: false,
          answer: 4,
          tolerance: 0.05,
          displayAnswer: "4"
        },
        {
          id: "p4-1-a2",
          label: "a) Tầm xa L theo phương ngang",
          unit: "m",
          points: 0.5,
          isBonus: false,
          answer: 60,
          tolerance: 0.2,
          displayAnswer: "60"
        },
        {
          id: "p4-1-b1",
          label: "b) Độ lớn vận tốc ngay trước khi chạm đất (làm tròn 1 chữ số thập phân)",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 42.7,
          tolerance: 0.1,
          displayAnswer: "42,7"
        }
      ],
      explanation: {
        summary: "Chuyển động ném ngang từ độ cao $h = 80\\text{ m}$ với $v_0 = 15\\text{ m/s}$, $g = 10\\text{ m/s}^2$.",
        steps: "a) Phân tích theo hai phương $Ox$ (ngang) và $Oy$ (thẳng đứng hướng xuống):<br>• Thời gian rơi của vật: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 80}{10}} = \\sqrt{16} = 4\\text{ s}$$<br>• Tầm xa theo phương ngang: $$L = v_0 \\cdot t = 15 \\cdot 4 = 60\\text{ m}$$<br>b) Ngay trước khi chạm đất, hai thành phần vận tốc là:<br>• $v_x = v_0 = 15\\text{ m/s}$.<br>• $v_y = g \\cdot t = 10 \\cdot 4 = 40\\text{ m/s}$.<br>• Độ lớn vận tốc chạm đất: $$v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{15^2 + 40^2} = \\sqrt{1825} \\approx 42,7\\text{ m/s}$$",
        analysis: "Bẫy hay gặp ở ý b): nhiều học sinh chỉ tính $v_y = gt = 40\\text{ m/s}$ mà quên tổng hợp vectơ với thành phần ngang $v_x = v_0 = 15\\text{ m/s}$."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt: "Một vật có khối lượng $m = 2\\text{ kg}$ được thả trượt không vận tốc đầu từ đỉnh một mặt phẳng nghiêng nhẵn (bỏ qua ma sát) có góc nghiêng $\\alpha = 30^\\circ$ so với phương ngang và chiều dài dốc $L = 10\\text{ m}$ như hình vẽ. Lấy $g = 10\\text{ m/s}^2$.<br>a) Phân tích các lực tác dụng lên vật theo hệ trục tọa độ $Oxy$ gắn với mặt phẳng nghiêng và tính độ lớn gia tốc $a$ của vật.<br>b) Tính thời gian vật trượt hết chiều dài mặt phẳng nghiêng và vận tốc của vật khi tới chân dốc.",
      image: "assets/images/ly10-tsa/de3_tsa20.png",
      subQuestions: [
        {
          id: "p4-2-a1",
          label: "a) Độ lớn gia tốc a của vật",
          unit: "m/s²",
          points: 0.5,
          isBonus: false,
          answer: 5,
          tolerance: 0.05,
          displayAnswer: "5"
        },
        {
          id: "p4-2-b1",
          label: "b) Thời gian vật trượt hết chiều dài mặt phẳng nghiêng",
          unit: "s",
          points: 0.5,
          isBonus: false,
          answer: 2,
          tolerance: 0.05,
          displayAnswer: "2"
        },
        {
          id: "p4-2-b2",
          label: "b) Vận tốc của vật khi tới chân dốc",
          unit: "m/s",
          points: 0.5,
          isBonus: false,
          answer: 10,
          tolerance: 0.1,
          displayAnswer: "10"
        }
      ],
      explanation: {
        summary: "Vật trượt không vận tốc đầu xuống mặt phẳng nghiêng nhẵn (không ma sát): $m = 2\\text{ kg}$, $\\alpha = 30^\\circ$, $L = 10\\text{ m}$, $g = 10\\text{ m/s}^2$.",
        steps: "a) Các lực tác dụng lên vật gồm trọng lực $\\vec{P}$ và phản lực vuông góc $\\vec{N}$. Chọn hệ trục $Oxy$ ($Ox$ dọc theo dốc hướng xuống, $Oy$ vuông góc dốc hướng lên).<br>• Phân tích $\\vec{P}$ thành $P_x = mg\\sin\\alpha$ và $P_y = mg\\cos\\alpha$.<br>• Theo định luật II Newton: $\\vec{P} + \\vec{N} = m\\vec{a}$. Chiếu lên $Ox$: $$mg\\sin\\alpha = ma \\Rightarrow a = g\\sin 30^\\circ = 10 \\cdot 0,5 = 5\\text{ m/s}^2$$<br>b) Vật trượt với $v_0 = 0$, $a = 5\\text{ m/s}^2$ trên quãng đường $L = 10\\text{ m}$:<br>• Thời gian trượt hết dốc: $$L = \\frac{1}{2}at^2 \\Rightarrow t = \\sqrt{\\frac{2L}{a}} = \\sqrt{\\frac{2 \\cdot 10}{5}} = \\sqrt{4} = 2\\text{ s}$$<br>• Vận tốc khi tới chân dốc: $$v = v_0 + at = 0 + 5 \\cdot 2 = 10\\text{ m/s}$$",
        analysis: "Nhận xét thú vị: khi bỏ qua ma sát, gia tốc trượt xuống dốc $a = g\\sin\\alpha$ không phụ thuộc vào khối lượng $m$ của vật. Tránh nhầm $\\sin\\alpha$ với $\\cos\\alpha$ khi chiếu trọng lực lên trục $Ox$."
      }
    }
  ]
};
