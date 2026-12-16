// Nội dung bài học C++ cho trẻ em: lý thuyết ngắn + ví dụ (mở được trong trang "Soi từng bước") + bài tập tự chấm.
const HEAD = '#include <iostream>\nusing namespace std;\n\n';
window.LESSONS = [
{
  id: 'hello', emoji: '👋', title: 'Chương trình đầu tiên',
  theory: `
<p>Máy tính rất ngoan nhưng <b>không tự nghĩ được</b>. Muốn nó làm gì, ta phải viết ra từng <b>câu lệnh</b> — đó chính là <b>chương trình</b>.</p>
<p>Mọi chương trình C++ đều có <b>hàm main</b>: máy tính bắt đầu chạy từ dấu <code>{</code> sau <code>int main()</code> và chạy lần lượt từng dòng, từ trên xuống dưới.</p>
<p>Lệnh <code>cout</code> (đọc là "xi-ao") dùng để <b>in chữ ra màn hình</b>. Chữ phải đặt trong dấu ngoặc kép <code>"..."</code>. <code>endl</code> nghĩa là <b>xuống dòng</b>.</p>
<div class="tip">🔑 Mỗi câu lệnh kết thúc bằng dấu chấm phẩy <code>;</code> — giống như dấu chấm cuối câu khi viết văn!</div>`,
  examples: [{ title: 'Xin chào!', code: HEAD + 'int main() {\n    cout << "Xin chao!" << endl;\n    cout << "Minh la may tinh." << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'hello1', title: 'Chào bạn mới', desc: 'In ra màn hình đúng một dòng: <code>Chao ban!</code>', starter: HEAD + 'int main() {\n    // viết lệnh cout ở đây\n\n    return 0;\n}', tests: [{ in: '', out: 'Chao ban!' }], hint: 'Dùng cout << "Chao ban!" << endl;' },
    { id: 'hello2', title: 'Ba dòng thơ', desc: 'In ra 3 dòng:<pre>Mot\nHai\nBa</pre>', starter: HEAD + 'int main() {\n\n    return 0;\n}', tests: [{ in: '', out: 'Mot\nHai\nBa' }], hint: 'Mỗi dòng một lệnh cout, cuối mỗi lệnh có << endl.' },
  ],
},
{
  id: 'var', emoji: '📦', title: 'Biến — chiếc hộp đựng dữ liệu',
  theory: `
<p><b>Biến</b> giống như một <b>chiếc hộp có dán tên</b>. Trong hộp chứa một giá trị, và ta có thể thay giá trị đó bất cứ lúc nào.</p>
<p>Khi tạo hộp, phải nói hộp đựng <b>loại gì</b> (gọi là <b>kiểu dữ liệu</b>):</p>
<ul><li><code>int</code> — số nguyên: 5, -3, 100</li><li><code>double</code> — số có phần thập phân: 3.14, 0.5</li><li><code>char</code> — một ký tự: 'A', '7'</li><li><code>string</code> — một chuỗi chữ: "Minh"</li><li><code>bool</code> — đúng/sai: true, false</li></ul>
<p>Dấu <code>=</code> nghĩa là <b>"cho vào hộp"</b> (gán), <b>không phải</b> "bằng" như trong toán!</p>
<div class="tip">👀 Bấm <b>Soi từng bước</b> ở ví dụ để xem hộp <code>tuoi</code> thay đổi giá trị thế nào.</div>`,
  examples: [{ title: 'Hộp tuổi', code: HEAD + 'int main() {\n    int tuoi = 9;\n    string ten = "An";\n    cout << ten << " nam nay " << tuoi << " tuoi" << endl;\n    tuoi = tuoi + 1;\n    cout << "Nam sau " << ten << " " << tuoi << " tuoi" << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'var1', title: 'Giới thiệu bản thân', desc: 'Tạo biến <code>ten</code> = "Bin" và biến <code>tuoi</code> = 10, rồi in ra: <code>Bin 10</code>', starter: HEAD + 'int main() {\n    string ten = "Bin";\n    // tạo biến tuoi\n\n    // in ten, dấu cách, tuoi\n\n    return 0;\n}', tests: [{ in: '', out: 'Bin 10' }], hint: 'cout << ten << " " << tuoi << endl;' },
    { id: 'var2', title: 'Đổi chỗ hai hộp', desc: 'Có <code>a = 3</code>, <code>b = 8</code>. Hãy đổi để a thành 8, b thành 3 (dùng thêm hộp <code>tam</code>), rồi in <code>8 3</code>.', starter: HEAD + 'int main() {\n    int a = 3, b = 8;\n    int tam;\n    // đổi chỗ ở đây\n\n    cout << a << " " << b << endl;\n    return 0;\n}', tests: [{ in: '', out: '8 3' }], hint: 'tam = a; a = b; b = tam;  — hãy Soi từng bước để thấy 3 hộp đổi giá trị.' },
  ],
},
{
  id: 'math', emoji: '➗', title: 'Phép tính',
  theory: `
<p>Máy tính tính toán cực nhanh với các phép: <code>+</code> cộng, <code>-</code> trừ, <code>*</code> nhân, <code>/</code> chia, <code>%</code> chia lấy dư.</p>
<p>⚠️ Chú ý: <b>số nguyên chia số nguyên thì bỏ phần lẻ</b>: <code>7 / 2</code> được <code>3</code>, còn <code>7 % 2</code> là phần dư <code>1</code>. Muốn có 3.5 thì viết <code>7.0 / 2</code>.</p>
<p>Viết tắt hay dùng: <code>x++</code> là tăng x thêm 1, <code>x--</code> là giảm 1, <code>x += 5</code> là cộng thêm 5.</p>`,
  examples: [{ title: 'Chia kẹo', code: HEAD + 'int main() {\n    int keo = 17, ban = 5;\n    int moiBan = keo / ban;\n    int conLai = keo % ban;\n    cout << "Moi ban " << moiBan << " cai, con du " << conLai << endl;\n    keo++;\n    keo += 2;\n    cout << "Bay gio co " << keo << " cai keo" << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'math1', title: 'Chu vi hình chữ nhật', desc: 'Dài 7, rộng 4. In ra chu vi rồi diện tích, cách nhau dấu cách: <code>22 28</code>', starter: HEAD + 'int main() {\n    int dai = 7, rong = 4;\n\n    return 0;\n}', tests: [{ in: '', out: '22 28' }], hint: 'Chu vi = (dai + rong) * 2, diện tích = dai * rong.' },
    { id: 'math2', title: 'Đổi phút ra giờ', desc: 'Có <code>phut = 135</code>. In ra số giờ và số phút còn lại: <code>2 15</code>', starter: HEAD + 'int main() {\n    int phut = 135;\n\n    return 0;\n}', tests: [{ in: '', out: '2 15' }], hint: 'Giờ = phut / 60, phút còn lại = phut % 60.' },
  ],
},
{
  id: 'cin', emoji: '⌨️', title: 'Nhập dữ liệu với cin',
  theory: `
<p><code>cin</code> (đọc là "xi-in") giúp chương trình <b>hỏi người dùng</b> và cất câu trả lời vào biến: <code>cin >> x;</code></p>
<p>Ví dụ <code>cin >> a >> b;</code> sẽ nhận hai số. Trên trang này, bạn gõ dữ liệu vào ô <b>"Dữ liệu nhập"</b> trước khi chạy.</p>
<div class="tip">🧭 Nhớ chiều mũi tên: <code>cout &lt;&lt;</code> là đưa <b>ra</b> màn hình, <code>cin &gt;&gt;</code> là đưa <b>vào</b> biến.</div>`,
  examples: [{ title: 'Cộng hai số', input: '12 30', code: HEAD + 'int main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a << " + " << b << " = " << a + b << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'cin1', title: 'Gấp đôi', desc: 'Nhập một số nguyên n, in ra <code>2 * n</code>.', starter: HEAD + 'int main() {\n    int n;\n\n    return 0;\n}', tests: [{ in: '5', out: '10' }, { in: '21', out: '42' }, { in: '-3', out: '-6' }], hint: 'cin >> n; rồi cout << n * 2;' },
    { id: 'cin2', title: 'Trung bình cộng', desc: 'Nhập 3 số nguyên, in ra trung bình cộng (có thể có phần thập phân). Ví dụ nhập <code>1 2 4</code> in <code>2.33333</code>.', starter: HEAD + 'int main() {\n    int a, b, c;\n\n    return 0;\n}', tests: [{ in: '1 2 4', out: '2.33333' }, { in: '3 3 3', out: '3' }, { in: '10 0 5', out: '5' }], hint: 'Chia cho 3.0 để được số thập phân: (a + b + c) / 3.0' },
  ],
},
{
  id: 'if', emoji: '🔀', title: 'Rẽ nhánh với if',
  theory: `
<p><code>if</code> nghĩa là <b>"nếu"</b>. Máy kiểm tra điều kiện trong ngoặc: nếu <b>đúng</b> thì chạy khối lệnh, nếu <b>sai</b> thì chạy phần <code>else</code> ("ngược lại").</p>
<p>So sánh: <code>&gt;</code> lớn hơn, <code>&lt;</code> nhỏ hơn, <code>&gt;=</code> , <code>&lt;=</code> , <code>==</code> bằng (hai dấu =!), <code>!=</code> khác.</p>
<p>Ghép điều kiện: <code>&amp;&amp;</code> là "và", <code>||</code> là "hoặc".</p>`,
  examples: [{ title: 'Chẵn hay lẻ', input: '7', code: HEAD + 'int main() {\n    int n;\n    cin >> n;\n    if (n % 2 == 0) {\n        cout << n << " la so chan" << endl;\n    } else {\n        cout << n << " la so le" << endl;\n    }\n    return 0;\n}' }],
  exercises: [
    { id: 'if1', title: 'Số lớn hơn', desc: 'Nhập 2 số nguyên, in ra số lớn hơn.', starter: HEAD + 'int main() {\n    int a, b;\n    cin >> a >> b;\n\n    return 0;\n}', tests: [{ in: '3 9', out: '9' }, { in: '12 5', out: '12' }, { in: '4 4', out: '4' }], hint: 'if (a > b) cout << a; else cout << b;' },
    { id: 'if2', title: 'Xếp loại điểm', desc: 'Nhập điểm (0–10). In <code>Gioi</code> nếu ≥ 8, <code>Kha</code> nếu ≥ 6.5, <code>Trung binh</code> nếu ≥ 5, còn lại <code>Yeu</code>.', starter: HEAD + 'int main() {\n    double diem;\n    cin >> diem;\n\n    return 0;\n}', tests: [{ in: '9', out: 'Gioi' }, { in: '7', out: 'Kha' }, { in: '5', out: 'Trung binh' }, { in: '3.5', out: 'Yeu' }, { in: '8', out: 'Gioi' }], hint: 'Dùng if ... else if ... else if ... else, kiểm tra từ điểm cao xuống.' },
  ],
},
{
  id: 'for', emoji: '🔁', title: 'Vòng lặp for',
  theory: `
<p>Muốn làm một việc <b>nhiều lần</b>, đừng chép lệnh nhiều lần — hãy dùng <b>vòng lặp</b>!</p>
<pre class="mini">for (int i = 1; i &lt;= 5; i++) {
    // làm việc gì đó
}</pre>
<p>Đọc là: "<b>bắt đầu</b> i = 1; <b>còn</b> i ≤ 5 thì làm; <b>mỗi lần xong</b> thì i tăng 1".</p>
<div class="tip">👀 Soi từng bước để thấy biến <code>i</code> đếm 1, 2, 3… và lúc điều kiện thành SAI thì vòng lặp dừng.</div>`,
  examples: [{ title: 'Đếm và cộng dồn', code: HEAD + 'int main() {\n    int tong = 0;\n    for (int i = 1; i <= 5; i++) {\n        tong = tong + i;\n        cout << "i = " << i << ", tong = " << tong << endl;\n    }\n    return 0;\n}' }],
  exercises: [
    { id: 'for1', title: 'Bảng cửu chương', desc: 'Nhập n, in bảng nhân n từ 1 đến 10, mỗi dòng dạng <code>n x i = kq</code>.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}', tests: [{ in: '3', out: Array.from({ length: 10 }, (_, i) => `3 x ${i + 1} = ${3 * (i + 1)}`).join('\n') }, { in: '7', out: Array.from({ length: 10 }, (_, i) => `7 x ${i + 1} = ${7 * (i + 1)}`).join('\n') }], hint: 'for (int i = 1; i <= 10; i++) cout << n << " x " << i << " = " << n * i << endl;' },
    { id: 'for2', title: 'Tổng các số chẵn', desc: 'Nhập n, in tổng các số chẵn từ 1 đến n.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n    int tong = 0;\n\n    cout << tong << endl;\n    return 0;\n}', tests: [{ in: '10', out: '30' }, { in: '1', out: '0' }, { in: '7', out: '12' }], hint: 'Cho i chạy từ 2, mỗi lần tăng 2: i += 2.' },
    { id: 'for3', title: 'Tam giác sao', desc: 'Nhập n, in tam giác n dòng: dòng thứ k có k dấu <code>*</code>.<pre>*\n**\n***</pre>', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}', tests: [{ in: '3', out: '*\n**\n***' }, { in: '5', out: '*\n**\n***\n****\n*****' }], hint: 'Hai vòng lặp lồng nhau: vòng ngoài cho dòng, vòng trong in dấu *.' },
  ],
},
{
  id: 'while', emoji: '🌀', title: 'Vòng lặp while',
  theory: `
<p><code>while</code> nghĩa là <b>"chừng nào còn"</b>. Vòng lặp chạy mãi chừng nào điều kiện còn đúng — dùng khi <b>không biết trước</b> phải lặp bao nhiêu lần.</p>
<p><code>break</code> giúp thoát khỏi vòng lặp ngay lập tức.</p>
<div class="tip">⚠️ Nhớ làm cho điều kiện có lúc thành SAI, nếu không vòng lặp sẽ chạy mãi mãi!</div>`,
  examples: [{ title: 'Đếm chữ số', input: '2026', code: HEAD + 'int main() {\n    int n;\n    cin >> n;\n    int dem = 0;\n    while (n > 0) {\n        n = n / 10;\n        dem++;\n    }\n    cout << "So co " << dem << " chu so" << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'while1', title: 'Tổng chữ số', desc: 'Nhập số nguyên dương n, in tổng các chữ số của n. Ví dụ 2026 → 10.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n    int tong = 0;\n\n    cout << tong << endl;\n    return 0;\n}', tests: [{ in: '2026', out: '10' }, { in: '9', out: '9' }, { in: '11111', out: '5' }], hint: 'Chữ số cuối là n % 10; bỏ chữ số cuối bằng n = n / 10.' },
    { id: 'while2', title: 'Heo đất tiết kiệm', desc: 'Mỗi ngày bỏ heo 5 nghìn. Nhập số tiền muốn có (nghìn đồng), in số ngày ít nhất để đủ.', starter: HEAD + 'int main() {\n    int muctieu;\n    cin >> muctieu;\n    int tien = 0, ngay = 0;\n\n    cout << ngay << endl;\n    return 0;\n}', tests: [{ in: '20', out: '4' }, { in: '21', out: '5' }, { in: '0', out: '0' }], hint: 'while (tien < muctieu) { tien += 5; ngay++; }' },
  ],
},
{
  id: 'array', emoji: '🚃', title: 'Mảng — đoàn tàu nhiều toa',
  theory: `
<p><b>Mảng</b> là một dãy hộp nằm cạnh nhau, cùng tên, đánh số từ <b>0</b>. <code>int a[5];</code> tạo 5 hộp <code>a[0]</code> … <code>a[4]</code>.</p>
<p>Dùng vòng lặp <code>for</code> để đi qua từng toa: <code>for (int i = 0; i &lt; 5; i++)</code>.</p>
<div class="tip">⚠️ Mảng 5 ô thì không có <code>a[5]</code> — số cuối cùng là 4!</div>`,
  examples: [{ title: 'Tìm số lớn nhất', code: HEAD + 'int main() {\n    int a[6] = {4, 9, 2, 7, 9, 1};\n    int lonNhat = a[0];\n    for (int i = 1; i < 6; i++) {\n        if (a[i] > lonNhat) {\n            lonNhat = a[i];\n        }\n    }\n    cout << "Lon nhat: " << lonNhat << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'arr1', title: 'In ngược', desc: 'Nhập n rồi n số. In các số theo thứ tự ngược lại, cách nhau dấu cách.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n    int a[100];\n\n    return 0;\n}', tests: [{ in: '3\n1 2 3', out: '3 2 1' }, { in: '5\n9 8 7 6 5', out: '5 6 7 8 9' }], hint: 'Vòng 1 nhập a[i]; vòng 2 chạy i từ n-1 xuống 0. (Dấu cách thừa ở cuối dòng không sao.)' },
    { id: 'arr2', title: 'Đếm số lớn hơn trung bình', desc: 'Nhập n rồi n số nguyên. Đếm có bao nhiêu số lớn hơn trung bình cộng.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n    int a[100];\n\n    return 0;\n}', tests: [{ in: '4\n1 2 3 10', out: '1' }, { in: '3\n5 5 5', out: '0' }, { in: '5\n1 2 3 4 5', out: '2' }], hint: 'Tính tổng trước, trung bình = tong / (double) n, rồi đếm.' },
  ],
},
{
  id: 'func', emoji: '🧩', title: 'Hàm — tự tạo lệnh mới',
  theory: `
<p><b>Hàm</b> là một nhóm lệnh được đặt tên, dùng lại được nhiều lần — giống như dạy máy tính một <b>lệnh mới</b>.</p>
<pre class="mini">int binhPhuong(int x) {
    return x * x;
}</pre>
<p><code>int</code> ở đầu là kiểu <b>kết quả trả về</b>, <code>x</code> là <b>tham số</b> (dữ liệu đưa vào). <code>return</code> gửi kết quả về chỗ gọi hàm.</p>
<div class="tip">👀 Soi từng bước: khi gọi hàm, máy "nhảy" vào trong hàm, có hộp biến riêng, xong việc thì quay về.</div>`,
  examples: [{ title: 'Số nguyên tố', input: '17', code: HEAD + 'bool laNguyenTo(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    if (laNguyenTo(n)) cout << n << " la so nguyen to" << endl;\n    else cout << n << " khong phai so nguyen to" << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'func1', title: 'Hàm lập phương', desc: 'Viết hàm <code>int lapPhuong(int x)</code> trả về x·x·x. Nhập n, in <code>lapPhuong(n)</code>.', starter: HEAD + '// viết hàm lapPhuong ở đây\n\nint main() {\n    int n;\n    cin >> n;\n    cout << lapPhuong(n) << endl;\n    return 0;\n}', tests: [{ in: '3', out: '27' }, { in: '-2', out: '-8' }, { in: '10', out: '1000' }], hint: 'int lapPhuong(int x) { return x * x * x; }' },
    { id: 'func2', title: 'Ước chung lớn nhất', desc: 'Viết hàm <code>ucln(a, b)</code>. Nhập 2 số, in ước chung lớn nhất.', starter: HEAD + 'int ucln(int a, int b) {\n\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << ucln(a, b) << endl;\n    return 0;\n}', tests: [{ in: '12 18', out: '6' }, { in: '7 5', out: '1' }, { in: '100 75', out: '25' }], hint: 'Thuật toán Euclid: while (b != 0) { int r = a % b; a = b; b = r; } return a;' },
  ],
},
{
  id: 'final', emoji: '🏆', title: 'Thử thách tổng hợp',
  theory: `<p>Đây là các bài khó hơn, kết hợp mọi thứ đã học: biến, if, vòng lặp, mảng và hàm. Đừng ngại dùng <b>Soi từng bước</b> để tìm lỗi — lập trình viên thật cũng làm vậy mỗi ngày! 💪</p>`,
  examples: [{ title: 'Sắp xếp nổi bọt', code: HEAD + 'int main() {\n    int a[5] = {5, 2, 8, 1, 4};\n    int n = 5;\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                swap(a[j], a[j + 1]);\n            }\n        }\n    }\n    for (int i = 0; i < n; i++) cout << a[i] << " ";\n    cout << endl;\n    return 0;\n}' }],
  exercises: [
    { id: 'fin1', title: 'FizzBuzz', desc: 'Nhập n. In các số từ 1 đến n, mỗi số một dòng, nhưng: chia hết cho 3 in <code>Fizz</code>, chia hết cho 5 in <code>Buzz</code>, chia hết cho cả hai in <code>FizzBuzz</code>.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}', tests: [{ in: '5', out: '1\n2\nFizz\n4\nBuzz' }, { in: '15', out: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' }], hint: 'Kiểm tra "chia hết cho 15" trước tiên.' },
    { id: 'fin2', title: 'Số Fibonacci', desc: 'Dãy Fibonacci: 1, 1, 2, 3, 5, 8, … (mỗi số = tổng 2 số trước). Nhập n, in số thứ n.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}', tests: [{ in: '1', out: '1' }, { in: '6', out: '8' }, { in: '10', out: '55' }], hint: 'Giữ 2 biến a = 1, b = 1; lặp: c = a + b; a = b; b = c;' },
    { id: 'fin3', title: 'Đảo ngược số', desc: 'Nhập số nguyên dương n, in số đảo ngược. Ví dụ 1234 → 4321.', starter: HEAD + 'int main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}', tests: [{ in: '1234', out: '4321' }, { in: '7', out: '7' }, { in: '120', out: '21' }], hint: 'dao = dao * 10 + n % 10; n = n / 10;' },
  ],
},
];
