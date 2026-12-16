// Sinh tự động bởi tools/algo_lessons.py — phần THUẬT TOÁN; kết quả mong đợi tính bằng clang++
(function () {
  const ALGO = [
 {
  "id": "algo1",
  "emoji": "🧭",
  "title": "Thuật toán là gì? Đếm, tổng, lớn nhất",
  "theory": "\n<p><b>Thuật toán</b> là <b>các bước rõ ràng</b> để giải một bài toán — giống công thức nấu ăn: làm theo đúng từng bước là ra món ăn.</p>\n<p>Ba \"công thức\" dùng nhiều nhất khi xử lý một dãy số:</p>\n<ul><li><b>Đếm</b>: tạo biến <code>dem = 0</code>, gặp phần tử thoả điều kiện thì <code>dem++</code>.</li>\n<li><b>Tính tổng</b>: tạo <code>tong = 0</code>, cộng dồn từng phần tử.</li>\n<li><b>Tìm lớn nhất</b>: coi phần tử đầu là lớn nhất, gặp phần tử lớn hơn thì cập nhật.</li></ul>\n<div class=\"tip\">🧠 Trước khi gõ code, hãy nói to các bước bằng tiếng Việt. Nói được thì code được!</div>",
  "examples": [
   {
    "title": "Lớn nhất và vị trí của nó",
    "input": "6\n4 9 2 9 1 7",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[100];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int lon = a[0], viTri = 0;\n    for (int i = 1; i < n; i++) {\n        if (a[i] > lon) {\n            lon = a[i];\n            viTri = i;\n        }\n    }\n    cout << \"Lon nhat \" << lon << \" o vi tri \" << viTri << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al1a",
    "title": "Đếm số chẵn",
    "desc": "Nhập n rồi n số. Đếm có bao nhiêu số chẵn.",
    "hint": "Biến đếm d = 0; gặp x % 2 == 0 thì d++.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n1 2 3 4 6",
      "out": "3"
     },
     {
      "in": "3\n1 3 5",
      "out": "0"
     },
     {
      "in": "4\n0 -2 7 8",
      "out": "3"
     }
    ]
   },
   {
    "id": "al1b",
    "title": "Nhỏ nhất",
    "desc": "Nhập n rồi n số. In số nhỏ nhất.",
    "hint": "Giống tìm lớn nhất, chỉ đổi dấu so sánh.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n4 2 8 1 9",
      "out": "1"
     },
     {
      "in": "1\n7",
      "out": "7"
     },
     {
      "in": "3\n-5 -9 0",
      "out": "-9"
     }
    ]
   },
   {
    "id": "al1c",
    "title": "Vị trí số lớn nhất cuối cùng",
    "desc": "Nhập n rồi n số. Có thể có nhiều số bằng nhau và cùng lớn nhất — in vị trí (đếm từ 1) của số lớn nhất <b>xuất hiện cuối cùng</b>.",
    "hint": "Dùng >= thay vì > để lấy vị trí cuối cùng.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6\n4 9 2 9 1 7",
      "out": "4"
     },
     {
      "in": "3\n5 5 5",
      "out": "3"
     },
     {
      "in": "4\n1 2 3 4",
      "out": "4"
     }
    ]
   },
   {
    "id": "al1d",
    "title": "Lớn nhì",
    "desc": "Nhập n (n ≥ 2) số khác nhau. In số lớn thứ hai.",
    "hint": "Giữ 2 biến m1 (lớn nhất), m2 (lớn nhì). Gặp số lớn hơn m1 thì m2 = m1 trước khi m1 = x.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n4 9 2 7 1",
      "out": "7"
     },
     {
      "in": "2\n3 8",
      "out": "3"
     },
     {
      "in": "4\n10 40 30 20",
      "out": "30"
     }
    ]
   },
   {
    "id": "al1e",
    "title": "Trung bình các số dương",
    "desc": "Nhập n rồi n số. In trung bình cộng các số dương; nếu không có số dương in <code>0</code>.",
    "hint": "Vừa cộng tổng vừa đếm; chia (double) tong / dem.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n1 -2 3 -4 5",
      "out": "3"
     },
     {
      "in": "3\n-1 -2 0",
      "out": "0"
     },
     {
      "in": "4\n2 2 2 3",
      "out": "2.25"
     }
    ]
   },
   {
    "id": "al1f",
    "title": "Chuỗi tăng dài nhất",
    "desc": "Nhập n rồi n số. Tìm độ dài đoạn liên tiếp tăng dần (mỗi số lớn hơn số trước) dài nhất.",
    "hint": "Giữ độ dài hiện tại cur: tăng thì cur++, không tăng thì cur = 1; luôn cập nhật best.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "8\n1 2 3 1 2 3 4 0",
      "out": "4"
     },
     {
      "in": "3\n5 4 3",
      "out": "1"
     },
     {
      "in": "5\n1 2 3 4 5",
      "out": "5"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo2",
  "emoji": "🔢",
  "title": "Thuật toán số học",
  "theory": "\n<p>Nhiều bài toán thú vị chỉ xoay quanh <b>con số</b>:</p>\n<ul><li><b>Số nguyên tố</b>: chỉ chia hết cho 1 và chính nó. Chỉ cần thử chia đến <code>√n</code> (khi <code>i * i &lt;= n</code>) — nhanh hơn rất nhiều!</li>\n<li><b>UCLN</b> (thuật toán Euclid, hơn 2300 năm tuổi): <code>ucln(a, b) = ucln(b, a % b)</code>, dừng khi b = 0. <b>BCNN</b> = a / UCLN × b.</li>\n<li><b>Sàng Eratosthenes</b>: gạch bỏ bội của 2, 3, 5… — số nào còn lại là số nguyên tố.</li></ul>\n<div class=\"tip\">⚡ Thử chia đến √n thay vì đến n: với n = 1 000 000 chỉ cần 1000 lần thử thay vì 1 triệu lần!</div>",
  "examples": [
   {
    "title": "Sàng Eratosthenes đến 30",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 30;\n    bool laHop[31] = {};\n    for (int i = 2; i * i <= n; i++) {\n        if (!laHop[i]) {\n            for (int j = i * i; j <= n; j += i) laHop[j] = true;\n        }\n    }\n    for (int i = 2; i <= n; i++) if (!laHop[i]) cout << i << \" \";\n    cout << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al2a",
    "title": "Kiểm tra nguyên tố",
    "desc": "Nhập n. In <code>YES</code> nếu n là số nguyên tố, ngược lại <code>NO</code>.",
    "hint": "Thử chia i từ 2 khi i * i <= n.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "7",
      "out": "YES"
     },
     {
      "in": "1",
      "out": "NO"
     },
     {
      "in": "91",
      "out": "NO"
     },
     {
      "in": "97",
      "out": "YES"
     },
     {
      "in": "2",
      "out": "YES"
     }
    ]
   },
   {
    "id": "al2b",
    "title": "Đếm số nguyên tố",
    "desc": "Nhập n (≤ 2000), đếm có bao nhiêu số nguyên tố từ 1 đến n.",
    "hint": "Dùng sàng: mảng bool đánh dấu hợp số.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "10",
      "out": "4"
     },
     {
      "in": "1",
      "out": "0"
     },
     {
      "in": "100",
      "out": "25"
     },
     {
      "in": "2000",
      "out": "303"
     }
    ]
   },
   {
    "id": "al2c",
    "title": "BCNN",
    "desc": "Nhập a, b. In bội chung nhỏ nhất.",
    "hint": "BCNN = a / UCLN(a, b) * b (chia trước để khỏi tràn số).",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4 6",
      "out": "12"
     },
     {
      "in": "7 5",
      "out": "35"
     },
     {
      "in": "12 18",
      "out": "36"
     },
     {
      "in": "100 25",
      "out": "100"
     }
    ]
   },
   {
    "id": "al2d",
    "title": "Phân tích thừa số nguyên tố",
    "desc": "Nhập n ≥ 2, in các thừa số nguyên tố theo thứ tự tăng dần, cách nhau dấu cách. Ví dụ 60 → <code>2 2 3 5</code>.",
    "hint": "Thử chia i = 2, 3, …; chừng nào n % i == 0 thì in i và n /= i. Cuối cùng nếu n > 1 thì in nốt n.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "60",
      "out": "2 2 3 5"
     },
     {
      "in": "13",
      "out": "13"
     },
     {
      "in": "1024",
      "out": "2 2 2 2 2 2 2 2 2 2 "
     },
     {
      "in": "84",
      "out": "2 2 3 7"
     }
    ]
   },
   {
    "id": "al2e",
    "title": "Số hoàn hảo",
    "desc": "Số hoàn hảo bằng tổng các ước nhỏ hơn nó (6 = 1 + 2 + 3). Nhập n, in <code>YES</code> hoặc <code>NO</code>.",
    "hint": "Cộng các ước i < n rồi so sánh với n.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6",
      "out": "YES"
     },
     {
      "in": "28",
      "out": "YES"
     },
     {
      "in": "12",
      "out": "NO"
     },
     {
      "in": "1",
      "out": "NO"
     }
    ]
   },
   {
    "id": "al2f",
    "title": "Lũy thừa chia dư",
    "desc": "Nhập a, b, m. Tính (a<sup>b</sup>) % m với b có thể lớn tới 1 000 000 (phải lấy dư sau mỗi lần nhân).",
    "hint": "Lũy thừa nhanh: nếu b lẻ thì r = r * a % m; rồi a = a * a % m; b /= 2. Lặp tới khi b = 0.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b, m;\n    cin >> a >> b >> m;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 10 1000",
      "out": "24"
     },
     {
      "in": "3 0 7",
      "out": "1"
     },
     {
      "in": "7 1000000 13",
      "out": "9"
     },
     {
      "in": "5 3 2",
      "out": "1"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo3",
  "emoji": "🔎",
  "title": "Tìm kiếm tuần tự và nhị phân",
  "theory": "\n<p><b>Tìm tuần tự</b>: xem lần lượt từng phần tử cho đến khi thấy. Đơn giản, nhưng dãy 1 triệu số có thể phải xem 1 triệu lần.</p>\n<p><b>Tìm nhị phân</b> (chỉ dùng cho dãy <b>đã sắp xếp</b>): nhìn vào giữa — nếu số cần tìm nhỏ hơn thì bỏ nửa phải, lớn hơn thì bỏ nửa trái. Mỗi lần loại được một nửa!</p>\n<p>Giống trò <b>đoán số từ 1 đến 100</b>: đoán 50, nghe \"nhỏ hơn\" thì đoán 25… chỉ cần tối đa <b>7 lần</b>.</p>\n<div class=\"tip\">👀 Soi từng bước ví dụ: xem <code>trai</code>, <code>phai</code>, <code>giua</code> thu hẹp lại sau mỗi lượt.</div>",
  "examples": [
   {
    "title": "Tìm nhị phân",
    "input": "23",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[10] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n    int x;\n    cin >> x;\n    int trai = 0, phai = 9, viTri = -1;\n    while (trai <= phai) {\n        int giua = (trai + phai) / 2;\n        if (a[giua] == x) { viTri = giua; break; }\n        else if (a[giua] < x) trai = giua + 1;\n        else phai = giua - 1;\n    }\n    cout << \"Vi tri: \" << viTri << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al3a",
    "title": "Tìm vị trí đầu tiên",
    "desc": "Nhập n, n số, rồi x. In vị trí đầu tiên (đếm từ 1) của x; không có in <code>-1</code>.",
    "hint": "Duyệt i từ 0; gặp a[i] == x thì ghi vị trí và break.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n3 7 2 7 1\n7",
      "out": "2"
     },
     {
      "in": "3\n1 2 3\n9",
      "out": "-1"
     },
     {
      "in": "4\n5 5 5 5\n5",
      "out": "1"
     }
    ]
   },
   {
    "id": "al3b",
    "title": "Đếm số lần xuất hiện",
    "desc": "Nhập n, n số, rồi x. In số lần x xuất hiện.",
    "hint": "Biến đếm.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6\n1 2 1 3 1 4\n1",
      "out": "3"
     },
     {
      "in": "3\n1 2 3\n5",
      "out": "0"
     },
     {
      "in": "2\n7 7\n7",
      "out": "2"
     }
    ]
   },
   {
    "id": "al3c",
    "title": "Tìm nhị phân",
    "desc": "Nhập n và n số <b>tăng dần</b>, rồi x. In vị trí (đếm từ 0) của x bằng tìm nhị phân, không có in <code>-1</code>.",
    "hint": "trai = 0, phai = n - 1; while (trai <= phai) { giua = (trai + phai) / 2; ... }",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "10\n2 5 8 12 16 23 38 56 72 91\n23",
      "out": "5"
     },
     {
      "in": "5\n1 3 5 7 9\n4",
      "out": "-1"
     },
     {
      "in": "1\n42\n42",
      "out": "0"
     },
     {
      "in": "6\n1 2 3 4 5 6\n1",
      "out": "0"
     }
    ]
   },
   {
    "id": "al3d",
    "title": "Đoán số trong ít lần nhất",
    "desc": "Số bí mật nằm trong khoảng 1…n. Nếu mỗi lần đều đoán ở giữa (tìm nhị phân), trường hợp xấu nhất cần bao nhiêu lần đoán? Nhập n, in kết quả.",
    "hint": "k lần đoán phân biệt được tối đa 2^k - 1 số. Tìm k nhỏ nhất để 2^k - 1 >= n.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "100",
      "out": "7"
     },
     {
      "in": "1",
      "out": "1"
     },
     {
      "in": "1000",
      "out": "10"
     },
     {
      "in": "1000000",
      "out": "20"
     }
    ]
   },
   {
    "id": "al3e",
    "title": "Căn bậc hai nguyên",
    "desc": "Nhập n (0 ≤ n ≤ 10<sup>12</sup>). In số nguyên k lớn nhất mà k × k ≤ n — dùng tìm nhị phân (không dùng sqrt).",
    "hint": "Tìm nhị phân trên đáp án k trong [0, 1000000]: nếu giua * giua <= n thì ghi nhận và tìm bên phải.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "10",
      "out": "3"
     },
     {
      "in": "0",
      "out": "0"
     },
     {
      "in": "1000000000000",
      "out": "1000000"
     },
     {
      "in": "99",
      "out": "9"
     }
    ]
   },
   {
    "id": "al3f",
    "title": "Vị trí chèn",
    "desc": "Nhập n số tăng dần và x. In vị trí (đếm từ 0) của số đầu tiên ≥ x (nếu mọi số đều nhỏ hơn x thì in n).",
    "hint": "trai = 0, phai = n; while (trai < phai) { giua; nếu a[giua] < x thì trai = giua + 1, ngược lại phai = giua; }",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n1 3 5 7 9\n6",
      "out": "3"
     },
     {
      "in": "4\n2 4 6 8\n1",
      "out": "0"
     },
     {
      "in": "3\n1 2 3\n10",
      "out": "3"
     },
     {
      "in": "5\n1 2 2 2 5\n2",
      "out": "1"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo4",
  "emoji": "📊",
  "title": "Thuật toán sắp xếp",
  "theory": "\n<p>Sắp xếp dãy số tăng dần là bài toán kinh điển nhất của tin học. Ba cách dễ hiểu:</p>\n<ul><li><b>Nổi bọt</b>: so hai số cạnh nhau, sai thứ tự thì đổi chỗ. Số lớn nhất \"nổi\" dần về cuối như bong bóng.</li>\n<li><b>Chọn</b>: tìm số nhỏ nhất, đưa lên đầu; rồi tìm số nhỏ nhất trong phần còn lại…</li>\n<li><b>Chèn</b>: giống xếp bài trên tay — lấy từng lá, chèn vào đúng chỗ trong phần đã xếp.</li></ul>\n<p><b>Sắp xếp đếm</b>: nếu các số nhỏ (ví dụ điểm 0–10), chỉ cần đếm mỗi số xuất hiện mấy lần rồi in ra — cực nhanh!</p>\n<div class=\"tip\">👀 Soi từng bước để thấy các ô trong mảng đổi chỗ cho nhau — ô nào vừa đổi sẽ nhấp nháy.</div>",
  "examples": [
   {
    "title": "Sắp xếp chọn",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[6] = {29, 10, 14, 37, 13, 5};\n    int n = 6;\n    for (int i = 0; i < n - 1; i++) {\n        int nho = i;\n        for (int j = i + 1; j < n; j++) {\n            if (a[j] < a[nho]) nho = j;\n        }\n        swap(a[i], a[nho]);\n    }\n    for (int i = 0; i < n; i++) cout << a[i] << \" \";\n    cout << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al4a",
    "title": "Sắp xếp tăng dần",
    "desc": "Nhập n rồi n số, in dãy đã sắp xếp tăng dần (dùng nổi bọt, chọn hoặc chèn).",
    "hint": "Hai vòng lặp lồng; swap(a[j], a[j + 1]) khi a[j] > a[j + 1].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n5 2 8 1 4",
      "out": "1 2 4 5 8 "
     },
     {
      "in": "1\n7",
      "out": "7 "
     },
     {
      "in": "6\n3 3 1 2 1 2",
      "out": "1 1 2 2 3 3 "
     }
    ]
   },
   {
    "id": "al4b",
    "title": "Sắp xếp giảm dần",
    "desc": "Nhập n rồi n số, in dãy giảm dần.",
    "hint": "Chỉ cần đổi dấu so sánh.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n5 2 8 1 4",
      "out": "8 5 4 2 1 "
     },
     {
      "in": "3\n1 2 3",
      "out": "3 2 1 "
     }
    ]
   },
   {
    "id": "al4c",
    "title": "Đếm số lần đổi chỗ",
    "desc": "Nhập n rồi n số. Chạy nổi bọt và in số lần đã đổi chỗ hai phần tử.",
    "hint": "Mỗi lần swap thì tăng biến đếm.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n5 2 8 1 4",
      "out": "6"
     },
     {
      "in": "4\n1 2 3 4",
      "out": "0"
     },
     {
      "in": "4\n4 3 2 1",
      "out": "6"
     }
    ]
   },
   {
    "id": "al4d",
    "title": "Trung vị",
    "desc": "Nhập n (lẻ) rồi n số. In <b>trung vị</b> — số đứng giữa sau khi sắp xếp.",
    "hint": "Sắp xếp rồi in a[n / 2].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n5 2 8 1 4",
      "out": "4"
     },
     {
      "in": "1\n9",
      "out": "9"
     },
     {
      "in": "7\n7 1 6 2 5 3 4",
      "out": "4"
     }
    ]
   },
   {
    "id": "al4e",
    "title": "Sắp xếp điểm bằng cách đếm",
    "desc": "Nhập n rồi n điểm (số nguyên 0–10). In các điểm tăng dần bằng <b>sắp xếp đếm</b>.",
    "hint": "int dem[11] = {}; dem[x]++; rồi với mỗi v từ 0 đến 10 in v đúng dem[v] lần.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "8\n7 3 10 3 0 7 7 5",
      "out": "0 3 3 5 7 7 7 10 "
     },
     {
      "in": "3\n10 10 10",
      "out": "10 10 10 "
     },
     {
      "in": "5\n1 2 3 4 5",
      "out": "1 2 3 4 5 "
     }
    ]
   },
   {
    "id": "al4f",
    "title": "Ba bạn cao nhất",
    "desc": "Nhập n (≥ 3) rồi chiều cao n bạn. In chiều cao 3 bạn cao nhất, từ cao đến thấp.",
    "hint": "Sắp xếp giảm dần rồi in 3 phần tử đầu.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n140 152 138 160 149",
      "out": "160 152 149"
     },
     {
      "in": "3\n120 130 125",
      "out": "130 125 120"
     },
     {
      "in": "6\n150 150 140 160 155 150",
      "out": "160 155 150"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo5",
  "emoji": "🧮",
  "title": "Mảng cộng dồn, hai con trỏ, cửa sổ trượt",
  "theory": "\n<p>Ba \"mẹo\" giúp chương trình chạy nhanh hơn rất nhiều:</p>\n<ul><li><b>Mảng cộng dồn</b>: <code>s[i] = a[1] + … + a[i]</code>. Khi đó tổng đoạn từ l đến r chỉ là <code>s[r] - s[l - 1]</code> — không cần cộng lại từ đầu!</li>\n<li><b>Hai con trỏ</b>: trên dãy đã sắp xếp, đặt một \"ngón tay\" ở đầu, một ở cuối, rồi dịch dần vào giữa.</li>\n<li><b>Cửa sổ trượt</b>: tổng k số liên tiếp — khi trượt sang phải 1 ô, chỉ cần <b>cộng số mới, trừ số cũ</b>.</li></ul>",
  "examples": [
   {
    "title": "Tổng đoạn bằng mảng cộng dồn",
    "input": "6\n3 1 4 1 5 9\n2 5",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[100], s[101];\n    s[0] = 0;\n    for (int i = 1; i <= n; i++) {\n        cin >> a[i];\n        s[i] = s[i - 1] + a[i];\n    }\n    int l, r;\n    cin >> l >> r;\n    cout << \"Tong doan: \" << s[r] - s[l - 1] << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al5a",
    "title": "Nhiều câu hỏi tổng đoạn",
    "desc": "Nhập n, n số, rồi q câu hỏi, mỗi câu gồm l r (đếm từ 1). Với mỗi câu in tổng các số từ vị trí l đến r, mỗi kết quả một dòng.",
    "hint": "Xây s[i] = s[i - 1] + a[i]; câu hỏi (l, r) có đáp án s[r] - s[l - 1].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n1 2 3 4 5\n3\n1 5\n2 3\n4 4",
      "out": "15\n5\n4"
     },
     {
      "in": "3\n10 -5 7\n2\n1 2\n2 3",
      "out": "5\n2"
     }
    ]
   },
   {
    "id": "al5b",
    "title": "Đảo ngược mảng",
    "desc": "Nhập n rồi n số. Đảo ngược mảng <b>tại chỗ</b> (đổi chỗ phần tử đầu-cuối) rồi in ra.",
    "hint": "Hai con trỏ trai = 0, phai = n - 1; đổi chỗ rồi dịch vào giữa.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5\n1 2 3 4 5",
      "out": "5 4 3 2 1 "
     },
     {
      "in": "4\n9 8 7 6",
      "out": "6 7 8 9 "
     },
     {
      "in": "1\n3",
      "out": "3 "
     }
    ]
   },
   {
    "id": "al5c",
    "title": "Tổng hai số bằng x",
    "desc": "Nhập n số <b>tăng dần</b> và x. In <code>YES</code> nếu có hai số (ở hai vị trí khác nhau) có tổng bằng x, ngược lại <code>NO</code>.",
    "hint": "Tổng nhỏ quá thì dịch trai sang phải, lớn quá thì dịch phai sang trái.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6\n1 3 4 6 8 11\n10",
      "out": "YES"
     },
     {
      "in": "4\n1 2 3 4\n10",
      "out": "NO"
     },
     {
      "in": "2\n5 5\n10",
      "out": "YES"
     },
     {
      "in": "5\n2 4 6 8 10\n7",
      "out": "NO"
     }
    ]
   },
   {
    "id": "al5d",
    "title": "Cửa sổ k số lớn nhất",
    "desc": "Nhập n, k và n số. In tổng lớn nhất của k số liên tiếp.",
    "hint": "Tính tổng k số đầu; mỗi bước trượt: s += a[i] - a[i - k].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, k;\n    cin >> n >> k;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "7 3\n1 4 2 10 2 3 1",
      "out": "16"
     },
     {
      "in": "5 1\n-1 -5 -2 -8 -3",
      "out": "-1"
     },
     {
      "in": "4 4\n1 2 3 4",
      "out": "10"
     }
    ]
   },
   {
    "id": "al5e",
    "title": "Xoay mảng",
    "desc": "Nhập n, k và n số. Xoay mảng sang phải k bước (số cuối chạy về đầu) rồi in ra. Ví dụ 1 2 3 4 5, k = 2 → <code>4 5 1 2 3</code>.",
    "hint": "Phần tử ở vị trí i sẽ sang vị trí (i + k) % n — dùng mảng phụ b.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, k;\n    cin >> n >> k;\n    int a[1000], b[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5 2\n1 2 3 4 5",
      "out": "4 5 1 2 3 "
     },
     {
      "in": "3 3\n7 8 9",
      "out": "7 8 9 "
     },
     {
      "in": "4 5\n1 2 3 4",
      "out": "4 1 2 3 "
     }
    ]
   },
   {
    "id": "al5f",
    "title": "Đoạn ngắn nhất có tổng ≥ s",
    "desc": "Nhập n, s và n số dương. In độ dài đoạn liên tiếp ngắn nhất có tổng ≥ s, không có in <code>0</code>.",
    "hint": "Cửa sổ co giãn: mở rộng bên phải; khi tổng ≥ s thì ghi nhận độ dài và thu hẹp bên trái.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, s;\n    cin >> n >> s;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "6 7\n2 3 1 2 4 3",
      "out": "2"
     },
     {
      "in": "3 100\n1 2 3",
      "out": "0"
     },
     {
      "in": "5 5\n1 1 5 1 1",
      "out": "1"
     },
     {
      "in": "4 4\n1 1 1 1",
      "out": "4"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo6",
  "emoji": "🪆",
  "title": "Đệ quy — hàm gọi chính nó",
  "theory": "\n<p><b>Đệ quy</b> là khi một hàm <b>gọi lại chính nó</b> với bài toán nhỏ hơn — giống búp bê Nga: mở một con ra lại thấy con nhỏ hơn bên trong.</p>\n<p>Mỗi hàm đệ quy cần 2 phần:</p>\n<ul><li><b>Điểm dừng</b>: bài toán đủ nhỏ để trả lời ngay (ví dụ <code>0! = 1</code>).</li>\n<li><b>Bước đệ quy</b>: đưa về bài toán nhỏ hơn (ví dụ <code>n! = n × (n-1)!</code>).</li></ul>\n<div class=\"tip\">👀 Soi từng bước: mỗi lần gọi hàm sẽ hiện thêm một khung \"trong hàm\" mới với biến n riêng. Quên điểm dừng thì máy gọi mãi không dứt!</div>",
  "examples": [
   {
    "title": "Giai thừa đệ quy",
    "input": "4",
    "code": "#include <iostream>\nusing namespace std;\n\nint giaiThua(int n) {\n    if (n == 0) return 1;\n    return n * giaiThua(n - 1);\n}\n\nint main() {\n    int n;\n    cin >> n;\n    cout << n << \"! = \" << giaiThua(n) << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al6a",
    "title": "Tổng 1 đến n bằng đệ quy",
    "desc": "Viết hàm đệ quy <code>tong(n)</code> = 1 + 2 + … + n. Nhập n, in tong(n).",
    "hint": "tong(0) = 0; tong(n) = n + tong(n - 1).",
    "starter": "#include <iostream>\nusing namespace std;\n\nint tong(int n) {\n    // điểm dừng?\n\n    // bước đệ quy?\n\n}\n\nint main() {\n    int n;\n    cin >> n;\n    cout << tong(n) << endl;\n    return 0;\n}",
    "tests": [
     {
      "in": "10",
      "out": "55"
     },
     {
      "in": "0",
      "out": "0"
     },
     {
      "in": "100",
      "out": "5050"
     }
    ]
   },
   {
    "id": "al6b",
    "title": "Fibonacci đệ quy",
    "desc": "f(1) = f(2) = 1, f(n) = f(n-1) + f(n-2). Viết hàm đệ quy, nhập n (≤ 20), in f(n).",
    "hint": "Điểm dừng: n <= 2 thì trả về 1.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "1",
      "out": "1"
     },
     {
      "in": "10",
      "out": "55"
     },
     {
      "in": "20",
      "out": "6765"
     }
    ]
   },
   {
    "id": "al6c",
    "title": "Tổng chữ số đệ quy",
    "desc": "Viết hàm đệ quy tính tổng các chữ số của n. Nhập n, in kết quả.",
    "hint": "s(n) = n % 10 + s(n / 10), dừng khi n = 0.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2026",
      "out": "10"
     },
     {
      "in": "0",
      "out": "0"
     },
     {
      "in": "99999",
      "out": "45"
     }
    ]
   },
   {
    "id": "al6d",
    "title": "Tháp Hà Nội",
    "desc": "Chuyển n đĩa từ cọc 1 sang cọc 3 (cọc 2 làm trung gian), mỗi lần một đĩa, đĩa to không được đặt lên đĩa nhỏ. In từng bước dạng <code>1 -> 3</code>, mỗi bước một dòng.",
    "hint": "Chuyển n-1 đĩa sang cọc trung gian, chuyển đĩa to nhất sang đích, rồi chuyển n-1 đĩa từ trung gian sang đích.",
    "starter": "#include <iostream>\nusing namespace std;\n\nvoid thap(int n, int tu, int trungGian, int den) {\n\n}\n\nint main() {\n    int n;\n    cin >> n;\n    thap(n, 1, 2, 3);\n    return 0;\n}",
    "tests": [
     {
      "in": "1",
      "out": "1 -> 3"
     },
     {
      "in": "2",
      "out": "1 -> 2\n1 -> 3\n2 -> 3"
     },
     {
      "in": "3",
      "out": "1 -> 3\n1 -> 2\n3 -> 2\n1 -> 3\n2 -> 1\n2 -> 3\n1 -> 3"
     }
    ]
   },
   {
    "id": "al6e",
    "title": "Leo cầu thang",
    "desc": "Mỗi bước được leo 1 hoặc 2 bậc. Có bao nhiêu cách leo hết n bậc (n ≤ 20)? Viết hàm đệ quy.",
    "hint": "Bước cuối là 1 bậc hoặc 2 bậc: cach(n) = cach(n - 1) + cach(n - 2); cach(0) = cach(1) = 1.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "1",
      "out": "1"
     },
     {
      "in": "4",
      "out": "5"
     },
     {
      "in": "10",
      "out": "89"
     },
     {
      "in": "20",
      "out": "10946"
     }
    ]
   },
   {
    "id": "al6f",
    "title": "Lũy thừa nhanh đệ quy",
    "desc": "Viết hàm đệ quy tính a<sup>b</sup>: nếu b chẵn thì a<sup>b</sup> = (a<sup>b/2</sup>)², nếu b lẻ thì a<sup>b</sup> = a × a<sup>b-1</sup>. Nhập a, b (kết quả không quá 10<sup>18</sup>).",
    "hint": "Điểm dừng b == 0 trả về 1. Nhớ dùng long long.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a;\n    int b;\n    cin >> a >> b;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "2 10",
      "out": "1024"
     },
     {
      "in": "3 0",
      "out": "1"
     },
     {
      "in": "2 60",
      "out": "1152921504606846976"
     },
     {
      "in": "7 5",
      "out": "16807"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo7",
  "emoji": "🪙",
  "title": "Thuật toán tham lam",
  "theory": "\n<p><b>Tham lam</b> nghĩa là: ở mỗi bước, chọn cái <b>tốt nhất ngay lúc đó</b>, không cần nghĩ xa. Với nhiều bài toán, cách này cho đáp án tối ưu.</p>\n<p>Ví dụ trả tiền thừa ít tờ nhất (tiền Việt Nam): luôn đưa tờ <b>mệnh giá lớn nhất</b> còn đưa được.</p>\n<div class=\"tip\">⚠️ Tham lam không phải lúc nào cũng đúng! Ví dụ nếu chỉ có tờ 1, 3, 4 mà cần trả 6: tham lam lấy 4 + 1 + 1 (3 tờ) nhưng tốt nhất là 3 + 3 (2 tờ). Bài sau sẽ học cách giải đúng mọi trường hợp.</div>",
  "examples": [
   {
    "title": "Đổi tiền ít tờ nhất",
    "input": "68000",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int tien;\n    cin >> tien;\n    int menhGia[6] = {50000, 20000, 10000, 5000, 2000, 1000};\n    int soTo = 0;\n    for (int i = 0; i < 6; i++) {\n        while (tien >= menhGia[i]) {\n            tien -= menhGia[i];\n            soTo++;\n        }\n    }\n    cout << \"So to: \" << soTo << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al7a",
    "title": "Trả tiền thừa",
    "desc": "Mệnh giá: 500, 200, 100, 50, 20, 10. Nhập số tiền (chia hết cho 10), in số tờ ít nhất.",
    "hint": "Với mỗi mệnh giá từ lớn đến nhỏ: so_to += tien / m; tien %= m.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int tien;\n    cin >> tien;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "780",
      "out": "5"
     },
     {
      "in": "10",
      "out": "1"
     },
     {
      "in": "1000",
      "out": "2"
     },
     {
      "in": "370",
      "out": "4"
     }
    ]
   },
   {
    "id": "al7b",
    "title": "Mua được nhiều món nhất",
    "desc": "Có t đồng và n món đồ chơi với giá khác nhau. Mua được nhiều nhất bao nhiêu món? Nhập n, t rồi n giá.",
    "hint": "Tham lam: mua món rẻ nhất trước — sắp xếp giá tăng dần.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, t;\n    cin >> n >> t;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "5 50\n20 10 40 5 30",
      "out": "3"
     },
     {
      "in": "3 5\n10 20 30",
      "out": "0"
     },
     {
      "in": "4 100\n25 25 25 25",
      "out": "4"
     }
    ]
   },
   {
    "id": "al7c",
    "title": "Xếp thuyền",
    "desc": "Mỗi thuyền chở tối đa 2 bạn và tổng cân nặng không quá w. Nhập n, w rồi cân nặng n bạn (mỗi bạn ≤ w). In số thuyền ít nhất.",
    "hint": "Sắp xếp; ghép bạn nặng nhất với bạn nhẹ nhất nếu được (hai con trỏ).",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, w;\n    cin >> n >> w;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4 100\n40 60 70 30",
      "out": "2"
     },
     {
      "in": "3 50\n50 50 50",
      "out": "3"
     },
     {
      "in": "5 100\n90 20 80 30 50",
      "out": "3"
     }
    ]
   },
   {
    "id": "al7d",
    "title": "Xem nhiều phim nhất",
    "desc": "Có n bộ phim, phim i chiếu từ giờ s đến giờ e. Không xem 2 phim trùng giờ (phim sau có thể bắt đầu đúng lúc phim trước kết thúc). Xem được nhiều nhất bao nhiêu phim? Nhập n rồi n cặp s e.",
    "hint": "Tham lam kinh điển: luôn chọn phim KẾT THÚC SỚM NHẤT còn xem được. Sắp xếp theo giờ kết thúc (đổi chỗ cả s và e).",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int s[1000], e[1000];\n    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4\n1 3\n2 5\n4 6\n6 8",
      "out": "3"
     },
     {
      "in": "3\n1 10\n2 3\n4 5",
      "out": "2"
     },
     {
      "in": "2\n1 2\n1 2",
      "out": "1"
     }
    ]
   },
   {
    "id": "al7e",
    "title": "Chia kẹo công bằng",
    "desc": "n bạn xếp hàng, mỗi bạn có điểm. Mỗi bạn được ít nhất 1 cái kẹo; bạn điểm cao hơn bạn đứng ngay cạnh phải được nhiều kẹo hơn bạn đó. In số kẹo ít nhất.",
    "hint": "Hai lượt: trái→phải (điểm cao hơn bạn bên trái thì nhiều hơn 1), rồi phải→trái tương tự.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\n1 0 2",
      "out": "5"
     },
     {
      "in": "3\n1 2 2",
      "out": "4"
     },
     {
      "in": "5\n1 2 3 4 5",
      "out": "15"
     },
     {
      "in": "4\n4 3 2 1",
      "out": "10"
     }
    ]
   }
  ],
  "section": "algo"
 },
 {
  "id": "algo8",
  "emoji": "🧱",
  "title": "Quy hoạch động — nhớ để khỏi tính lại",
  "theory": "\n<p>Ở bài đệ quy, Fibonacci f(30) phải tính đi tính lại f(28), f(27)… hàng triệu lần. <b>Quy hoạch động</b> giải quyết bằng cách <b>ghi nhớ kết quả các bài toán nhỏ</b> vào mảng, rồi xây dần lên bài toán lớn.</p>\n<p>Các bước: (1) <code>dp[i]</code> nghĩa là gì? (2) <code>dp[i]</code> tính từ các <code>dp</code> nhỏ hơn thế nào? (3) giá trị ban đầu? (4) đáp án là ô nào?</p>\n<div class=\"tip\">👀 Soi từng bước ví dụ: mảng <code>dp</code> được điền dần từ trái sang phải, mỗi ô dùng 2 ô ngay trước nó.</div>",
  "examples": [
   {
    "title": "Fibonacci bằng quy hoạch động",
    "input": "10",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long dp[100];\n    dp[1] = 1;\n    dp[2] = 1;\n    for (int i = 3; i <= n; i++) {\n        dp[i] = dp[i - 1] + dp[i - 2];\n    }\n    cout << dp[n] << endl;\n    return 0;\n}"
   }
  ],
  "exercises": [
   {
    "id": "al8a",
    "title": "Leo cầu thang (1, 2 hoặc 3 bậc)",
    "desc": "Mỗi bước leo 1, 2 hoặc 3 bậc. Có bao nhiêu cách leo n bậc (n ≤ 50)?",
    "hint": "dp[i] = dp[i-1] + dp[i-2] + dp[i-3], dp[0] = 1.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3",
      "out": "4"
     },
     {
      "in": "1",
      "out": "1"
     },
     {
      "in": "10",
      "out": "274"
     },
     {
      "in": "50",
      "out": "10562230626642"
     }
    ]
   },
   {
    "id": "al8b",
    "title": "Ít đồng xu nhất",
    "desc": "Có các loại đồng xu (mỗi loại không giới hạn). Nhập k loại, các mệnh giá, rồi số tiền s (≤ 1000). In số đồng ít nhất để trả đúng s, không trả được in <code>-1</code>. (Đây là bài tham lam làm sai!)",
    "hint": "dp[v] = số đồng ít nhất cho số tiền v = min(dp[v - c] + 1) với mỗi mệnh giá c ≤ v.",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int k;\n    cin >> k;\n    int c[20];\n    for (int i = 0; i < k; i++) cin >> c[i];\n    int s;\n    cin >> s;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\n1 3 4\n6",
      "out": "2"
     },
     {
      "in": "2\n5 10\n3",
      "out": "-1"
     },
     {
      "in": "3\n1 5 10\n27",
      "out": "5"
     },
     {
      "in": "2\n2 3\n7",
      "out": "3"
     }
    ]
   },
   {
    "id": "al8c",
    "title": "Số cách trả tiền",
    "desc": "Nhập k loại đồng xu, các mệnh giá, rồi s (≤ 1000). Có bao nhiêu cách trả đúng s (không tính thứ tự)?",
    "hint": "dp[0] = 1; với mỗi loại xu c (vòng ngoài), với v từ c đến s: dp[v] += dp[v - c].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int k;\n    cin >> k;\n    int c[20];\n    for (int i = 0; i < k; i++) cin >> c[i];\n    int s;\n    cin >> s;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3\n1 2 5\n5",
      "out": "4"
     },
     {
      "in": "1\n2\n3",
      "out": "0"
     },
     {
      "in": "4\n1 5 10 25\n100",
      "out": "242"
     }
    ]
   },
   {
    "id": "al8d",
    "title": "Đoạn con có tổng lớn nhất",
    "desc": "Nhập n rồi n số (có thể âm). In tổng lớn nhất của một đoạn liên tiếp (ít nhất 1 số). (Thuật toán Kadane)",
    "hint": "dp[i] = tổng lớn nhất của đoạn KẾT THÚC tại i = max(a[i], dp[i-1] + a[i]). Đáp án = max mọi dp[i].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "9\n-2 1 -3 4 -1 2 1 -5 4",
      "out": "6"
     },
     {
      "in": "3\n-3 -1 -2",
      "out": "-1"
     },
     {
      "in": "4\n1 2 3 4",
      "out": "10"
     }
    ]
   },
   {
    "id": "al8e",
    "title": "Kẻ trộm thông minh",
    "desc": "Có n ngôi nhà xếp hàng, nhà i có a[i] đồng. Không được lấy ở 2 nhà kề nhau. Lấy được nhiều nhất bao nhiêu?",
    "hint": "dp[i] = max(dp[i-1], dp[i-2] + a[i]).",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "4\n1 2 3 1",
      "out": "4"
     },
     {
      "in": "5\n2 7 9 3 1",
      "out": "12"
     },
     {
      "in": "1\n5",
      "out": "5"
     },
     {
      "in": "6\n5 1 1 5 1 5",
      "out": "15"
     }
    ]
   },
   {
    "id": "al8f",
    "title": "Dãy con tăng dài nhất",
    "desc": "Nhập n rồi n số. Chọn ra một số phần tử (giữ nguyên thứ tự, không cần liên tiếp) tạo thành dãy tăng dần. Dãy đó dài nhất là bao nhiêu?",
    "hint": "dp[i] = độ dài dãy tăng dài nhất KẾT THÚC tại i = 1 + max(dp[j]) với j < i và a[j] < a[i].",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n\n    return 0;\n}",
    "tests": [
     {
      "in": "8\n10 9 2 5 3 7 101 18",
      "out": "4"
     },
     {
      "in": "4\n4 3 2 1",
      "out": "1"
     },
     {
      "in": "6\n1 2 3 1 2 3",
      "out": "3"
     },
     {
      "in": "5\n3 10 2 1 20",
      "out": "3"
     }
    ]
   },
   {
    "id": "al8g",
    "title": "Balo đồ chơi",
    "desc": "Balo chứa được tối đa W kg. Có n món, món i nặng w[i] và có giá trị v[i]; mỗi món lấy 1 lần. Tổng giá trị lớn nhất là bao nhiêu? Nhập n, W rồi n cặp w v.",
    "hint": "dp[c] = giá trị lớn nhất với sức chứa c. Với mỗi món, duyệt c GIẢM DẦN từ W về w: dp[c] = max(dp[c], dp[c - w] + v).",
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, W;\n    cin >> n >> W;\n\n    return 0;\n}",
    "tests": [
     {
      "in": "3 4\n1 15\n3 20\n4 30",
      "out": "35"
     },
     {
      "in": "4 10\n5 10\n4 40\n6 30\n3 50",
      "out": "90"
     },
     {
      "in": "1 5\n10 100",
      "out": "0"
     }
    ]
   }
  ],
  "section": "algo"
 }
];
  for (const l of ALGO) if (!LESSONS.find((x) => x.id === l.id)) LESSONS.push(l);
})();
