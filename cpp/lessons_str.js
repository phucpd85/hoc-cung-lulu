// Sinh tự động bởi tools/string_lessons.py — bài chuỗi ký tự; kết quả mong đợi tính bằng clang++
(function () {
  const STR = [
 {
  "id": "string",
  "emoji": "🔤",
  "title": "Chuỗi ký tự — string",
  "theory": "\n<p><b>string</b> là một dãy <b>ký tự</b> (chữ cái, chữ số, dấu cách, dấu chấm…). Mỗi ký tự là một <code>char</code>, viết trong dấu nháy đơn: <code>'a'</code>, <code>'7'</code>, <code>' '</code>.</p>\n<pre class=\"mini\">string ten = \"Lu lu\";\ncout &lt;&lt; ten.length();     // 5 ký tự (dấu cách cũng tính)\ncout &lt;&lt; ten[0];           // 'L' — đánh số từ 0 như mảng\nten += \"!\";               // nối thêm → \"Lu lu!\"\nfor (char c : ten) cout &lt;&lt; c &lt;&lt; '-';   // duyệt từng ký tự</pre>\n<p><b>Nhập chuỗi</b> có 2 cách:</p>\n<ul><li><code>cin &gt;&gt; s;</code> chỉ đọc <b>một từ</b> (dừng ở dấu cách).</li>\n<li><code>getline(cin, s);</code> đọc <b>cả dòng</b>, kể cả dấu cách.</li></ul>\n<div class=\"tip\">⚠️ Bẫy kinh điển: sau <code>cin &gt;&gt; n;</code> mà gọi ngay <code>getline</code> thì nhận được dòng rỗng (vì phím Enter còn sót lại). Thêm <code>cin.ignore();</code> trước <code>getline</code> để bỏ ký tự xuống dòng đó.</div>\n<p><b>Ký tự cũng là số</b> (mã ASCII): <code>'a'</code> = 97, <code>'b'</code> = 98… nên:</p>\n<ul><li><code>c - 'a'</code> cho biết c là chữ thứ mấy (0, 1, 2…); <code>c - '0'</code> đổi ký tự số thành con số: <code>'7' - '0'</code> = 7.</li>\n<li><code>toupper(c)</code> / <code>tolower(c)</code> đổi hoa / thường; <code>isdigit(c)</code>, <code>isalpha(c)</code>, <code>isspace(c)</code> hỏi \"có phải chữ số / chữ cái / khoảng trắng không?\" (cần <code>#include &lt;cctype&gt;</code>).</li></ul>\n<div class=\"tip\">👀 Soi từng bước: biến string hiện cả chuỗi trong dấu nháy — xem nó thay đổi sau mỗi lệnh <code>+=</code> hay <code>s[i] = …</code>.</div>",
  "examples": [
   {
    "title": "Đếm nguyên âm",
    "input": "Hoc lap trinh that vui",
    "code": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    int dem = 0;\n    for (char c : s) {\n        char t = tolower(c);\n        if (t == 'a' || t == 'e' || t == 'i' || t == 'o' || t == 'u') dem++;\n    }\n    cout << \"Co \" << dem << \" nguyen am\" << endl;\n    return 0;\n}"
   },
   {
    "title": "Viết hoa và đảo ngược",
    "input": "lulu",
    "code": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    for (int i = 0; i < s.length(); i++) {\n        s[i] = toupper(s[i]);\n    }\n    cout << s << endl;\n    string nguoc = \"\";\n    for (int i = s.length() - 1; i >= 0; i--) {\n        nguoc += s[i];\n    }\n    cout << nguoc << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "st1",
    "title": "Đếm nguyên âm",
    "desc": "Nhập một dòng chữ. Đếm số nguyên âm <code>a e i o u</code> (cả chữ hoa lẫn chữ thường).",
    "hint": "Duyệt từng ký tự, đổi về chữ thường bằng tolower rồi so sánh với 5 nguyên âm.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "Hoc lap trinh that vui",
      "out": "6"
     },
     {
      "in": "AEIOU aeiou",
      "out": "10"
     },
     {
      "in": "xyz",
      "out": "0"
     }
    ]
   },
   {
    "id": "st2",
    "title": "Viết hoa cả dòng",
    "desc": "Nhập một dòng chữ, in lại toàn bộ bằng chữ <b>HOA</b>.",
    "hint": "for (char &c : s) c = toupper(c); — có dấu & mới sửa được chuỗi gốc.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "xin chao lu lu",
      "out": "XIN CHAO LU LU"
     },
     {
      "in": "C++ is Fun 123",
      "out": "C++ IS FUN 123"
     },
     {
      "in": "abc",
      "out": "ABC"
     }
    ]
   },
   {
    "id": "st3",
    "title": "Đảo ngược một từ",
    "desc": "Nhập một từ, in từ đó viết ngược.",
    "hint": "Cho i chạy từ s.length() - 1 về 0 và in s[i].",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "lulu",
      "out": "ulul"
     },
     {
      "in": "abcdef",
      "out": "fedcba"
     },
     {
      "in": "x",
      "out": "x"
     }
    ]
   },
   {
    "id": "st4",
    "title": "Từ đối xứng",
    "desc": "Nhập một từ (chỉ chữ thường). In <code>YES</code> nếu đọc xuôi hay ngược đều giống nhau (ví dụ <code>racecar</code>), ngược lại in <code>NO</code>.",
    "hint": "So sánh s[i] với s[n - 1 - i] cho i từ 0 tới n/2.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "racecar",
      "out": "YES"
     },
     {
      "in": "lulu",
      "out": "NO"
     },
     {
      "in": "abba",
      "out": "YES"
     },
     {
      "in": "a",
      "out": "YES"
     }
    ]
   },
   {
    "id": "st5",
    "title": "Phân loại ký tự",
    "desc": "Nhập một dòng. In 3 số: số <b>chữ cái</b>, số <b>chữ số</b>, số <b>dấu cách</b> trong dòng đó, cách nhau dấu cách.",
    "hint": "Dùng isalpha(c), isdigit(c) và so sánh c == ' '.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "Lop 5A co 32 ban",
      "out": "9 3 4"
     },
     {
      "in": "abc",
      "out": "3 0 0"
     },
     {
      "in": "1 2 3",
      "out": "0 3 2"
     }
    ]
   },
   {
    "id": "st6",
    "title": "Tổng chữ số của số khổng lồ",
    "desc": "Nhập một số nguyên dương có thể dài tới 100 chữ số (quá lớn cho <code>long long</code>!). In tổng các chữ số của nó.",
    "hint": "Đọc số vào string. Mỗi ký tự c là một chữ số; c - '0' đổi nó thành con số thật.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "12345",
      "out": "15"
     },
     {
      "in": "99999999999999999999999999999999999999",
      "out": "342"
     },
     {
      "in": "7",
      "out": "7"
     }
    ]
   },
   {
    "id": "st7",
    "title": "Viết hoa chữ đầu mỗi từ",
    "desc": "Nhập một dòng gồm các từ viết thường, cách nhau đúng một dấu cách. In lại với chữ cái đầu mỗi từ được viết hoa. Ví dụ <code>hoc lap trinh</code> → <code>Hoc Lap Trinh</code>.",
    "hint": "Ký tự s[i] là chữ đầu từ khi i == 0 hoặc ký tự đứng trước nó là dấu cách.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "hoc lap trinh",
      "out": "Hoc Lap Trinh"
     },
     {
      "in": "lu lu la robot",
      "out": "Lu Lu La Robot"
     },
     {
      "in": "a",
      "out": "A"
     }
    ]
   },
   {
    "id": "st8",
    "title": "Mật mã Caesar",
    "desc": "Dòng 1 là số k (0 ≤ k ≤ 25), dòng 2 là một câu chữ thường. Dịch mỗi chữ cái đi k vị trí trong bảng chữ cái (quá <code>z</code> thì quay lại <code>a</code>), giữ nguyên dấu cách. In câu đã mã hoá.",
    "hint": "Nhớ cin.ignore() trước getline! Chữ c đổi thành 'a' + (c - 'a' + k) % 26.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    int k;\n    cin >> k;\n    cin.ignore();\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\nhello world",
      "out": "khoor zruog"
     },
     {
      "in": "1\nzoo",
      "out": "app"
     },
     {
      "in": "13\nlu lu",
      "out": "yh yh"
     }
    ]
   }
  ]
 },
 {
  "id": "string2",
  "emoji": "✂️",
  "title": "Xử lý chuỗi: tìm, cắt, thay, ghép",
  "theory": "\n<p>string có sẵn nhiều \"công cụ\" mạnh:</p>\n<pre class=\"mini\">string s = \"con meo con cho\";\ns.find(\"con\");        // 0  — vị trí xuất hiện đầu tiên\ns.find(\"con\", 1);     // 8  — tìm tiếp từ vị trí 1\ns.find(\"ga\");         // string::npos — KHÔNG thấy\ns.substr(4, 3);       // \"meo\" — cắt 3 ký tự từ vị trí 4\ns.erase(0, 4);        // xoá 4 ký tự đầu → \"meo con cho\"\ns.insert(0, \"be \");   // chèn → \"be meo con cho\"\ns.replace(3, 3, \"ga\");// thay 3 ký tự từ vị trí 3 → \"be ga con cho\"</pre>\n<ul><li>Kiểm tra có tìm thấy không: <code>if (s.find(x) != string::npos)</code>.</li>\n<li><code>reverse(s.begin(), s.end())</code> đảo chuỗi, <code>sort(s.begin(), s.end())</code> xếp các ký tự theo thứ tự (cần <code>#include &lt;algorithm&gt;</code>).</li>\n<li>Đổi qua lại số ↔ chữ: <code>stoi(\"123\")</code> → 123, <code>to_string(45)</code> → \"45\".</li>\n<li>So sánh chuỗi bằng <code>==</code>, <code>&lt;</code> (theo thứ tự từ điển: <code>\"an\" &lt; \"ba\"</code>).</li></ul>\n<div class=\"tip\">💡 Mẹo tách từ: duyệt từng ký tự, gom vào biến <code>tu</code>; gặp dấu cách thì xử lý <code>tu</code> rồi đặt lại <code>tu = \"\"</code>. Đừng quên từ cuối cùng sau vòng lặp!</div>",
  "examples": [
   {
    "title": "Đếm số lần xuất hiện của một từ",
    "input": "con meo con cho con ga\ncon",
    "code": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s, x;\n    getline(cin, s);\n    cin >> x;\n    int dem = 0;\n    int p = s.find(x);\n    while (p != string::npos) {\n        dem++;\n        p = s.find(x, p + 1);\n    }\n    cout << x << \" xuat hien \" << dem << \" lan\" << endl;\n    return 0;\n}"
   },
   {
    "title": "Tách các từ",
    "input": "Lu lu hoc C++",
    "code": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    string tu = \"\";\n    int stt = 1;\n    for (char c : s) {\n        if (c == ' ') {\n            cout << stt << \". \" << tu << endl;\n            stt++;\n            tu = \"\";\n        } else {\n            tu += c;\n        }\n    }\n    cout << stt << \". \" << tu << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "ss1",
    "title": "Đếm số từ",
    "desc": "Nhập một dòng, các từ cách nhau bởi <b>một hoặc nhiều</b> dấu cách, có thể có dấu cách ở đầu và cuối dòng. Đếm số từ.",
    "hint": "Một từ bắt đầu khi gặp ký tự không phải dấu cách mà ngay trước đó là dấu cách (hoặc đầu dòng). Dùng biến bool dangTrongTu.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "xin chao cac ban",
      "out": "4"
     },
     {
      "in": "   nhieu    dau   cach  ",
      "out": "3"
     },
     {
      "in": "mot",
      "out": "1"
     }
    ]
   },
   {
    "id": "ss2",
    "title": "Tìm tất cả vị trí",
    "desc": "Dòng 1 là một câu, dòng 2 là một từ x. In tất cả vị trí (đếm từ 0) mà x xuất hiện trong câu, cách nhau dấu cách. Không thấy thì in <code>-1</code>.",
    "hint": "p = s.find(x); trong khi p != string::npos thì in p rồi tìm tiếp: p = s.find(x, p + 1).",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s, x;\n    getline(cin, s);\n    cin >> x;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "con meo con cho\ncon",
      "out": "0 8 "
     },
     {
      "in": "banana\nana",
      "out": "1 3 "
     },
     {
      "in": "abc\nz",
      "out": "-1"
     }
    ]
   },
   {
    "id": "ss3",
    "title": "Thay mèo bằng chó",
    "desc": "Nhập một dòng. Thay <b>mọi</b> chữ <code>meo</code> bằng <code>cho</code> rồi in kết quả.",
    "hint": "Tìm \"meo\", dùng s.replace(p, 3, \"cho\"), rồi tìm tiếp từ p + 3.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "con meo den va con meo trang",
      "out": "con cho den va con cho trang"
     },
     {
      "in": "meomeo",
      "out": "chocho"
     },
     {
      "in": "khong co gi",
      "out": "khong co gi"
     }
    ]
   },
   {
    "id": "ss4",
    "title": "Dọn dấu cách",
    "desc": "Nhập một dòng có thể có dấu cách thừa (ở đầu, cuối, hoặc nhiều dấu liền nhau). In lại sao cho các từ cách nhau đúng <b>một</b> dấu cách và không có dấu cách ở đầu/cuối.",
    "hint": "Tách từng từ (gom ký tự vào w); mỗi khi xong một từ thì nối vào kết quả, thêm 1 dấu cách giữa các từ.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "   hoc    lap   trinh  ",
      "out": "hoc lap trinh"
     },
     {
      "in": "mot hai",
      "out": "mot hai"
     },
     {
      "in": "  a  ",
      "out": "a"
     }
    ]
   },
   {
    "id": "ss5",
    "title": "Họ và tên",
    "desc": "Nhập họ tên đầy đủ trên một dòng (các từ cách nhau một dấu cách, ít nhất 2 từ). Dòng 1 in <b>tên</b> (từ cuối), dòng 2 in <b>họ</b> (từ đầu).",
    "hint": "Tên = s.substr(s.rfind(' ') + 1). Họ = s.substr(0, s.find(' ')). rfind tìm từ cuối chuỗi.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    return 0;\n}",
    "tests": [
     {
      "in": "Nguyen Van An",
      "out": "An\nNguyen"
     },
     {
      "in": "Tran Thi Bich Ngoc",
      "out": "Ngoc\nTran"
     },
     {
      "in": "Le Na",
      "out": "Na\nLe"
     }
    ]
   },
   {
    "id": "ss6",
    "title": "Nén chuỗi",
    "desc": "Nhập một từ. Nén các ký tự giống nhau đứng liền nhau thành \"ký tự + số lần\". Ví dụ <code>aaabccdddd</code> → <code>a3b1c2d4</code>.",
    "hint": "Đứng ở i, cho j chạy tiếp chừng nào s[j] == s[i]. Số lần là j - i; nối s[i] và to_string(j - i) vào kết quả; rồi i = j.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "aaabccdddd",
      "out": "a3b1c2d4"
     },
     {
      "in": "abc",
      "out": "a1b1c1"
     },
     {
      "in": "zzzzzzzzzzzz",
      "out": "z12"
     }
    ]
   },
   {
    "id": "ss7",
    "title": "Cộng hai số khổng lồ",
    "desc": "Nhập hai số nguyên dương, mỗi số có thể dài tới 100 chữ số. In tổng của chúng. (Cộng như ở lớp 2: từ phải sang trái, có nhớ!)",
    "hint": "Đi từ chữ số cuối của cả hai số: t = chữ số a + chữ số b + nhớ; ghi t % 10, nhớ = t / 10. Kết quả bị ngược nên cuối cùng reverse.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "123 989",
      "out": "1112"
     },
     {
      "in": "99999999999999999999 1",
      "out": "100000000000000000000"
     },
     {
      "in": "5 7",
      "out": "12"
     },
     {
      "in": "123456789123456789123456789 987654321987654321987654321",
      "out": "1111111111111111111111111110"
     }
    ]
   },
   {
    "id": "ss8",
    "title": "Đảo chữ (anagram)",
    "desc": "Nhập hai từ chữ thường. In <code>YES</code> nếu từ này được tạo ra bằng cách xáo trộn các chữ cái của từ kia (ví dụ <code>listen</code> và <code>silent</code>), ngược lại in <code>NO</code>.",
    "hint": "Sắp xếp các chữ cái của cả hai từ: sort(a.begin(), a.end()). Hai từ là đảo chữ khi sau khi sắp xếp chúng bằng nhau.",
    "starter": "#include <iostream>\n#include <string>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "listen silent",
      "out": "YES"
     },
     {
      "in": "lulu luul",
      "out": "YES"
     },
     {
      "in": "abc abd",
      "out": "NO"
     },
     {
      "in": "aab ab",
      "out": "NO"
     }
    ]
   }
  ]
 }
];
  let k = LESSONS.findIndex((x) => x.id === 'vector2d'); if (k < 0) k = LESSONS.findIndex((x) => x.id === 'array');
  for (const l of STR) { if (LESSONS.find((x) => x.id === l.id)) continue; LESSONS.splice(++k, 0, l); }
})();
