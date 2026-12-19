window.EXAM_BANK = window.EXAM_BANK || {};

window.EXAM_BANK["ly12-de-02"] = {
  id: "ly12-de-02",
  grade: 12,
  title: "Đề 02 – Ôn tập CKI Vật lý 12",
  subtitle: "Nguồn: Bộ 6 Đề PDF – Đề số 6",
  durationMinutes: 45,
  constantsNote:
    "Hằng số khí lí tưởng $R = 8,31\\text{ J/(mol}\\cdot\\text{K)}$; hằng số Boltzmann $k = 1,38\\cdot 10^{-23}\\text{ J/K}$; quy đổi nhiệt độ $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
  part1: [
    {
      id: "p1-1",
      label: "Câu 1",
      prompt:
        "Khi nói về mô hình động học phân tử, phát biểu nào sau đây đúng?",
      options: [
        { key: "A", text: "Giữa các phân tử không có khoảng cách." },
        { key: "B", text: "Nhiệt độ của vật càng cao thì chuyển động nhiệt của các phân tử càng nhanh." },
        { key: "C", text: "Các phân tử cấu tạo nên vật chuyển động không ngừng theo một hướng." },
        { key: "D", text: "Giữa các phân tử chỉ có lực đẩy." }
      ],
      answer: "B",
      explanation: {
        summary:
          "Ba nội dung cơ bản của mô hình động học phân tử: cấu tạo từ các hạt có khoảng cách, chuyển động hỗn loạn không ngừng (nhiệt độ càng cao chuyển động càng nhanh), và giữa chúng có cả lực hút và lực đẩy.",
        steps:
          "Chỉ có phát biểu B mô tả đúng bản chất chuyển động nhiệt của phân tử.",
        analysis:
          "Chọn B. A sai (có khoảng cách), C sai (chuyển động hỗn loạn mọi hướng), D sai (có cả lực hút và lực đẩy)."
      }
    },
    {
      id: "p1-2",
      label: "Câu 2",
      prompt:
        "Trong quá trình chất khí nhận nhiệt lượng $Q$ và sinh công $A$, nội năng của một lượng khí biến thiên một lượng $\\Delta U = A + Q$. Khi đó, $A$ và $Q$ phải thỏa mãn điều kiện nào dưới đây?",
      options: [
        { key: "A", text: "$Q < 0$ và $A > 0$." },
        { key: "B", text: "$Q < 0$ và $A < 0$." },
        { key: "C", text: "$Q > 0$ và $A < 0$." },
        { key: "D", text: "$Q > 0$ và $A > 0$." }
      ],
      answer: "C",
      explanation: {
        summary:
          "Quy ước dấu định luật I nhiệt động lực học $\\Delta U = A + Q$: hệ nhận thì dương, hệ truyền/thực hiện thì âm.",
        steps:
          "- Chất khí nhận nhiệt lượng $\\Rightarrow Q > 0$.<br/>- Chất khí sinh công (thực hiện công) $\\Rightarrow A < 0$.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-3",
      label: "Câu 3",
      prompt:
        "Người ta thực hiện một công $120\\text{ J}$ để nén một khối khí trong xilanh, khi đó khối khí truyền ra bên ngoài một nhiệt lượng $80\\text{ J}$. Nội năng của khí",
      options: [
        { key: "A", text: "tăng $80\\text{ J}$." },
        { key: "B", text: "giảm $80\\text{ J}$." },
        { key: "C", text: "tăng $40\\text{ J}$." },
        { key: "D", text: "giảm $160\\text{ J}$." }
      ],
      answer: "C",
      explanation: {
        summary:
          "Khí bị nén (nhận công): $A = +120\\text{ J}$. Khí truyền nhiệt ra ngoài (tỏa nhiệt): $Q = -80\\text{ J}$.",
        steps:
          "Áp dụng định luật I nhiệt động lực học:<br/>$$\\Delta U = A + Q = 120 + (-80) = +40\\text{ J}.$$<br/>Vì $\\Delta U > 0$ nên nội năng của khí tăng $40\\text{ J}$.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-4",
      label: "Câu 4",
      prompt:
        "Nhiệt độ vào một ngày gần Tết ở Tây Ninh là $28^\\circ\\text{C}$. Trong thang đo Kelvin nhiệt độ này tương ứng với",
      options: [
        { key: "A", text: "$301\\text{ K}$." },
        { key: "B", text: "$272\\text{ K}$." },
        { key: "C", text: "$273\\text{ K}$." },
        { key: "D", text: "$311\\text{ K}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Quy đổi nhiệt độ từ độ C sang Kelvin: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.",
        steps: "$T = 28 + 273 = 301\\text{ K}$.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-5",
      label: "Câu 5",
      prompt:
        "Một ấm nhôm khối lượng $500\\text{ g}$ chứa $2\\text{ kg}$ nước ở nhiệt độ $27^\\circ\\text{C}$. Nhiệt dung riêng của nhôm và nước lần lượt là $880\\text{ J/(kg}\\cdot\\text{K)}$ và $4190\\text{ J/(kg}\\cdot\\text{K)}$. Nhiệt lượng cần thiết để đun sôi nước trong ấm là",
      options: [
        { key: "A", text: "$643860\\text{ J}$." },
        { key: "B", text: "$645320\\text{ J}$." },
        { key: "C", text: "$654230\\text{ J}$." },
        { key: "D", text: "$634680\\text{ J}$." }
      ],
      answer: "A",
      explanation: {
        summary:
          "$m_1 = 500\\text{ g} = 0,5\\text{ kg}$, $c_1 = 880\\text{ J/(kg}\\cdot\\text{K)}$; $m_2 = 2\\text{ kg}$, $c_2 = 4190\\text{ J/(kg}\\cdot\\text{K)}$; đun từ $27^\\circ\\text{C}$ đến sôi ($100^\\circ\\text{C}$).",
        steps:
          "Cả ấm nhôm và nước đều nóng lên thêm $\\Delta t = 100 - 27 = 73^\\circ\\text{C}$:<br/>$$Q = (m_1 c_1 + m_2 c_2)\\Delta t = (0,5 \\cdot 880 + 2 \\cdot 4190) \\cdot 73 = 8820 \\cdot 73 = 643860\\text{ J}.$$",
        analysis:
          "Chọn A. Chú ý đổi $500\\text{ g} = 0,5\\text{ kg}$ và không quên tính nhiệt lượng truyền cho ấm nhôm."
      }
    },
    {
      id: "p1-6",
      label: "Câu 6",
      prompt: "Các phân tử cấu tạo nên chất khí có đặc điểm nào sau đây?",
      options: [
        { key: "A", text: "Kích thước lớn so với khoảng cách giữa chúng." },
        { key: "B", text: "Kích thước rất nhỏ so với khoảng cách giữa chúng." },
        { key: "C", text: "Không chuyển động." },
        { key: "D", text: "Không có tương tác với nhau." }
      ],
      answer: "B",
      explanation: {
        summary:
          "Ở thể khí, các phân tử ở rất xa nhau so với kích thước bản thân chúng.",
        steps:
          "Vì khoảng cách giữa các phân tử rất lớn so với kích thước phân tử nên lực tương tác phân tử rất yếu (vẫn có va chạm và tương tác yếu, không phải hoàn toàn không tương tác ở khí thực).",
        analysis: "Chọn B."
      }
    },
    {
      id: "p1-7",
      label: "Câu 7",
      prompt:
        "Mô hình động học phân tử của chất khí lí tưởng giả định rằng các phân tử khí",
      options: [
        { key: "A", text: "luôn hút nhau." },
        { key: "B", text: "luôn đẩy nhau." },
        { key: "C", text: "không tương tác khi không va chạm." },
        { key: "D", text: "có kích thước lớn." }
      ],
      answer: "C",
      explanation: {
        summary:
          "Khí lí tưởng xem các phân tử là chất điểm và chỉ tương tác với nhau khi va chạm đàn hồi.",
        steps:
          "Giữa hai lần va chạm liên tiếp, phân tử khí lí tưởng chuyển động thẳng đều và không tương tác với nhau.",
        analysis: "Chọn C."
      }
    },
    {
      id: "p1-8",
      label: "Câu 8",
      prompt: "Biểu thức của định luật Boyle là",
      options: [
        { key: "A", text: "$pV = \\text{hằng số}$." },
        { key: "B", text: "$pT = \\text{hằng số}$." },
        { key: "C", text: "$\\dfrac{V}{T} = \\text{hằng số}$." },
        { key: "D", text: "$\\dfrac{p}{T} = \\text{hằng số}$." }
      ],
      answer: "A",
      explanation: {
        summary: "Định luật Boyle áp dụng cho quá trình đẳng nhiệt ($T = \\text{const}$).",
        steps: "Tích của áp suất và thể tích là một hằng số: $pV = \\text{hằng số}$.",
        analysis: "Chọn A. C là định luật Charles (đẳng áp), D là quá trình đẳng tích."
      }
    },
    {
      id: "p1-9",
      label: "Câu 9",
      prompt: "Phát biểu nào sau đây là phù hợp với định luật Charles?",
      options: [
        { key: "A", text: "Trong quá trình đẳng áp, thể tích một lượng khí xác định tỉ lệ nghịch với nhiệt độ tuyệt đối." },
        { key: "B", text: "Trong quá trình đẳng áp, thể tích của một lượng khí xác định tỉ lệ thuận với nhiệt độ tuyệt đối." },
        { key: "C", text: "Trong quá trình đẳng tích, thể tích tỉ lệ nghịch với nhiệt độ tuyệt đối." },
        { key: "D", text: "Trong quá trình đẳng áp, thể tích của một lượng khí xác định tỉ lệ thuận với nhiệt độ." }
      ],
      answer: "B",
      explanation: {
        summary:
          "Định luật Charles phát biểu cho quá trình đẳng áp và nhiệt độ <strong>tuyệt đối</strong> (Kelvin).",
        steps:
          "Khi áp suất không đổi: $\\dfrac{V}{T} = \\text{hằng số} \\Rightarrow V$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$.",
        analysis:
          "Chọn B. D sai vì thiếu từ 'tuyệt đối' (thể tích không tỉ lệ thuận với nhiệt độ Celsius $t$)."
      }
    },
    {
      id: "p1-10",
      label: "Câu 10",
      prompt:
        "Để tăng gấp đôi thể tích của một khối lượng khí lí tưởng nhất định ở $27^\\circ\\text{C}$ và giữ cho áp suất không đổi, người ta phải tăng nhiệt độ lên",
      options: [
        { key: "A", text: "$54^\\circ\\text{C}$." },
        { key: "B", text: "$327^\\circ\\text{C}$." },
        { key: "C", text: "$270^\\circ\\text{C}$." },
        { key: "D", text: "$600^\\circ\\text{C}$." }
      ],
      answer: "B",
      explanation: {
        summary:
          "Quá trình đẳng áp: $T_1 = 27 + 273 = 300\\text{ K}$, $V_2 = 2V_1$.",
        steps:
          "Áp dụng định luật Charles: $\\dfrac{V_2}{V_1} = \\dfrac{T_2}{T_1} = 2 \\Rightarrow T_2 = 2 \\cdot 300 = 600\\text{ K}$.<br/>Đổi sang độ C: $t_2 = 600 - 273 = 327^\\circ\\text{C}$.",
        analysis:
          "Chọn B. Bẫy rất phổ biến: nhân đôi $27^\\circ\\text{C}$ thành $54^\\circ\\text{C}$ (A) hoặc quên trừ $273$ chọn nhầm $600^\\circ\\text{C}$ (D)."
      }
    },
    {
      id: "p1-11",
      label: "Câu 11",
      prompt:
        "Phương trình trạng thái của một lượng khí lí tưởng xác định có dạng nào sau đây?",
      options: [
        { key: "A", text: "$\\dfrac{pV}{T} = \\text{hằng số}$." },
        { key: "B", text: "$\\dfrac{pT}{V} = \\text{hằng số}$." },
        { key: "C", text: "$\\dfrac{VT}{p} = \\text{hằng số}$." },
        { key: "D", text: "$pVT = \\text{hằng số}$." }
      ],
      answer: "A",
      explanation: {
        summary:
          "Phương trình trạng thái khí lí tưởng tổng hợp cả định luật Boyle và định luật Charles.",
        steps:
          "Với một lượng khí lí tưởng xác định ($n = \\text{const}$): $\\dfrac{pV}{T} = nR = \\text{hằng số}$.",
        analysis: "Chọn A."
      }
    },
    {
      id: "p1-12",
      label: "Câu 12",
      prompt:
        "Khối lượng khí Helium ở điều kiện chuẩn là $0^\\circ\\text{C}$ và áp suất $1,013\\cdot 10^5\\text{ Pa}$ có thể tích $22,3\\cdot 10^{-3}\\text{ m}^3$ có giá trị bao nhiêu? Biết khối lượng mol của khí Helium bằng $4\\text{ g/mol}$.",
      options: [
        { key: "A", text: "$3980\\text{ g}$." },
        { key: "B", text: "$1990\\text{ g}$." },
        { key: "C", text: "$3,98\\text{ g}$." },
        { key: "D", text: "$1,99\\text{ g}$." }
      ],
      answer: "C",
      explanation: {
        summary:
          "$T = 273\\text{ K}$; $p = 1,013\\cdot 10^5\\text{ Pa}$; $V = 22,3\\cdot 10^{-3}\\text{ m}^3$; $M = 4\\text{ g/mol}$.",
        steps:
          "Từ phương trình Clapeyron $pV = \\dfrac{m}{M}RT$:<br/>$$m = \\frac{pVM}{RT} = \\frac{1,013\\cdot 10^5 \\cdot 22,3\\cdot 10^{-3} \\cdot 4}{8,31 \\cdot 273} = \\frac{9035,96}{2268,63} \\approx 3,98\\text{ g}.$$",
        analysis:
          "Chọn C. Có thể ước lượng nhanh: $22,3\\text{ lít}$ ở đktc xấp xỉ $1\\text{ mol}$ khí $\\Rightarrow m \\approx 4\\text{ g}$."
      }
    }
  ],
  part2: [
    {
      id: "p2-1",
      label: "Câu 1",
      prompt:
        "Một bình đựng khí có dung tích $6\\cdot 10^{-3}\\text{ m}^3$ chứa khí ở áp suất $2,75\\cdot 10^6\\text{ Pa}$. Người ta dùng khí trong bình để bơm các quả bóng bay sao cho bóng có thể tích $3,3\\cdot 10^{-3}\\text{ m}^3$ và khí trong bóng có áp suất $10^5\\text{ Pa}$. Coi nhiệt độ của khí không đổi.",
      statements: [
        {
          key: "a",
          text: "Trong quá trình biến đổi đẳng nhiệt của một lượng khí xác định, áp suất tỉ lệ thuận với thể tích.",
          answer: false,
          explanation: "Sai. Trong quá trình đẳng nhiệt, áp suất tỉ lệ <strong>nghịch</strong> với thể tích."
        },
        {
          key: "b",
          text: "Biểu thức của định luật Boyle được áp dụng cho quá trình biến đổi này là $p_1 V_1 = p_2 V_2$.",
          answer: true,
          explanation: "Đúng vì nhiệt độ của khối khí không đổi."
        },
        {
          key: "c",
          text: "Đồ thị $p - V$ của quá trình này có dạng là một đường thẳng có đường nối dài đi qua gốc tọa độ.",
          answer: false,
          explanation: "Sai. Đồ thị đường đẳng nhiệt trong hệ $(p, V)$ là một đường <strong>hypebol</strong>."
        },
        {
          key: "d",
          text: "Số lượng bóng bơm được từ bình khí là $48$ quả.",
          answer: true,
          explanation: "Đúng. Sau khi bơm, trong bình vẫn còn lại khí ở áp suất $10^5\\text{ Pa}$ nên $N = \\dfrac{V_2 - V_1}{V_0} = \\dfrac{165 - 6}{3,3} = 48,18 \\Rightarrow 48$ quả."
        }
      ],
      explanation: {
        summary:
          "Bình khí: $V_1 = 6\\cdot 10^{-3}\\text{ m}^3$, $p_1 = 2,75\\cdot 10^6\\text{ Pa}$. Mỗi bóng: $V_0 = 3,3\\cdot 10^{-3}\\text{ m}^3$, $p_2 = 10^5\\text{ Pa}$.",
        steps:
          "Khi bơm đến khi áp suất trong bình giảm bằng áp suất trong bóng ($p_2 = 10^5\\text{ Pa}$) thì khí không thoát ra được nữa.<br/>Tổng thể tích khí ở áp suất $p_2$ (gồm khí trong $N$ quả bóng và khí còn dư trong bình):<br/>$$V_2 = V_1 + N V_0 = \\frac{p_1 V_1}{p_2} = \\frac{2,75\\cdot 10^6 \\cdot 6\\cdot 10^{-3}}{10^5} = 165\\cdot 10^{-3}\\text{ m}^3.$$<br/>Suy ra $N = \\dfrac{(165 - 6)\\cdot 10^{-3}}{3,3\\cdot 10^{-3}} = \\dfrac{159}{3,3} \\approx 48,18 \\Rightarrow$ bơm đầy được tối đa $48$ quả bóng.",
        analysis:
          "Cẩn thận ở ý d): nếu quên phần khí còn lại trong bình ($V_1$) sẽ tính ra $165/3,3 = 50$ quả (sai bản chất vật lý!)."
      }
    },
    {
      id: "p2-2",
      label: "Câu 2",
      prompt:
        "Một bình đựng một lượng khí lí tưởng có mật độ phân tử khí bằng $\\mu = 10^{26}\\text{ phân tử/m}^3$, nhiệt độ $T = 300\\text{ K}$.",
      statements: [
        {
          key: "a",
          text: "Động năng trung bình của một phân tử khí được cho bởi biểu thức: $\\overline{E_\\text{đ}} = \\dfrac{3}{2}kT$ với $k = 1,38\\cdot 10^{23}\\text{ J/K}$.",
          answer: false,
          explanation: "Sai ở giá trị hằng số Boltzmann: đúng phải là $k = 1,38\\cdot 10^{-23}\\text{ J/K}$ (có dấu trừ ở số mũ)."
        },
        {
          key: "b",
          text: "Động năng trung bình của phân tử khí chỉ phụ thuộc vào nhiệt độ tuyệt đối.",
          answer: true,
          explanation: "Đúng vì $\\overline{E_\\text{đ}} = \\dfrac{3}{2}kT$ chỉ phụ thuộc vào $T$."
        },
        {
          key: "c",
          text: "Động năng trung bình của mỗi phân tử khí xấp xỉ bằng $6,21\\cdot 10^{-21}\\text{ J}$.",
          answer: true,
          explanation: "Đúng: $\\overline{E_\\text{đ}} = \\dfrac{3}{2} \\cdot 1,38\\cdot 10^{-23} \\cdot 300 = 6,21\\cdot 10^{-21}\\text{ J}$."
        },
        {
          key: "d",
          text: "Áp suất của khí lí tưởng bằng $4,14\\cdot 10^5\\text{ Pa}$.",
          answer: true,
          explanation: "Đúng: $p = \\mu k T = 10^{26} \\cdot 1,38\\cdot 10^{-23} \\cdot 300 = 4,14\\cdot 10^5\\text{ Pa}$."
        }
      ],
      explanation: {
        summary:
          "$\\mu = 10^{26}\\text{ m}^{-3}$, $T = 300\\text{ K}$, $k = 1,38\\cdot 10^{-23}\\text{ J/K}$.",
        steps:
          "- Động năng trung bình: $\\overline{E_\\text{đ}} = \\dfrac{3}{2}kT = 1,5 \\cdot 1,38\\cdot 10^{-23} \\cdot 300 = 6,21\\cdot 10^{-21}\\text{ J}$.<br/>- Áp suất khí: $p = \\dfrac{2}{3}\\mu\\overline{E_\\text{đ}} = \\mu k T = 10^{26} \\cdot 1,38\\cdot 10^{-23} \\cdot 300 = 4,14\\cdot 10^5\\text{ Pa}$.",
        analysis:
          "Ý a) gài bẫy rất tinh vi ở dấu số mũ $10^{23}$ thay vì $10^{-23}$."
      }
    }
  ],
  part3: [
    {
      id: "p3-1",
      label: "Câu 1",
      prompt:
        "Để chuyển đổi nhiệt độ từ thang Celsius sang thang Kelvin, ta dùng công thức gần đúng: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$. Chuyển đổi nhiệt độ từ thang Celsius sang thang Fahrenheit ta dùng công thức: $t(^\\circ\\text{F}) = 1,8\\cdot t(^\\circ\\text{C}) + 32$. Nếu nhiệt độ đo được theo thang Kelvin là $293\\text{ K}$, hãy tính nhiệt độ tương ứng theo thang Fahrenheit.",
      answer: 68,
      tolerance: 0.2,
      displayAnswer: "68",
      unit: "°F",
      explanation: {
        summary: "Chuyển đổi hai bước: $\\text{K} \\to ^\\circ\\text{C} \\to ^\\circ\\text{F}$.",
        steps:
          "- $t(^\\circ\\text{C}) = 293 - 273 = 20^\\circ\\text{C}$.<br/>- $t(^\\circ\\text{F}) = 1,8 \\cdot 20 + 32 = 36 + 32 = 68^\\circ\\text{F}$.",
        analysis: "Đáp số: 68."
      }
    },
    {
      id: "p3-2",
      label: "Câu 2",
      prompt:
        "Nhiệt lượng cần cung cấp để làm hoá hơi hoàn toàn $500\\text{ g}$ nước ở $40^\\circ\\text{C}$ là bao nhiêu $\\text{kJ}$? Cho biết nhiệt hoá hơi riêng của nước là $2,45\\cdot 10^6\\text{ J/kg}$, nhiệt dung riêng của nước là $4200\\text{ J/(kg}\\cdot\\text{K)}$.",
      answer: 1351,
      tolerance: 1,
      displayAnswer: "1351",
      unit: "kJ",
      explanation: {
        summary:
          "Nước ở $40^\\circ\\text{C}$ phải được đun nóng đến $100^\\circ\\text{C}$ rồi mới hóa hơi hoàn toàn ($m = 0,5\\text{ kg}$).",
        steps:
          "- Nhiệt lượng đun sôi nước: $Q_1 = mc(100 - 40) = 0,5 \\cdot 4200 \\cdot 60 = 126000\\text{ J} = 126\\text{ kJ}$.<br/>- Nhiệt lượng hóa hơi ở $100^\\circ\\text{C}$: $Q_2 = mL = 0,5 \\cdot 2,45\\cdot 10^6 = 1225000\\text{ J} = 1225\\text{ kJ}$.<br/>- Tổng nhiệt lượng: $Q = Q_1 + Q_2 = 126 + 1225 = 1351\\text{ kJ}$.",
        analysis:
          "Đáp số: 1351. Không được quên nhiệt lượng đun nước từ $40^\\circ\\text{C}$ lên $100^\\circ\\text{C}$."
      }
    },
    {
      id: "p3-3",
      label: "Câu 3",
      prompt:
        "Một khối khí xác định biến đổi từ trạng thái (1) sang trạng thái (2) được biểu diễn trên hệ tọa độ $p - T$ như hình bên. Nếu khối khí ở trạng thái (1) có thể tích bằng $1,4\\text{ lít}$ và nhiệt độ $T_1 = \\dfrac{T_2}{1,5}$ thì thể tích của khối khí đó ở trạng thái (2) bằng bao nhiêu lít? (Kết quả được làm tròn đến chữ số thập phân thứ nhất).",
      svg:
        '<svg viewBox="0 0 280 220" width="100%" style="max-width:280px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><marker id="arr-d2-p33" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs>' +
          '<!-- Grid -->' +
          '<g stroke="#e2e8f0" stroke-width="1">' +
            '<line x1="45" y1="40" x2="235" y2="40"/><line x1="45" y1="70" x2="235" y2="70"/>' +
            '<line x1="45" y1="100" x2="235" y2="100"/><line x1="45" y1="130" x2="235" y2="130"/>' +
            '<line x1="45" y1="160" x2="235" y2="160"/>' +
            '<line x1="75" y1="30" x2="75" y2="190"/><line x1="105" y1="30" x2="105" y2="190"/>' +
            '<line x1="135" y1="30" x2="135" y2="190"/><line x1="165" y1="30" x2="165" y2="190"/>' +
            '<line x1="195" y1="30" x2="195" y2="190"/><line x1="225" y1="30" x2="225" y2="190"/>' +
          '</g>' +
          '<!-- Axes -->' +
          '<line x1="45" y1="190" x2="45" y2="25" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d2-p33)"/>' +
          '<line x1="45" y1="190" x2="245" y2="190" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d2-p33)"/>' +
          '<!-- Dashed projections -->' +
          '<line x1="45" y1="100" x2="105" y2="100" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
          '<line x1="105" y1="100" x2="105" y2="190" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
          '<line x1="165" y1="100" x2="165" y2="190" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
          '<!-- Process (1) -> (2) -->' +
          '<line x1="105" y1="100" x2="165" y2="100" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-d2-p33)"/>' +
          '<circle cx="105" cy="100" r="3.5" fill="#2563eb"/>' +
          '<circle cx="165" cy="100" r="3.5" fill="#2563eb"/>' +
          '<text x="54" y="34" font-size="13" font-weight="600" fill="#0f172a">p (atm)</text>' +
          '<text x="234" y="182" font-size="13" font-weight="600" fill="#0f172a">T (K)</text>' +
          '<text x="28" y="204" font-size="13" fill="#0f172a">O</text>' +
          '<text x="96" y="90" font-size="13" font-weight="700" fill="#1d4ed8">(1)</text>' +
          '<text x="156" y="90" font-size="13" font-weight="700" fill="#1d4ed8">(2)</text>' +
        '</svg>',
      answer: 2.1,
      tolerance: 0.05,
      displayAnswer: "2,1",
      unit: "lít",
      explanation: {
        summary:
          "Đoạn $(1) \\to (2)$ trên đồ thị $(p, T)$ vuông góc với trục $Op$ nên đây là quá trình <strong>đẳng áp</strong>.",
        steps:
          "Áp dụng định luật Charles:<br/>$$\\frac{V_2}{V_1} = \\frac{T_2}{T_1} = 1,5 \\Rightarrow V_2 = 1,4 \\cdot 1,5 = 2,1\\text{ lít}.$$",
        analysis: "Đáp số: 2,1."
      }
    },
    {
      id: "p3-4",
      label: "Câu 4",
      prompt:
        "Một lượng khí xác định thực hiện quá trình biến đổi trạng thái (1) sang trạng thái (2). Quá trình biến đổi này được biểu diễn bằng đồ thị hình vẽ. Nhiệt độ của chất khí ở trạng thái (1) bằng bao nhiêu độ C?",
      svg:
        '<svg viewBox="0 0 300 220" width="100%" style="max-width:300px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><marker id="arr-d2-p34" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker></defs>' +
          '<line x1="45" y1="185" x2="45" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d2-p34)"/>' +
          '<line x1="45" y1="185" x2="265" y2="185" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d2-p34)"/>' +
          '<!-- Dashed line from O to (1) -->' +
          '<line x1="45" y1="185" x2="105" y2="140" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="5,4"/>' +
          '<!-- Solid line (1) to (2) -->' +
          '<line x1="105" y1="140" x2="225" y2="50" stroke="#ea580c" stroke-width="2.6"/>' +
          '<!-- Projections -->' +
          '<line x1="45" y1="140" x2="105" y2="140" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<line x1="105" y1="140" x2="105" y2="185" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<line x1="45" y1="50" x2="225" y2="50" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<line x1="225" y1="50" x2="225" y2="185" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
          '<circle cx="105" cy="140" r="3.5" fill="#ea580c"/>' +
          '<circle cx="225" cy="50" r="3.5" fill="#ea580c"/>' +
          '<text x="32" y="24" font-size="13" font-style="italic" font-weight="600" fill="#0f172a">p</text>' +
          '<text x="244" y="176" font-size="13" font-weight="600" fill="#0f172a">T(K)</text>' +
          '<text x="28" y="198" font-size="13" fill="#0f172a">O</text>' +
          '<text x="28" y="145" font-size="13" fill="#0f172a">1</text>' +
          '<text x="28" y="55" font-size="13" fill="#0f172a">3</text>' +
          '<text x="212" y="203" font-size="13" fill="#0f172a">600</text>' +
          '<text x="95" y="130" font-size="13" font-weight="700" fill="#c2410c">(1)</text>' +
          '<text x="208" y="42" font-size="13" font-weight="700" fill="#c2410c">(2)</text>' +
        '</svg>',
      answer: -73,
      tolerance: 0.5,
      displayAnswer: "-73",
      unit: "°C",
      explanation: {
        summary:
          "Đường thẳng $(1) - (2)$ trong hệ $(p, T)$ kéo dài đi qua gốc $O$ nên là quá trình <strong>đẳng tích</strong>.",
        steps:
          "Ta có $\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2} \\Rightarrow \\dfrac{1}{T_1} = \\dfrac{3}{600} \\Rightarrow T_1 = 200\\text{ K}$.<br/>Đổi sang độ C: $t_1 = T_1 - 273 = 200 - 273 = -73^\\circ\\text{C}$.",
        analysis:
          "Đáp số: -73. Bẫy hay gặp: điền luôn $200$ (đơn vị Kelvin) mà quên đề yêu cầu theo <strong>độ C</strong>."
      }
    }
  ],
  part4: [
    {
      id: "p4-1",
      label: "Câu 1",
      prompt:
        "Thả một miếng kim loại có khối lượng $200\\text{ g}$ đã được đun nóng đến nhiệt độ $100^\\circ\\text{C}$ vào một cốc chứa $500\\text{ g}$ nước đang ở nhiệt độ $20^\\circ\\text{C}$. Nhiệt dung riêng của miếng kim loại là $400\\text{ J/(kg}\\cdot\\text{K)}$ và của nước là $4180\\text{ J/(kg}\\cdot\\text{K)}$. Bỏ qua nhiệt lượng trao đổi với cốc và với bên ngoài. Tính nhiệt độ khi cân bằng nhiệt xảy ra (làm tròn đến 2 chữ số thập phân).",
      subQuestions: [
        {
          id: "p4-1-a",
          label: "Nhiệt độ cân bằng $t$",
          points: 1.0,
          isBonus: false,
          answer: 22.95,
          tolerance: 0.1,
          displayAnswer: "22,95",
          unit: "°C"
        }
      ],
      explanation: {
        summary:
          "Miếng kim loại tỏa nhiệt: $m_1 = 0,2\\text{ kg}$, $c_1 = 400\\text{ J/(kg}\\cdot\\text{K)}$, $t_1 = 100^\\circ\\text{C}$. Nước thu nhiệt: $m_2 = 0,5\\text{ kg}$, $c_2 = 4180\\text{ J/(kg}\\cdot\\text{K)}$, $t_2 = 20^\\circ\\text{C}$.",
        steps:
          "Phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$:<br/>$$m_1 c_1 (t_1 - t) = m_2 c_2 (t - t_2)$$<br/>$$0,2 \\cdot 400 \\cdot (100 - t) = 0,5 \\cdot 4180 \\cdot (t - 20)$$<br/>$$80(100 - t) = 2090(t - 20) \\Rightarrow 2170t = 49800 \\Rightarrow t \\approx 22,95^\\circ\\text{C}.$$",
        analysis:
          "Kết quả nằm trong khoảng $(20^\\circ\\text{C}; 100^\\circ\\text{C})$ và rất gần $20^\\circ\\text{C}$ vì nhiệt dung của nước ($2090\\text{ J/K}$) lớn gấp nhiều lần nhiệt dung của miếng kim loại ($80\\text{ J/K}$)."
      }
    },
    {
      id: "p4-2",
      label: "Câu 2",
      prompt:
        "Biết khối lượng riêng của không khí ở $0^\\circ\\text{C}$ là $1,29\\text{ kg/m}^3$ và áp suất $1,01\\cdot 10^5\\text{ Pa}$. Tính khối lượng riêng của không khí ở nhiệt độ $80^\\circ\\text{C}$ và có áp suất $2,5\\cdot 10^5\\text{ Pa}$ (làm tròn đến 2 chữ số thập phân).",
      subQuestions: [
        {
          id: "p4-2-a",
          label: "Khối lượng riêng không khí $\\rho_2$",
          points: 1.0,
          isBonus: false,
          answer: 2.47,
          tolerance: 0.03,
          displayAnswer: "2,47",
          unit: "kg/m³"
        }
      ],
      explanation: {
        summary:
          "Trạng thái 1: $T_1 = 273\\text{ K}$, $p_1 = 1,01\\cdot 10^5\\text{ Pa}$, $\\rho_1 = 1,29\\text{ kg/m}^3$. Trạng thái 2: $T_2 = 80 + 273 = 353\\text{ K}$, $p_2 = 2,5\\cdot 10^5\\text{ Pa}$.",
        steps:
          "Với một lượng khí xác định ($V = m/\\rho$), từ phương trình trạng thái $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$ ta rút ra:<br/>$$\\frac{p_1}{\\rho_1 T_1} = \\frac{p_2}{\\rho_2 T_2} \\Rightarrow \\rho_2 = \\rho_1 \\cdot \\frac{p_2}{p_1} \\cdot \\frac{T_1}{T_2} = 1,29 \\cdot \\frac{2,5}{1,01} \\cdot \\frac{273}{353} \\approx 2,47\\text{ kg/m}^3.$$",
        analysis:
          "Ghi nhớ hệ thức tỉ lệ nhanh: $\\rho \\propto \\dfrac{p}{T}$."
      }
    },
    {
      id: "p4-3",
      label: "Câu 3",
      prompt:
        "Một lượng khí xác định biến đổi theo các quá trình $(1) - (2) - (3) - (4)$ trên lưới ô vuông đều như hình vẽ (đường $(1) - (2)$ là đường đẳng nhiệt). Biết nhiệt độ của chất khí ở trạng thái (1) là $T_1 = 600\\text{ K}$. Tính nhiệt độ của chất khí này ở trạng thái (4).",
      svg:
        '<svg viewBox="0 0 320 245" width="100%" style="max-width:320px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><marker id="arr-d2-p43" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker>' +
          '<marker id="arr-d2-org" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/></marker></defs>' +
          '<!-- 6x5 Grid (cell = 36px, origin at 48,210) -->' +
          '<g stroke="#cbd5e1" stroke-width="1">' +
            '<line x1="48" y1="30" x2="264" y2="30"/><line x1="48" y1="66" x2="264" y2="66"/>' +
            '<line x1="48" y1="102" x2="264" y2="102"/><line x1="48" y1="138" x2="264" y2="138"/>' +
            '<line x1="48" y1="174" x2="264" y2="174"/>' +
            '<line x1="84" y1="30" x2="84" y2="210"/><line x1="120" y1="30" x2="120" y2="210"/>' +
            '<line x1="156" y1="30" x2="156" y2="210"/><line x1="192" y1="30" x2="192" y2="210"/>' +
            '<line x1="228" y1="30" x2="228" y2="210"/><line x1="264" y1="30" x2="264" y2="210"/>' +
          '</g>' +
          '<!-- Axes -->' +
          '<line x1="48" y1="210" x2="48" y2="18" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d2-p43)"/>' +
          '<line x1="48" y1="210" x2="282" y2="210" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-d2-p43)"/>' +
          '<!-- Hyperbola guide (p*V = 8) -->' +
          '<path d="M 106,30 Q 120,66 156,114 T 264,162" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<!-- Process (1)=(2,4)->(120,66) to (2)=(4,2)->(192,138) -->' +
          '<path d="M 120,66 Q 145,108 192,138" fill="none" stroke="#ea580c" stroke-width="2.6"/>' +
          '<!-- Arrow mid-curve -->' +
          '<line x1="145" y1="100" x2="152" y2="107" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arr-d2-org)"/>' +
          '<!-- Process (2)=(4,2) to (3)=(4,1)->(192,174) -->' +
          '<line x1="192" y1="138" x2="192" y2="169" stroke="#ea580c" stroke-width="2.6" marker-end="url(#arr-d2-org)"/>' +
          '<!-- Process (3)=(4,1) to (4)=(1,1)->(84,174) -->' +
          '<line x1="192" y1="174" x2="89" y2="174" stroke="#ea580c" stroke-width="2.6" marker-end="url(#arr-d2-org)"/>' +
          '<circle cx="120" cy="66" r="3.5" fill="#ea580c"/>' +
          '<circle cx="192" cy="138" r="3.5" fill="#ea580c"/>' +
          '<circle cx="192" cy="174" r="3.5" fill="#ea580c"/>' +
          '<circle cx="84" cy="174" r="3.5" fill="#ea580c"/>' +
          '<text x="32" y="24" font-size="14" font-weight="600" fill="#0f172a">p</text>' +
          '<text x="276" y="200" font-size="14" font-weight="600" fill="#0f172a">V</text>' +
          '<text x="32" y="224" font-size="13" fill="#0f172a">O</text>' +
          '<text x="126" y="60" font-size="13" font-weight="700" fill="#c2410c">(1)</text>' +
          '<text x="198" y="134" font-size="13" font-weight="700" fill="#c2410c">(2)</text>' +
          '<text x="198" y="186" font-size="13" font-weight="700" fill="#c2410c">(3)</text>' +
          '<text x="72" y="192" font-size="13" font-weight="700" fill="#c2410c">(4)</text>' +
        '</svg>',
      subQuestions: [
        {
          id: "p4-3-a",
          label: "Nhiệt độ ở trạng thái (4) ($T_4$)",
          points: 1.0,
          isBonus: false,
          answer: 75,
          tolerance: 0.5,
          displayAnswer: "75",
          unit: "K"
        }
      ],
      explanation: {
        summary:
          "Đọc tọa độ theo đơn vị ô lưới: trạng thái $(1)$ có $V_1 = 2\\text{ ô},\\; p_1 = 4\\text{ ô}$; trạng thái $(2)$ có $V_2 = 4\\text{ ô},\\; p_2 = 2\\text{ ô}$; trạng thái $(3)$ có $V_3 = 4\\text{ ô},\\; p_3 = 1\\text{ ô}$; trạng thái $(4)$ có $V_4 = 1\\text{ ô},\\; p_4 = 1\\text{ ô}$.",
        steps:
          "Áp dụng trực tiếp phương trình trạng thái khí lí tưởng cho trạng thái (1) và trạng thái (4):<br/>$$\\frac{p_1 V_1}{T_1} = \\frac{p_4 V_4}{T_4} \\Rightarrow T_4 = T_1 \\cdot \\frac{p_4 V_4}{p_1 V_1} = 600 \\cdot \\frac{1 \\cdot 1}{4 \\cdot 2} = \\frac{600}{8} = 75\\text{ K}.$$<br/>(Kiểm tra qua từng quá trình: $T_2 = T_1 = 600\\text{ K}$; đẳng tích $(2)\\to(3)$ giảm áp suất 2 lần $\\Rightarrow T_3 = 300\\text{ K}$; đẳng áp $(3)\\to(4)$ giảm thể tích 4 lần $\\Rightarrow T_4 = 75\\text{ K}$).",
        analysis:
          "Với bài đồ thị lưới ô vuông, chỉ cần đếm chính xác số ô tọa độ của trạng thái đầu và trạng thái cuối rồi áp dụng thẳng phương trình trạng thái là nhanh và ít nhầm nhất."
      }
    }
  ]
};
