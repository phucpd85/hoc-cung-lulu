// Sinh tự động bởi tools/more_lessons.py — mảng 2 chiều + vector; kết quả mong đợi tính bằng clang++
(function () {
  const MORE = [
 {
  "id": "array2d",
  "emoji": "🧮",
  "title": "Mảng 2 chiều — bảng ô vuông",
  "theory": "\n<p>Mảng thường là <b>một hàng</b> hộp. <b>Mảng 2 chiều</b> là cả một <b>bảng</b> có hàng và cột — giống bàn cờ, bảng điểm, hay bản đồ trong trò chơi.</p>\n<pre class=\"mini\">int a[3][4];          // 3 hàng, 4 cột = 12 ô\na[1][2] = 7;          // hàng 1, cột 2 (đều đếm từ 0)\nint b[2][3] = {{1, 2, 3},\n               {4, 5, 6}};</pre>\n<p>Viết <code>a[hàng][cột]</code>. Muốn đi qua mọi ô thì dùng <b>hai vòng for lồng nhau</b>: vòng ngoài chạy hàng <code>i</code>, vòng trong chạy cột <code>j</code>.</p>\n<pre class=\"mini\">for (int i = 0; i &lt; 3; i++) {\n    for (int j = 0; j &lt; 4; j++) cout &lt;&lt; a[i][j] &lt;&lt; \" \";\n    cout &lt;&lt; endl;     // hết một hàng thì xuống dòng\n}</pre>\n<p>Còn có mảng <b>3 chiều</b>: <code>int k[2][3][4];</code> — giống nhiều tầng bảng chồng lên nhau (toà nhà 2 tầng, mỗi tầng 3×4 phòng).</p>\n<div class=\"tip\">👀 Soi từng bước: mảng 2 chiều hiện thành một <b>bảng</b> có số hàng bên trái, số cột phía trên — ô nào vừa đổi sẽ sáng lên.</div>\n<div class=\"tip\">⚠️ <code>int a[3][4]</code> có hàng 0…2 và cột 0…3. Không có <code>a[3][0]</code> hay <code>a[0][4]</code>!</div>",
  "examples": [
   {
    "title": "Bảng cửu chương 5 × 5",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int bang[5][5];\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j < 5; j++) {\n            bang[i][j] = (i + 1) * (j + 1);\n        }\n    }\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j < 5; j++) cout << bang[i][j] << \"\\t\";\n        cout << endl;\n    }\n    return 0;\n}"
   },
   {
    "title": "Tổng điểm từng bạn",
    "input": "3 4\n8 9 7 10\n6 5 8 7\n10 10 9 9",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;          // n bạn, mỗi bạn m môn\n    int diem[10][10];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> diem[i][j];\n    for (int i = 0; i < n; i++) {\n        int tong = 0;\n        for (int j = 0; j < m; j++) tong += diem[i][j];\n        cout << \"Ban \" << i + 1 << \": \" << tong << endl;\n    }\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "m2a",
    "title": "Tổng cả bảng",
    "desc": "Nhập n, m rồi bảng n hàng × m cột. In tổng tất cả các ô.",
    "hint": "Hai vòng for lồng nhau, cộng dồn a[i][j] vào biến tong.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 3\n1 2 3\n4 5 6",
      "out": "21"
     },
     {
      "in": "3 3\n5 -1 2\n0 7 3\n4 4 -6",
      "out": "18"
     },
     {
      "in": "1 4\n9 8 7 6",
      "out": "30"
     },
     {
      "in": "4 2\n1 1\n2 2\n3 3\n4 4",
      "out": "20"
     }
    ]
   },
   {
    "id": "m2b",
    "title": "Tổng từng hàng",
    "desc": "Nhập n, m rồi bảng n × m. Mỗi hàng in tổng của hàng đó trên một dòng.",
    "hint": "Vòng ngoài theo hàng i: đặt tong = 0, vòng trong cộng a[i][j], hết vòng trong thì in tong.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 3\n1 2 3\n4 5 6",
      "out": "6\n15"
     },
     {
      "in": "3 3\n5 -1 2\n0 7 3\n4 4 -6",
      "out": "6\n10\n2"
     },
     {
      "in": "1 4\n9 8 7 6",
      "out": "30"
     },
     {
      "in": "4 2\n1 1\n2 2\n3 3\n4 4",
      "out": "2\n4\n6\n8"
     }
    ]
   },
   {
    "id": "m2c",
    "title": "Tổng từng cột",
    "desc": "Nhập n, m rồi bảng n × m. In tổng của từng cột trên cùng một dòng, cách nhau dấu cách.",
    "hint": "Đổi vai hai vòng lặp: vòng NGOÀI chạy cột j, vòng TRONG chạy hàng i.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 3\n1 2 3\n4 5 6",
      "out": "5 7 9 "
     },
     {
      "in": "3 3\n5 -1 2\n0 7 3\n4 4 -6",
      "out": "9 10 -1 "
     },
     {
      "in": "1 4\n9 8 7 6",
      "out": "9 8 7 6 "
     },
     {
      "in": "4 2\n1 1\n2 2\n3 3\n4 4",
      "out": "10 10 "
     }
    ]
   },
   {
    "id": "m2d",
    "title": "Ô lớn nhất ở đâu?",
    "desc": "Nhập n, m rồi bảng n × m. In giá trị lớn nhất, rồi hàng và cột của nó (đếm từ 1). Nếu có nhiều ô bằng nhau, lấy ô gặp đầu tiên khi đọc từ trên xuống, trái sang phải.",
    "hint": "Coi a[0][0] là lớn nhất; gặp ô lớn hơn (dấu >, không phải >=) thì nhớ giá trị và vị trí i, j. In i + 1, j + 1.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 3\n1 2 3\n4 5 6",
      "out": "6 2 3"
     },
     {
      "in": "3 3\n5 -1 2\n0 7 3\n4 4 -6",
      "out": "7 2 2"
     },
     {
      "in": "1 4\n9 8 7 6",
      "out": "9 1 1"
     },
     {
      "in": "4 2\n1 1\n2 2\n3 3\n4 4",
      "out": "4 4 1"
     },
     {
      "in": "2 2\n3 3\n3 3",
      "out": "3 1 1"
     }
    ]
   },
   {
    "id": "m2e",
    "title": "Hai đường chéo",
    "desc": "Nhập n rồi bảng vuông n × n. In tổng đường chéo chính (từ góc trên trái xuống góc dưới phải) và tổng đường chéo phụ (từ góc trên phải xuống góc dưới trái), cách nhau dấu cách.",
    "hint": "Chéo chính là các ô a[i][i]. Chéo phụ là a[i][n - 1 - i]. Chỉ cần MỘT vòng for!",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\n1 2 3\n4 5 6\n7 8 9",
      "out": "15 15"
     },
     {
      "in": "1\n5",
      "out": "5 5"
     },
     {
      "in": "4\n1 0 0 2\n0 3 4 0\n0 5 6 0\n7 0 0 8",
      "out": "18 18"
     }
    ]
   },
   {
    "id": "m2f",
    "title": "Lật bảng (chuyển vị)",
    "desc": "Nhập n, m rồi bảng n × m. In bảng <b>chuyển vị</b>: hàng thành cột, cột thành hàng (m hàng × n cột), các số cách nhau dấu cách.",
    "hint": "Hàng j của bảng mới chính là cột j của bảng cũ: vòng ngoài j từ 0 đến m-1, vòng trong in a[i][j].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 3\n1 2 3\n4 5 6",
      "out": "1 4 \n2 5 \n3 6 "
     },
     {
      "in": "3 3\n5 -1 2\n0 7 3\n4 4 -6",
      "out": "5 0 4 \n-1 7 4 \n2 3 -6 "
     },
     {
      "in": "1 4\n9 8 7 6",
      "out": "9 \n8 \n7 \n6 "
     },
     {
      "in": "4 2\n1 1\n2 2\n3 3\n4 4",
      "out": "1 2 3 4 \n1 2 3 4 "
     }
    ]
   },
   {
    "id": "m2g",
    "title": "Xoay bảng 90°",
    "desc": "Nhập n, m rồi bảng n × m. In bảng sau khi <b>xoay 90° theo chiều kim đồng hồ</b> (m hàng × n cột).",
    "hint": "Vẽ ra giấy thử bảng 2×3! Hàng đầu tiên của bảng mới là cột 0 của bảng cũ, đọc từ DƯỚI lên trên.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    int a[20][20];\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 3\n1 2 3\n4 5 6",
      "out": "4 1 \n5 2 \n6 3 "
     },
     {
      "in": "3 3\n5 -1 2\n0 7 3\n4 4 -6",
      "out": "4 0 5 \n4 7 -1 \n-6 3 2 "
     },
     {
      "in": "1 4\n9 8 7 6",
      "out": "9 \n8 \n7 \n6 "
     },
     {
      "in": "4 2\n1 1\n2 2\n3 3\n4 4",
      "out": "4 3 2 1 \n4 3 2 1 "
     }
    ]
   },
   {
    "id": "m2h",
    "title": "Dò mìn",
    "desc": "Nhập n, m rồi n dòng, mỗi dòng m ký tự: <code>*</code> là mìn, <code>.</code> là ô trống. In lại bản đồ, nhưng thay mỗi ô trống bằng <b>số mìn ở 8 ô xung quanh</b>.",
    "hint": "Mỗi dòng là một string, nên g[i][j] là ký tự ở hàng i cột j. Với mỗi ô trống, xét x từ i-1 đến i+1, y từ j-1 đến j+1 — nhớ kiểm tra x, y không ra ngoài bảng.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    string g[20];\n    for (int i = 0; i < n; i++) cin >> g[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3 4\n*...\n..*.\n....",
      "out": "*211\n12*1\n0111"
     },
     {
      "in": "2 2\n**\n*.",
      "out": "**\n*3"
     },
     {
      "in": "1 5\n.*.*.",
      "out": "1*2*1"
     },
     {
      "in": "3 3\n...\n.*.\n...",
      "out": "111\n1*1\n111"
     }
    ]
   }
  ]
 },
 {
  "id": "vector",
  "emoji": "🎒",
  "title": "Vector — mảng biết co giãn",
  "theory": "\n<p>Mảng thường phải biết trước số ô (<code>int a[100]</code>). <b>Vector</b> giống một chiếc <b>balo thần kỳ</b>: cho thêm đồ vào thì nó tự rộng ra, lấy bớt thì nhỏ lại.</p>\n<pre class=\"mini\">#include &lt;vector&gt;\nvector&lt;int&gt; v;          // balo rỗng\nv.push_back(5);         // thêm 5 vào cuối → {5}\nv.push_back(8);         // → {5, 8}\ncout &lt;&lt; v.size();       // 2 phần tử\ncout &lt;&lt; v[0];           // 5 (vẫn đánh số từ 0 như mảng)\nv.pop_back();           // bỏ phần tử cuối → {5}</pre>\n<ul><li><code>vector&lt;int&gt; v(n, 0);</code> — tạo sẵn n phần tử, đều bằng 0.</li>\n<li><code>vector&lt;int&gt; v = {3, 1, 2};</code> — có sẵn 3 phần tử.</li>\n<li><code>v.back()</code> phần tử cuối, <code>v.front()</code> phần tử đầu, <code>v.empty()</code> hỏi \"rỗng chưa?\", <code>v.clear()</code> đổ hết.</li>\n<li><b>Duyệt nhanh</b>: <code>for (int x : v) cout &lt;&lt; x;</code> — \"với mỗi x trong v\". Muốn <b>sửa</b> phần tử thì thêm dấu &amp;: <code>for (int &amp;x : v) x *= 2;</code></li>\n<li><b>Sắp xếp</b> (cần <code>#include &lt;algorithm&gt;</code>): <code>sort(v.begin(), v.end());</code> tăng dần, thêm <code>greater&lt;int&gt;()</code> để giảm dần. Còn có <code>reverse</code>, <code>*max_element</code>, <code>*min_element</code>.</li></ul>\n<div class=\"tip\">👀 Soi từng bước: hộp vector có nhãn ghi số phần tử — xem nó dài ra mỗi lần <code>push_back</code>.</div>\n<div class=\"tip\">⚠️ Vector rỗng thì không có <code>v[0]</code>! Phải <code>push_back</code> trước, hoặc tạo sẵn bằng <code>vector&lt;int&gt; v(n)</code>.</div>",
  "examples": [
   {
    "title": "Nhập đến khi gặp 0",
    "input": "4 7 1 9 0",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v;\n    int x;\n    cin >> x;\n    while (x != 0) {\n        v.push_back(x);\n        cin >> x;\n    }\n    cout << \"Co \" << v.size() << \" so\" << endl;\n    for (int i = v.size() - 1; i >= 0; i--) cout << v[i] << \" \";\n    cout << endl;\n    return 0;\n}"
   },
   {
    "title": "Sắp xếp và nhân đôi",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 2, 9, 1, 7};\n    sort(v.begin(), v.end());\n    for (int x : v) cout << x << \" \";\n    cout << endl;\n    for (int &x : v) x = x * 2;\n    for (int x : v) cout << x << \" \";\n    cout << endl;\n    cout << \"Lon nhat: \" << *max_element(v.begin(), v.end()) << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "vea",
    "title": "Lọc số chẵn",
    "desc": "Nhập n rồi n số. Cho các số chẵn vào một vector. In số lượng số chẵn trên dòng đầu, dòng sau in các số chẵn đó.",
    "hint": "vector<int> chan; gặp x % 2 == 0 thì chan.push_back(x). Số lượng là chan.size().",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> chan;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6\n1 2 3 4 5 6",
      "out": "3\n2 4 6 "
     },
     {
      "in": "3\n1 3 5",
      "out": "0"
     },
     {
      "in": "4\n8 -2 0 7",
      "out": "3\n8 -2 0 "
     }
    ]
   },
   {
    "id": "veb",
    "title": "Đếm đến khi gặp số âm",
    "desc": "Nhập các số cho đến khi gặp một <b>số âm</b> (không tính số âm đó). In các số đã nhập theo thứ tự ngược lại.",
    "hint": "Chưa biết có bao nhiêu số → dùng vector + push_back. In ngược: i chạy từ v.size() - 1 xuống 0.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v;\n    int x;\n    cin >> x;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3 8 1 -1",
      "out": "1 8 3 "
     },
     {
      "in": "-5",
      "out": ""
     },
     {
      "in": "0 0 7 -2",
      "out": "7 0 0 "
     }
    ]
   },
   {
    "id": "vec",
    "title": "Sắp xếp hai chiều",
    "desc": "Nhập n rồi n số. Dòng 1 in dãy tăng dần, dòng 2 in dãy giảm dần.",
    "hint": "sort(v.begin(), v.end()) rồi in bằng for (int x : v). Giảm dần: sort(v.begin(), v.end(), greater<int>()) — hoặc reverse(v.begin(), v.end()).",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n3 1 4 1 5",
      "out": "1 1 3 4 5 \n5 4 3 1 1 "
     },
     {
      "in": "1\n42",
      "out": "42 \n42 "
     },
     {
      "in": "4\n-1 10 0 -7",
      "out": "-7 -1 0 10 \n10 0 -1 -7 "
     }
    ]
   },
   {
    "id": "ved",
    "title": "Bỏ số trùng",
    "desc": "Nhập n rồi n số. In các số khác nhau theo <b>thứ tự xuất hiện lần đầu</b>.",
    "hint": "Giữ vector da_co. Với mỗi số mới, duyệt da_co xem đã có chưa; chưa có thì push_back.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> daCo;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "7\n3 1 3 2 1 4 3",
      "out": "3 1 2 4 "
     },
     {
      "in": "3\n5 5 5",
      "out": "5 "
     },
     {
      "in": "4\n1 2 3 4",
      "out": "1 2 3 4 "
     }
    ]
   },
   {
    "id": "vee",
    "title": "Chồng đĩa",
    "desc": "Có một chồng đĩa (ban đầu rỗng). Nhập n rồi n lệnh: <code>them x</code> đặt đĩa số x lên trên cùng; <code>lay</code> lấy đĩa trên cùng ra; <code>xem</code> in số của đĩa trên cùng (nếu chồng rỗng in <code>RONG</code>). Lệnh <code>lay</code> khi chồng rỗng thì bỏ qua.",
    "hint": "Đây là \"ngăn xếp\": thêm/lấy ở cùng một đầu. them → push_back, lay → pop_back (nhớ kiểm tra empty()), xem → back().",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> chong;\n    for (int i = 0; i < n; i++) {\n        string lenh;\n        cin >> lenh;\n\n    }\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6\nthem 3\nthem 7\nxem\nlay\nxem\nlay",
      "out": "7\n3"
     },
     {
      "in": "3\nxem\nlay\nxem",
      "out": "RONG\nRONG"
     },
     {
      "in": "7\nthem 1\nthem 2\nthem 3\nlay\nlay\nthem 9\nxem",
      "out": "9"
     }
    ]
   },
   {
    "id": "vef",
    "title": "Số ở giữa (trung vị)",
    "desc": "Nhập n rồi n số. Sắp xếp rồi in số đứng giữa. Nếu n chẵn, in trung bình cộng của hai số đứng giữa.",
    "hint": "Sau khi sort, n lẻ: v[n / 2]. n chẵn: (v[n/2 - 1] + v[n/2]) / 2.0 — chia cho 2.0 để ra số thập phân.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n9 1 5 3 7",
      "out": "5"
     },
     {
      "in": "4\n4 1 3 2",
      "out": "2.5"
     },
     {
      "in": "1\n8",
      "out": "8"
     },
     {
      "in": "2\n1 2",
      "out": "1.5"
     }
    ]
   },
   {
    "id": "veg",
    "title": "Trộn hai dãy đã sắp xếp",
    "desc": "Nhập n và n số tăng dần, rồi m và m số tăng dần. In tất cả m + n số theo thứ tự tăng dần. Cố gắng làm <b>không dùng sort</b>!",
    "hint": "Hai con trỏ i (dãy a) và j (dãy b): số nào nhỏ hơn thì push_back vào kết quả rồi tiến con trỏ đó. Hết một dãy thì chép nốt dãy kia.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int m;\n    cin >> m;\n    vector<int> b(m);\n    for (int i = 0; i < m; i++) cin >> b[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\n1 4 9\n4\n2 3 10 11",
      "out": "1 2 3 4 9 10 11 "
     },
     {
      "in": "1\n5\n2\n1 9",
      "out": "1 5 9 "
     },
     {
      "in": "2\n1 1\n2\n1 2",
      "out": "1 1 1 2 "
     }
    ]
   },
   {
    "id": "veh",
    "title": "Tách chữ số",
    "desc": "Nhập số nguyên dương n. Cho từng chữ số vào vector, rồi in các chữ số <b>từ trái sang phải</b> cách nhau dấu cách, và dòng sau in chữ số lớn nhất.",
    "hint": "n % 10 lấy chữ số cuối, n /= 10 bỏ chữ số cuối → được các chữ số theo thứ tự ngược. Dùng reverse(d.begin(), d.end()) để đảo lại; *max_element(d.begin(), d.end()) cho số lớn nhất.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> d;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2024",
      "out": "2 0 2 4 \n4"
     },
     {
      "in": "7",
      "out": "7 \n7"
     },
     {
      "in": "90817",
      "out": "9 0 8 1 7 \n9"
     },
     {
      "in": "1000",
      "out": "1 0 0 0 \n1"
     }
    ]
   }
  ]
 },
 {
  "id": "vector2d",
  "emoji": "🗺️",
  "title": "Vector 2 chiều — bảng co giãn",
  "theory": "\n<p>Vector có thể chứa… vector! <code>vector&lt;vector&lt;int&gt;&gt;</code> là một <b>bảng</b> mà mỗi hàng là một vector.</p>\n<pre class=\"mini\">// bảng n hàng, m cột, toàn số 0\nvector&lt;vector&lt;int&gt;&gt; g(n, vector&lt;int&gt;(m, 0));\ng[1][2] = 7;            // dùng giống hệt mảng 2 chiều\ncout &lt;&lt; g.size();       // số hàng\ncout &lt;&lt; g[0].size();    // số cột của hàng 0</pre>\n<p>Điều đặc biệt: <b>mỗi hàng dài ngắn khác nhau được</b>! Ví dụ tam giác số: hàng 0 có 1 số, hàng 1 có 2 số… Thêm cả một hàng mới bằng <code>g.push_back(hang);</code>, thêm số vào hàng i bằng <code>g[i].push_back(x);</code></p>\n<ul><li>Duyệt từng hàng: <code>for (auto &amp;hang : g)</code> — <code>auto</code> nghĩa là \"máy tự đoán kiểu\".</li>\n<li>Rất hợp để <b>chia nhóm</b>: <code>nhom[k].push_back(x)</code> cho x vào nhóm số k.</li></ul>\n<div class=\"tip\">👀 Soi từng bước: vector 2 chiều cũng hiện thành bảng — hàng nào ngắn hơn thì bảng bị \"lẹm\".</div>\n<div class=\"tip\">💡 Khi nào dùng mảng, khi nào dùng vector? Biết trước kích thước nhỏ → mảng cũng được. Chưa biết trước, hay mỗi hàng dài khác nhau → vector.</div>",
  "examples": [
   {
    "title": "Tam giác Pascal",
    "input": "6",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> p;\n    for (int i = 0; i < n; i++) {\n        vector<int> hang(i + 1, 1);\n        for (int j = 1; j < i; j++) {\n            hang[j] = p[i - 1][j - 1] + p[i - 1][j];\n        }\n        p.push_back(hang);\n    }\n    for (auto &hang : p) {\n        for (int x : hang) cout << x << \" \";\n        cout << endl;\n    }\n    return 0;\n}"
   },
   {
    "title": "Chia nhóm theo số dư",
    "input": "8\n5 12 7 3 10 8 1 6",
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> nhom(3);   // 3 nhóm rỗng: dư 0, dư 1, dư 2\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        nhom[x % 3].push_back(x);\n    }\n    for (int k = 0; k < 3; k++) {\n        cout << \"Du \" << k << \":\";\n        for (int x : nhom[k]) cout << \" \" << x;\n        cout << endl;\n    }\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "w2a",
    "title": "Bảng nhân tam giác",
    "desc": "Nhập n. Tạo vector 2 chiều có n hàng, hàng i (đếm từ 1) gồm các số i×1, i×2, …, i×i. In bảng ra.",
    "hint": "Mỗi lượt i: tạo vector<int> hang rỗng, push_back i * j với j = 1..i, rồi g.push_back(hang).",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> g;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4",
      "out": "1 \n2 4 \n3 6 9 \n4 8 12 16 "
     },
     {
      "in": "1",
      "out": "1 "
     },
     {
      "in": "6",
      "out": "1 \n2 4 \n3 6 9 \n4 8 12 16 \n5 10 15 20 25 \n6 12 18 24 30 36 "
     }
    ]
   },
   {
    "id": "w2b",
    "title": "Chia nhóm",
    "desc": "Nhập n, k rồi n số không âm. Chia các số vào k nhóm theo số dư khi chia cho k. Với mỗi nhóm r = 0, 1, …, k-1 in một dòng: số lượng phần tử của nhóm, rồi các số trong nhóm theo thứ tự nhập.",
    "hint": "vector<vector<int>> nhom(k); rồi nhom[x % k].push_back(x). Nhóm r có nhom[r].size() phần tử.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n, k;\n    cin >> n >> k;\n    vector<vector<int>> nhom(k);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "7 3\n1 2 3 4 5 6 7",
      "out": "2 3 6\n3 1 4 7\n2 2 5"
     },
     {
      "in": "3 2\n2 4 6",
      "out": "3 2 4 6\n0"
     },
     {
      "in": "5 4\n9 0 13 2 4",
      "out": "2 0 4\n2 9 13\n1 2\n0"
     }
    ]
   },
   {
    "id": "w2c",
    "title": "Điểm cao nhất mỗi bạn",
    "desc": "Nhập n là số bạn. Mỗi bạn có một dòng: đầu tiên là k (số bài kiểm tra của bạn đó, các bạn có thể khác nhau), rồi k điểm. Lưu vào vector 2 chiều, rồi in điểm cao nhất của từng bạn, mỗi bạn một dòng.",
    "hint": "d[i].push_back(diem) cho từng điểm của bạn i. Điểm cao nhất: tự duyệt d[i] hoặc dùng *max_element(d[i].begin(), d[i].end()).",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> d(n);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\n2 7 9\n4 5 6 10 8\n1 3",
      "out": "9\n10\n3"
     },
     {
      "in": "1\n3 4 4 4",
      "out": "4"
     },
     {
      "in": "2\n5 1 2 3 4 5\n2 10 0",
      "out": "5\n10"
     }
    ]
   },
   {
    "id": "w2d",
    "title": "Bạn bè",
    "desc": "Có n bạn đánh số 1…n và m cặp bạn bè (nếu a là bạn của b thì b cũng là bạn của a). Nhập n, m rồi m cặp a b. Với mỗi bạn i từ 1 đến n, in một dòng: <code>i:</code> rồi danh sách bạn của i <b>tăng dần</b>.",
    "hint": "vector<vector<int>> ban(n + 1) — dùng chỉ số 1..n. Mỗi cặp a b: ban[a].push_back(b); ban[b].push_back(a). In xong thì sort từng ban[i].",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    vector<vector<int>> ban(n + 1);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4 3\n1 2\n3 1\n2 4",
      "out": "1: 2 3\n2: 1 4\n3: 1\n4: 2"
     },
     {
      "in": "3 0",
      "out": "1:\n2:\n3:"
     },
     {
      "in": "5 4\n5 1\n5 2\n5 3\n4 5",
      "out": "1: 5\n2: 5\n3: 5\n4: 5\n5: 1 2 3 4"
     }
    ]
   },
   {
    "id": "w2e",
    "title": "Xoắn ốc",
    "desc": "Nhập n (1 ≤ n ≤ 8). Điền các số 1, 2, …, n×n vào bảng n × n theo hình <b>xoắn ốc</b> bắt đầu từ góc trên trái, đi sang phải, xuống dưới, sang trái, lên trên… In bảng, các số cách nhau dấu cách.",
    "hint": "Tạo bảng toàn số 0. Đi theo hướng hiện tại; nếu bước tiếp theo ra ngoài bảng hoặc ô đã có số thì rẽ phải. Hướng: phải (0, 1), xuống (1, 0), trái (0, -1), lên (-1, 0).",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> g(n, vector<int>(n, 0));\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3",
      "out": "1 2 3 \n8 9 4 \n7 6 5 "
     },
     {
      "in": "1",
      "out": "1 "
     },
     {
      "in": "4",
      "out": "1 2 3 4 \n12 13 14 5 \n11 16 15 6 \n10 9 8 7 "
     },
     {
      "in": "5",
      "out": "1 2 3 4 5 \n16 17 18 19 6 \n15 24 25 20 7 \n14 23 22 21 8 \n13 12 11 10 9 "
     }
    ]
   },
   {
    "id": "w2f",
    "title": "Đếm đường đi trên lưới",
    "desc": "Robot đứng ở góc trên trái của lưới n × m, chỉ được đi <b>sang phải</b> hoặc <b>xuống dưới</b>. Ô <code>#</code> là tảng đá, không đi vào được; ô <code>.</code> đi được. Có bao nhiêu cách đi tới góc dưới phải?",
    "hint": "Quy hoạch động trên bảng: soCach[i][j] = soCach[i-1][j] + soCach[i][j-1] (đến từ trên hoặc từ trái). Ô đá thì bằng 0. Ô xuất phát bằng 1.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    vector<string> g(n);\n    for (int i = 0; i < n; i++) cin >> g[i];\n    vector<vector<long long>> soCach(n, vector<long long>(m, 0));\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3 3\n...\n...\n...",
      "out": "6"
     },
     {
      "in": "3 3\n...\n.#.\n...",
      "out": "2"
     },
     {
      "in": "2 2\n.#\n#.",
      "out": "0"
     },
     {
      "in": "5 6\n......\n.#....\n...#..\n......\n..#...",
      "out": "25"
     }
    ]
   },
   {
    "id": "w2g",
    "title": "Đếm hòn đảo",
    "desc": "Bản đồ n × m: <code>#</code> là đất, <code>.</code> là biển. Các ô đất chạm nhau theo cạnh (trên, dưới, trái, phải) thuộc cùng một hòn đảo. Đếm số hòn đảo.",
    "hint": "Gặp ô đất chưa thăm: dem++, rồi \"loang\" hết cả đảo — dùng vector làm chồng (push_back / back / pop_back) chứa các ô cần thăm, mỗi ô thăm xong đổi thành biển để không đếm lại. Mẹo: lưu ô (r, c) thành một số r * m + c.",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    vector<string> g(n);\n    for (int i = 0; i < n; i++) cin >> g[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4 5\n##..#\n#...#\n..#..\n.....",
      "out": "3"
     },
     {
      "in": "2 2\n..\n..",
      "out": "0"
     },
     {
      "in": "3 3\n###\n#.#\n###",
      "out": "1"
     },
     {
      "in": "3 4\n#.#.\n.#.#\n#.#.",
      "out": "6"
     }
    ]
   },
   {
    "id": "w2h",
    "title": "Trò chơi sự sống",
    "desc": "Lưới n × m: <code>#</code> là ô sống, <code>.</code> là ô chết. Mỗi ô có 8 ô hàng xóm. Sau một bước: ô sống có 2 hoặc 3 hàng xóm sống thì vẫn sống, ngược lại chết; ô chết có đúng 3 hàng xóm sống thì sống lại. In lưới sau <b>một bước</b>.",
    "hint": "Phải tính bảng MỚI dựa trên bảng CŨ: tạo bản sao vector<string> moi = g; đếm hàng xóm trong g, ghi kết quả vào moi. Nếu sửa thẳng g thì các ô sau sẽ đếm sai!",
    "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n, m;\n    cin >> n >> m;\n    vector<string> g(n);\n    for (int i = 0; i < n; i++) cin >> g[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5 5\n.....\n..#..\n..#..\n..#..\n.....",
      "out": ".....\n.....\n.###.\n.....\n....."
     },
     {
      "in": "4 4\n....\n.##.\n.##.\n....",
      "out": "....\n.##.\n.##.\n...."
     },
     {
      "in": "3 3\n#.#\n.#.\n#.#",
      "out": ".#.\n#.#\n.#."
     }
    ]
   }
  ]
 }
];
  let k = LESSONS.findIndex((x) => x.id === 'array');
  for (const l of MORE) { if (LESSONS.find((x) => x.id === l.id)) continue; LESSONS.splice(++k, 0, l); }
})();
