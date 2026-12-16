// Sinh tự động bởi tools/extra_exercises.py — kết quả mong đợi tính bằng clang++
(function () {
  const EXTRA = {
 "if": [
  {
   "id": "if3",
   "title": "Dương, âm hay bằng 0",
   "desc": "Nhập số nguyên n. In <code>Duong</code> nếu n &gt; 0, <code>Am</code> nếu n &lt; 0, <code>Khong</code> nếu n = 0.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Dùng if, else if, else.",
   "tests": [
    {
     "in": "5",
     "out": "Duong"
    },
    {
     "in": "-7",
     "out": "Am"
    },
    {
     "in": "0",
     "out": "Khong"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;if(n>0)cout<<\"Duong\";else if(n<0)cout<<\"Am\";else cout<<\"Khong\";cout<<endl;}"
  },
  {
   "id": "if4",
   "title": "Năm nhuận",
   "desc": "Nhập năm. Năm nhuận nếu chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100. In <code>Nhuan</code> hoặc <code>Khong nhuan</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int y;\n    cin >> y;\n\n    return 0;\n}",
   "hint": "Điều kiện: (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)",
   "tests": [
    {
     "in": "2024",
     "out": "Nhuan"
    },
    {
     "in": "2023",
     "out": "Khong nhuan"
    },
    {
     "in": "1900",
     "out": "Khong nhuan"
    },
    {
     "in": "2000",
     "out": "Nhuan"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int y;cin>>y;if(y%400==0||(y%4==0&&y%100!=0))cout<<\"Nhuan\";else cout<<\"Khong nhuan\";cout<<endl;}"
  },
  {
   "id": "if5",
   "title": "Lớn nhất trong 3 số",
   "desc": "Nhập 3 số nguyên, in số lớn nhất.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n\n    return 0;\n}",
   "hint": "Cho m = a, rồi so m với b và với c.",
   "tests": [
    {
     "in": "1 5 3",
     "out": "5"
    },
    {
     "in": "9 2 9",
     "out": "9"
    },
    {
     "in": "-1 -5 -3",
     "out": "-1"
    },
    {
     "in": "4 4 8",
     "out": "8"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b,c;cin>>a>>b>>c;int m=a;if(b>m)m=b;if(c>m)m=c;cout<<m<<endl;}"
  },
  {
   "id": "if6",
   "title": "Ba cạnh tam giác",
   "desc": "Nhập 3 số là độ dài 3 cạnh. Đó là tam giác nếu tổng 2 cạnh bất kỳ lớn hơn cạnh còn lại. In <code>Co</code> hoặc <code>Khong</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n\n    return 0;\n}",
   "hint": "Kiểm tra cả ba: a + b > c, a + c > b, b + c > a (nối bằng &&).",
   "tests": [
    {
     "in": "3 4 5",
     "out": "Co"
    },
    {
     "in": "1 2 3",
     "out": "Khong"
    },
    {
     "in": "5 5 5",
     "out": "Co"
    },
    {
     "in": "10 1 1",
     "out": "Khong"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b,c;cin>>a>>b>>c;if(a+b>c&&a+c>b&&b+c>a)cout<<\"Co\";else cout<<\"Khong\";cout<<endl;}"
  },
  {
   "id": "if7",
   "title": "Giá vé xem phim",
   "desc": "Nhập tuổi. Dưới 6 tuổi: <code>0</code>, dưới 18 tuổi: <code>20</code>, từ 60 tuổi: <code>15</code>, còn lại: <code>40</code> (nghìn đồng). In giá vé.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int tuoi;\n    cin >> tuoi;\n\n    return 0;\n}",
   "hint": "Kiểm tra theo thứ tự: < 6, < 18, >= 60, còn lại.",
   "tests": [
    {
     "in": "4",
     "out": "0"
    },
    {
     "in": "12",
     "out": "20"
    },
    {
     "in": "30",
     "out": "40"
    },
    {
     "in": "65",
     "out": "15"
    },
    {
     "in": "18",
     "out": "40"
    },
    {
     "in": "6",
     "out": "20"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int t;cin>>t;if(t<6)cout<<0;else if(t<18)cout<<20;else if(t>=60)cout<<15;else cout<<40;cout<<endl;}"
  },
  {
   "id": "if8",
   "title": "Chia hết cho 3 và 5",
   "desc": "Nhập n. In <code>Co</code> nếu n chia hết cho cả 3 và 5, ngược lại in <code>Khong</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "n % 3 == 0 && n % 5 == 0",
   "tests": [
    {
     "in": "15",
     "out": "Co"
    },
    {
     "in": "9",
     "out": "Khong"
    },
    {
     "in": "10",
     "out": "Khong"
    },
    {
     "in": "45",
     "out": "Co"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;if(n%3==0&&n%5==0)cout<<\"Co\";else cout<<\"Khong\";cout<<endl;}"
  },
  {
   "id": "if9",
   "title": "Thời tiết hôm nay",
   "desc": "Nhập nhiệt độ (số nguyên). Dưới 15 in <code>Lanh</code>, từ 15 đến 30 in <code>Mat</code>, trên 30 in <code>Nong</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int t;\n    cin >> t;\n\n    return 0;\n}",
   "hint": "Chú ý 15 và 30 đều là \"Mat\".",
   "tests": [
    {
     "in": "10",
     "out": "Lanh"
    },
    {
     "in": "15",
     "out": "Mat"
    },
    {
     "in": "30",
     "out": "Mat"
    },
    {
     "in": "35",
     "out": "Nong"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int t;cin>>t;if(t<15)cout<<\"Lanh\";else if(t<=30)cout<<\"Mat\";else cout<<\"Nong\";cout<<endl;}"
  },
  {
   "id": "if10",
   "title": "Nguyên âm",
   "desc": "Nhập một chữ cái thường. In <code>Nguyen am</code> nếu là a, e, i, o, u; ngược lại in <code>Phu am</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char c;\n    cin >> c;\n\n    return 0;\n}",
   "hint": "So sánh ký tự với 'a', 'e'... bằng ==, nối bằng ||.",
   "tests": [
    {
     "in": "a",
     "out": "Nguyen am"
    },
    {
     "in": "b",
     "out": "Phu am"
    },
    {
     "in": "u",
     "out": "Nguyen am"
    },
    {
     "in": "z",
     "out": "Phu am"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){char c;cin>>c;if(c=='a'||c=='e'||c=='i'||c=='o'||c=='u')cout<<\"Nguyen am\";else cout<<\"Phu am\";cout<<endl;}"
  },
  {
   "id": "if11",
   "title": "Máy tính bỏ túi",
   "desc": "Nhập <code>a</code>, một phép tính (<code>+ - * /</code>) và <code>b</code> (ví dụ <code>8 / 2</code>). In kết quả (chia lấy phần nguyên). Nếu chia cho 0 thì in <code>Loi</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    char op;\n    cin >> a >> op >> b;\n\n    return 0;\n}",
   "hint": "Đọc bằng cin >> a >> op >> b; với op kiểu char.",
   "tests": [
    {
     "in": "8 / 2",
     "out": "4"
    },
    {
     "in": "3 + 4",
     "out": "7"
    },
    {
     "in": "5 - 9",
     "out": "-4"
    },
    {
     "in": "6 * 7",
     "out": "42"
    },
    {
     "in": "1 / 0",
     "out": "Loi"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b;char op;cin>>a>>op>>b;if(op=='+')cout<<a+b;else if(op=='-')cout<<a-b;else if(op=='*')cout<<a*b;else{if(b==0)cout<<\"Loi\";else cout<<a/b;}cout<<endl;}"
  },
  {
   "id": "if12",
   "title": "Phương trình ax + b = 0",
   "desc": "Nhập a, b. Nếu a = 0 và b = 0 in <code>Vo so nghiem</code>; a = 0 mà b ≠ 0 in <code>Vo nghiem</code>; còn lại in nghiệm x = -b / a.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
   "hint": "Dùng double để có nghiệm thập phân; if lồng trong if.",
   "tests": [
    {
     "in": "2 -4",
     "out": "2"
    },
    {
     "in": "0 0",
     "out": "Vo so nghiem"
    },
    {
     "in": "0 5",
     "out": "Vo nghiem"
    },
    {
     "in": "4 1",
     "out": "-0.25"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){double a,b;cin>>a>>b;if(a==0){if(b==0)cout<<\"Vo so nghiem\";else cout<<\"Vo nghiem\";}else cout<<-b/a;cout<<endl;}"
  }
 ],
 "switch": [
  {
   "id": "sw1",
   "title": "Thứ trong tuần",
   "desc": "Nhập số từ 1 đến 7. In tên thứ: 1 → <code>Chu nhat</code>, 2 → <code>Thu hai</code>, …, 7 → <code>Thu bay</code>. Số khác in <code>Khong hop le</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int d;\n    cin >> d;\n\n    return 0;\n}",
   "hint": "Mỗi case một thứ, nhớ break; cuối cùng là default.",
   "tests": [
    {
     "in": "1",
     "out": "Chu nhat"
    },
    {
     "in": "4",
     "out": "Thu tu"
    },
    {
     "in": "7",
     "out": "Thu bay"
    },
    {
     "in": "9",
     "out": "Khong hop le"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int d;cin>>d;switch(d){case 1:cout<<\"Chu nhat\";break;case 2:cout<<\"Thu hai\";break;case 3:cout<<\"Thu ba\";break;case 4:cout<<\"Thu tu\";break;case 5:cout<<\"Thu nam\";break;case 6:cout<<\"Thu sau\";break;case 7:cout<<\"Thu bay\";break;default:cout<<\"Khong hop le\";}cout<<endl;}"
  },
  {
   "id": "sw2",
   "title": "Số ngày trong tháng",
   "desc": "Nhập tháng (1–12) của một năm không nhuận, in số ngày của tháng đó. Tháng không hợp lệ in <code>0</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int thang;\n    cin >> thang;\n\n    return 0;\n}",
   "hint": "Nhiều case dùng chung một lệnh: case 1: case 3: case 5: ... cout << 31; break;",
   "tests": [
    {
     "in": "1",
     "out": "31"
    },
    {
     "in": "2",
     "out": "28"
    },
    {
     "in": "4",
     "out": "30"
    },
    {
     "in": "12",
     "out": "31"
    },
    {
     "in": "13",
     "out": "0"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int m;cin>>m;switch(m){case 1:case 3:case 5:case 7:case 8:case 10:case 12:cout<<31;break;case 4:case 6:case 9:case 11:cout<<30;break;case 2:cout<<28;break;default:cout<<0;}cout<<endl;}"
  },
  {
   "id": "sw3",
   "title": "Máy tính bỏ túi",
   "desc": "Nhập <code>a op b</code> (op là <code>+ - * /</code>, ví dụ <code>6 * 7</code>). In kết quả (chia lấy phần nguyên). Chia cho 0 hoặc phép lạ in <code>Loi</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    char op;\n    cin >> a >> op >> b;\n\n    return 0;\n}",
   "hint": "switch (op) { case '+': ... break; ... }",
   "tests": [
    {
     "in": "6 * 7",
     "out": "42"
    },
    {
     "in": "9 - 12",
     "out": "-3"
    },
    {
     "in": "7 / 2",
     "out": "3"
    },
    {
     "in": "5 / 0",
     "out": "Loi"
    },
    {
     "in": "3 % 2",
     "out": "Loi"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b;char op;cin>>a>>op>>b;switch(op){case '+':cout<<a+b;break;case '-':cout<<a-b;break;case '*':cout<<a*b;break;case '/':if(b==0)cout<<\"Loi\";else cout<<a/b;break;default:cout<<\"Loi\";}cout<<endl;}"
  },
  {
   "id": "sw4",
   "title": "Xếp loại theo chữ",
   "desc": "Nhập một chữ cái điểm <code>A B C D F</code>. In: A → <code>Xuat sac</code>, B → <code>Gioi</code>, C → <code>Kha</code>, D → <code>Trung binh</code>, F → <code>Chua dat</code>, chữ khác → <code>?</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char c;\n    cin >> c;\n\n    return 0;\n}",
   "hint": "Case với ký tự: case 'A': ...",
   "tests": [
    {
     "in": "A",
     "out": "Xuat sac"
    },
    {
     "in": "C",
     "out": "Kha"
    },
    {
     "in": "F",
     "out": "Chua dat"
    },
    {
     "in": "X",
     "out": "?"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){char c;cin>>c;switch(c){case 'A':cout<<\"Xuat sac\";break;case 'B':cout<<\"Gioi\";break;case 'C':cout<<\"Kha\";break;case 'D':cout<<\"Trung binh\";break;case 'F':cout<<\"Chua dat\";break;default:cout<<\"?\";}cout<<endl;}"
  },
  {
   "id": "sw5",
   "title": "Mùa trong năm",
   "desc": "Nhập tháng 1–12. Tháng 1, 2, 3 in <code>Xuan</code>; 4, 5, 6 in <code>Ha</code>; 7, 8, 9 in <code>Thu</code>; 10, 11, 12 in <code>Dong</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int thang;\n    cin >> thang;\n\n    return 0;\n}",
   "hint": "Gộp 3 case cho mỗi mùa.",
   "tests": [
    {
     "in": "2",
     "out": "Xuan"
    },
    {
     "in": "6",
     "out": "Ha"
    },
    {
     "in": "8",
     "out": "Thu"
    },
    {
     "in": "11",
     "out": "Dong"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int m;cin>>m;switch(m){case 1:case 2:case 3:cout<<\"Xuan\";break;case 4:case 5:case 6:cout<<\"Ha\";break;case 7:case 8:case 9:cout<<\"Thu\";break;case 10:case 11:case 12:cout<<\"Dong\";break;}cout<<endl;}"
  },
  {
   "id": "sw6",
   "title": "Đèn giao thông",
   "desc": "Nhập một chữ: <code>x</code> (xanh), <code>v</code> (vàng), <code>d</code> (đỏ). In <code>Di</code>, <code>Cham lai</code>, <code>Dung</code>. Chữ khác in <code>Den hong</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char c;\n    cin >> c;\n\n    return 0;\n}",
   "hint": "Ba case ký tự và một default.",
   "tests": [
    {
     "in": "x",
     "out": "Di"
    },
    {
     "in": "v",
     "out": "Cham lai"
    },
    {
     "in": "d",
     "out": "Dung"
    },
    {
     "in": "k",
     "out": "Den hong"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){char c;cin>>c;switch(c){case 'x':cout<<\"Di\";break;case 'v':cout<<\"Cham lai\";break;case 'd':cout<<\"Dung\";break;default:cout<<\"Den hong\";}cout<<endl;}"
  },
  {
   "id": "sw7",
   "title": "Đọc chữ số",
   "desc": "Nhập một chữ số 0–9, in cách đọc: <code>khong mot hai ba bon nam sau bay tam chin</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "10 case từ 0 đến 9.",
   "tests": [
    {
     "in": "0",
     "out": "khong"
    },
    {
     "in": "5",
     "out": "nam"
    },
    {
     "in": "9",
     "out": "chin"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;switch(n){case 0:cout<<\"khong\";break;case 1:cout<<\"mot\";break;case 2:cout<<\"hai\";break;case 3:cout<<\"ba\";break;case 4:cout<<\"bon\";break;case 5:cout<<\"nam\";break;case 6:cout<<\"sau\";break;case 7:cout<<\"bay\";break;case 8:cout<<\"tam\";break;case 9:cout<<\"chin\";break;}cout<<endl;}"
  },
  {
   "id": "sw8",
   "title": "Đọc số có 2 chữ số",
   "desc": "Nhập số từ 10 đến 99. In chữ số hàng chục và hàng đơn vị bằng chữ, cách nhau dấu cách. Ví dụ 47 → <code>bon bay</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\n// gợi ý: viết hàm string doc(int d) dùng switch\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Viết hàm doc(d) dùng switch rồi gọi doc(n / 10) và doc(n % 10). Trong hàm có thể dùng return thay cho break.",
   "tests": [
    {
     "in": "47",
     "out": "bon bay"
    },
    {
     "in": "10",
     "out": "mot khong"
    },
    {
     "in": "99",
     "out": "chin chin"
    },
    {
     "in": "35",
     "out": "ba nam"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nstring doc(int d){switch(d){case 0:return \"khong\";case 1:return \"mot\";case 2:return \"hai\";case 3:return \"ba\";case 4:return \"bon\";case 5:return \"nam\";case 6:return \"sau\";case 7:return \"bay\";case 8:return \"tam\";default:return \"chin\";}} int main(){int n;cin>>n;cout<<doc(n/10)<<\" \"<<doc(n%10)<<endl;}"
  },
  {
   "id": "sw9",
   "title": "Menu quán kem",
   "desc": "Menu: 1 = Kem dau 15, 2 = Kem socola 20, 3 = Kem vani 12 (nghìn đồng). Nhập số món muốn mua rồi lần lượt mã các món. In tổng tiền (mã không có trong menu thì bỏ qua).",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int tong = 0;\n\n    return 0;\n}",
   "hint": "switch nằm trong vòng lặp for; mỗi case cộng giá tiền vào tổng.",
   "tests": [
    {
     "in": "3\n1 2 3",
     "out": "47"
    },
    {
     "in": "2\n2 2",
     "out": "40"
    },
    {
     "in": "4\n1 5 3 3",
     "out": "39"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int t=0;for(int i=0;i<n;i++){int m;cin>>m;switch(m){case 1:t+=15;break;case 2:t+=20;break;case 3:t+=12;break;}}cout<<t<<endl;}"
  },
  {
   "id": "sw10",
   "title": "Robot đi bộ",
   "desc": "Robot đứng ở (0, 0). Nhập một chuỗi lệnh gồm các chữ <code>U D L R</code> (lên, xuống, trái, phải, mỗi lần 1 ô). In vị trí cuối cùng <code>x y</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    int x = 0, y = 0;\n\n    return 0;\n}",
   "hint": "Duyệt từng ký tự s[i] bằng for, dùng switch để đổi x, y.",
   "tests": [
    {
     "in": "UURD",
     "out": "1 1"
    },
    {
     "in": "LLLL",
     "out": "-4 0"
    },
    {
     "in": "UDLR",
     "out": "0 0"
    },
    {
     "in": "RRUUULD",
     "out": "1 2"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){string s;cin>>s;int x=0,y=0;for(int i=0;i<s.length();i++){switch(s[i]){case 'U':y++;break;case 'D':y--;break;case 'L':x--;break;case 'R':x++;break;}}cout<<x<<\" \"<<y<<endl;}"
  }
 ],
 "for": [
  {
   "id": "for4",
   "title": "Đếm từ 1 đến n",
   "desc": "Nhập n, in các số từ 1 đến n trên một dòng, cách nhau dấu cách.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "for (int i = 1; i <= n; i++) cout << i << \" \";",
   "tests": [
    {
     "in": "5",
     "out": "1 2 3 4 5 "
    },
    {
     "in": "1",
     "out": "1 "
    },
    {
     "in": "10",
     "out": "1 2 3 4 5 6 7 8 9 10 "
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;for(int i=1;i<=n;i++)cout<<i<<\" \";cout<<endl;}"
  },
  {
   "id": "for5",
   "title": "Đếm ngược phóng tên lửa",
   "desc": "Nhập n, in n, n-1, …, 1 trên một dòng, cuối cùng in <code>Bay!</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Cho i chạy từ n xuống 1: i--.",
   "tests": [
    {
     "in": "5",
     "out": "5 4 3 2 1 Bay!"
    },
    {
     "in": "3",
     "out": "3 2 1 Bay!"
    },
    {
     "in": "1",
     "out": "1 Bay!"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;for(int i=n;i>=1;i--)cout<<i<<\" \";cout<<\"Bay!\"<<endl;}"
  },
  {
   "id": "for6",
   "title": "Tổng 1 + 2 + … + n",
   "desc": "Nhập n, in tổng các số từ 1 đến n.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Tạo biến tong = 0, mỗi vòng cộng thêm i.",
   "tests": [
    {
     "in": "10",
     "out": "55"
    },
    {
     "in": "1",
     "out": "1"
    },
    {
     "in": "100",
     "out": "5050"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int t=0;for(int i=1;i<=n;i++)t+=i;cout<<t<<endl;}"
  },
  {
   "id": "for7",
   "title": "Giai thừa",
   "desc": "Nhập n (n ≤ 15), in n! = 1 × 2 × … × n. (0! = 1)",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Dùng long long vì giai thừa lớn rất nhanh; bắt đầu g = 1.",
   "tests": [
    {
     "in": "5",
     "out": "120"
    },
    {
     "in": "0",
     "out": "1"
    },
    {
     "in": "10",
     "out": "3628800"
    },
    {
     "in": "15",
     "out": "1307674368000"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;long long g=1;for(int i=2;i<=n;i++)g*=i;cout<<g<<endl;}"
  },
  {
   "id": "for8",
   "title": "Các ước của n",
   "desc": "Nhập n, in tất cả các ước của n theo thứ tự tăng dần, cách nhau dấu cách.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "i là ước của n nếu n % i == 0.",
   "tests": [
    {
     "in": "12",
     "out": "1 2 3 4 6 12 "
    },
    {
     "in": "7",
     "out": "1 7 "
    },
    {
     "in": "1",
     "out": "1 "
    },
    {
     "in": "36",
     "out": "1 2 3 4 6 9 12 18 36 "
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;for(int i=1;i<=n;i++)if(n%i==0)cout<<i<<\" \";cout<<endl;}"
  },
  {
   "id": "for9",
   "title": "Đếm số chia hết cho 3",
   "desc": "Nhập a và b (a ≤ b). Đếm trong đoạn từ a đến b có bao nhiêu số chia hết cho 3.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
   "hint": "Mỗi số i chia hết cho 3 thì tăng biến đếm.",
   "tests": [
    {
     "in": "1 10",
     "out": "3"
    },
    {
     "in": "3 3",
     "out": "1"
    },
    {
     "in": "4 5",
     "out": "0"
    },
    {
     "in": "0 30",
     "out": "11"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b;cin>>a>>b;int d=0;for(int i=a;i<=b;i++)if(i%3==0)d++;cout<<d<<endl;}"
  },
  {
   "id": "for10",
   "title": "Lũy thừa",
   "desc": "Nhập a và b (b ≥ 0). Tính a<sup>b</sup> bằng vòng lặp (không dùng pow).",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
   "hint": "Nhân a vào p đúng b lần, bắt đầu p = 1.",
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
     "in": "5 3",
     "out": "125"
    },
    {
     "in": "-2 3",
     "out": "-8"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b;cin>>a>>b;long long p=1;for(int i=0;i<b;i++)p*=a;cout<<p<<endl;}"
  },
  {
   "id": "for11",
   "title": "Hình vuông sao",
   "desc": "Nhập n, in hình vuông n dòng, mỗi dòng n dấu <code>*</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Vòng lặp lồng: vòng ngoài từng dòng, vòng trong in n dấu *.",
   "tests": [
    {
     "in": "3",
     "out": "***\n***\n***"
    },
    {
     "in": "1",
     "out": "*"
    },
    {
     "in": "4",
     "out": "****\n****\n****\n****"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;for(int i=0;i<n;i++){for(int j=0;j<n;j++)cout<<\"*\";cout<<endl;}}"
  },
  {
   "id": "for12",
   "title": "Tam giác số",
   "desc": "Nhập n, in n dòng: dòng thứ i in các số từ 1 đến i, cách nhau dấu cách.<pre>1\n1 2\n1 2 3</pre>",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Vòng trong chạy j từ 1 đến i.",
   "tests": [
    {
     "in": "3",
     "out": "1 \n1 2 \n1 2 3 "
    },
    {
     "in": "1",
     "out": "1 "
    },
    {
     "in": "5",
     "out": "1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 "
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;for(int i=1;i<=n;i++){for(int j=1;j<=i;j++)cout<<j<<\" \";cout<<endl;}}"
  },
  {
   "id": "for13",
   "title": "Số lớn nhất trong dãy",
   "desc": "Nhập n rồi n số nguyên. In số lớn nhất (không cần dùng mảng).",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Nhập số đầu vào m, rồi lặp n-1 lần: nhập x, nếu x > m thì m = x.",
   "tests": [
    {
     "in": "5\n3 9 2 7 4",
     "out": "9"
    },
    {
     "in": "1\n-5",
     "out": "-5"
    },
    {
     "in": "4\n-1 -8 -3 -2",
     "out": "-1"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int m,x;cin>>m;for(int i=1;i<n;i++){cin>>x;if(x>m)m=x;}cout<<m<<endl;}"
  }
 ],
 "while": [
  {
   "id": "while3",
   "title": "Đếm chữ số",
   "desc": "Nhập số nguyên dương n, in số chữ số của n.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Mỗi lần chia n cho 10 là bỏ đi 1 chữ số.",
   "tests": [
    {
     "in": "2026",
     "out": "4"
    },
    {
     "in": "7",
     "out": "1"
    },
    {
     "in": "100000",
     "out": "6"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int d=0;while(n>0){n/=10;d++;}cout<<d<<endl;}"
  },
  {
   "id": "while4",
   "title": "Số đối xứng",
   "desc": "Nhập số nguyên dương n. In <code>Co</code> nếu đọc xuôi và ngược giống nhau (như 121, 1331), ngược lại <code>Khong</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Tạo số đảo ngược rồi so với số ban đầu (nhớ lưu lại số ban đầu!).",
   "tests": [
    {
     "in": "121",
     "out": "Co"
    },
    {
     "in": "123",
     "out": "Khong"
    },
    {
     "in": "7",
     "out": "Co"
    },
    {
     "in": "1221",
     "out": "Co"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int g=n,d=0;while(n>0){d=d*10+n%10;n/=10;}if(d==g)cout<<\"Co\";else cout<<\"Khong\";cout<<endl;}"
  },
  {
   "id": "while5",
   "title": "Cộng đến khi gặp số 0",
   "desc": "Nhập lần lượt các số, dừng khi gặp số <code>0</code>. In tổng các số đã nhập.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, tong = 0;\n\n    return 0;\n}",
   "hint": "Nhập số đầu tiên trước vòng lặp; trong vòng: cộng rồi nhập số tiếp.",
   "tests": [
    {
     "in": "3 5 2 0",
     "out": "10"
    },
    {
     "in": "0",
     "out": "0"
    },
    {
     "in": "10 -4 0",
     "out": "6"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int x,t=0;cin>>x;while(x!=0){t+=x;cin>>x;}cout<<t<<endl;}"
  },
  {
   "id": "while6",
   "title": "Tiền gấp đôi",
   "desc": "Ngày đầu có 1 đồng, mỗi ngày số tiền gấp đôi. Nhập n, in số ngày ít nhất để có ít nhất n đồng (ngày đầu là ngày 1).",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Bắt đầu tien = 1, ngay = 1; còn tien < n thì nhân đôi và tăng ngày.",
   "tests": [
    {
     "in": "1",
     "out": "1"
    },
    {
     "in": "10",
     "out": "5"
    },
    {
     "in": "1000",
     "out": "11"
    },
    {
     "in": "1000000",
     "out": "21"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){long long n;cin>>n;long long t=1;int d=1;while(t<n){t*=2;d++;}cout<<d<<endl;}"
  },
  {
   "id": "while7",
   "title": "Dãy Collatz",
   "desc": "Nhập n. Nếu n chẵn thì n = n / 2, nếu lẻ thì n = 3n + 1. Lặp đến khi n = 1. In số bước đã làm.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "while (n != 1) { ... s++; }",
   "tests": [
    {
     "in": "6",
     "out": "8"
    },
    {
     "in": "1",
     "out": "0"
    },
    {
     "in": "27",
     "out": "111"
    },
    {
     "in": "16",
     "out": "4"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){long long n;cin>>n;int s=0;while(n!=1){if(n%2==0)n/=2;else n=3*n+1;s++;}cout<<s<<endl;}"
  },
  {
   "id": "while8",
   "title": "Chữ số lớn nhất",
   "desc": "Nhập số nguyên dương n, in chữ số lớn nhất của n.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Lấy từng chữ số cuối bằng n % 10 và so với m.",
   "tests": [
    {
     "in": "2026",
     "out": "6"
    },
    {
     "in": "5",
     "out": "5"
    },
    {
     "in": "98123",
     "out": "9"
    },
    {
     "in": "1001",
     "out": "1"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int m=0;while(n>0){if(n%10>m)m=n%10;n/=10;}cout<<m<<endl;}"
  },
  {
   "id": "while9",
   "title": "Số chính phương",
   "desc": "Nhập n. Tìm số k nhỏ nhất sao cho k × k ≥ n, in k × k.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Tăng k từ 0 cho đến khi k * k >= n.",
   "tests": [
    {
     "in": "10",
     "out": "16"
    },
    {
     "in": "16",
     "out": "16"
    },
    {
     "in": "1",
     "out": "1"
    },
    {
     "in": "50",
     "out": "64"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int k=0;while(k*k<n)k++;cout<<k*k<<endl;}"
  },
  {
   "id": "while10",
   "title": "UCLN bằng phép trừ",
   "desc": "Nhập 2 số nguyên dương a, b. Lặp: số lớn hơn trừ đi số nhỏ hơn, đến khi hai số bằng nhau. In số đó (chính là ước chung lớn nhất).",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n\n    return 0;\n}",
   "hint": "while (a != b) { if (a > b) a -= b; else b -= a; }",
   "tests": [
    {
     "in": "12 18",
     "out": "6"
    },
    {
     "in": "7 5",
     "out": "1"
    },
    {
     "in": "9 9",
     "out": "9"
    },
    {
     "in": "100 75",
     "out": "25"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int a,b;cin>>a>>b;while(a!=b){if(a>b)a-=b;else b-=a;}cout<<a<<endl;}"
  },
  {
   "id": "while11",
   "title": "Chia đôi mãi",
   "desc": "Nhập số nguyên dương n. Đếm xem n chia hết cho 2 liên tiếp được bao nhiêu lần.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Chừng nào n còn chẵn thì chia đôi và đếm.",
   "tests": [
    {
     "in": "8",
     "out": "3"
    },
    {
     "in": "12",
     "out": "2"
    },
    {
     "in": "7",
     "out": "0"
    },
    {
     "in": "1024",
     "out": "10"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int d=0;while(n%2==0){n/=2;d++;}cout<<d<<endl;}"
  },
  {
   "id": "while12",
   "title": "Đổi sang hệ nhị phân",
   "desc": "Nhập số nguyên n ≥ 0, in n ở hệ nhị phân (chỉ gồm 0 và 1). Ví dụ 6 → <code>110</code>.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    string s = \"\";\n\n    return 0;\n}",
   "hint": "Chữ số cuối là n % 2; ghép vào đầu chuỗi: char c = '0' + n % 2; s = c + s;",
   "tests": [
    {
     "in": "6",
     "out": "110"
    },
    {
     "in": "0",
     "out": "0"
    },
    {
     "in": "1",
     "out": "1"
    },
    {
     "in": "255",
     "out": "11111111"
    },
    {
     "in": "10",
     "out": "1010"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;string s=\"\";if(n==0)s=\"0\";while(n>0){char c='0'+n%2;s=c+s;n/=2;}cout<<s<<endl;}"
  }
 ],
 "dowhile": [
  {
   "id": "dw1",
   "title": "Đếm chữ số (kể cả số 0)",
   "desc": "Nhập số nguyên n ≥ 0, in số chữ số. Lưu ý: số 0 có 1 chữ số — <code>do…while</code> xử lý tự nhiên!",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "do { n /= 10; d++; } while (n > 0);",
   "tests": [
    {
     "in": "0",
     "out": "1"
    },
    {
     "in": "2026",
     "out": "4"
    },
    {
     "in": "9",
     "out": "1"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int d=0;do{n/=10;d++;}while(n>0);cout<<d<<endl;}"
  },
  {
   "id": "dw2",
   "title": "Nhập cho đến khi đúng",
   "desc": "Máy cần một số dương. Đọc các số lần lượt cho đến khi gặp số lớn hơn 0, rồi in số đó.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x;\n\n    return 0;\n}",
   "hint": "do { cin >> x; } while (x <= 0);",
   "tests": [
    {
     "in": "-3 0 -1 5",
     "out": "5"
    },
    {
     "in": "7",
     "out": "7"
    },
    {
     "in": "0 0 2",
     "out": "2"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int x;do{cin>>x;}while(x<=0);cout<<x<<endl;}"
  },
  {
   "id": "dw3",
   "title": "Cộng đến khi gặp số âm",
   "desc": "Nhập các số lần lượt; gặp số âm thì dừng (không cộng số âm đó). In tổng.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, tong = 0;\n\n    return 0;\n}",
   "hint": "Trong do: nhập x, nếu x >= 0 thì cộng; điều kiện lặp: x >= 0.",
   "tests": [
    {
     "in": "3 4 5 -1",
     "out": "12"
    },
    {
     "in": "-2",
     "out": "0"
    },
    {
     "in": "0 10 -5",
     "out": "10"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int x,t=0;do{cin>>x;if(x>=0)t+=x;}while(x>=0);cout<<t<<endl;}"
  },
  {
   "id": "dw4",
   "title": "Trò chơi đoán số",
   "desc": "Số bí mật là <code>7</code>. Đọc lần lượt các lần đoán: đoán lớn hơn in <code>Lon qua</code>, nhỏ hơn in <code>Nho qua</code> (mỗi lần một dòng). Đoán trúng thì in <code>Dung roi! Sau k lan</code> (k là số lần đoán) và dừng.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, k = 0;\n\n    return 0;\n}",
   "hint": "Lặp do…while (x != 7); mỗi lượt tăng biến đếm k.",
   "tests": [
    {
     "in": "5 9 7",
     "out": "Nho qua\nLon qua\nDung roi! Sau 3 lan"
    },
    {
     "in": "7",
     "out": "Dung roi! Sau 1 lan"
    },
    {
     "in": "1 2 3 10 8 7",
     "out": "Nho qua\nNho qua\nNho qua\nLon qua\nLon qua\nDung roi! Sau 6 lan"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int x,k=0;do{cin>>x;k++;if(x>7)cout<<\"Lon qua\"<<endl;else if(x<7)cout<<\"Nho qua\"<<endl;}while(x!=7);cout<<\"Dung roi! Sau \"<<k<<\" lan\"<<endl;}"
  },
  {
   "id": "dw5",
   "title": "Cộng chữ số đến khi còn 1 chữ số",
   "desc": "Nhập n. Thay n bằng tổng các chữ số của nó, lặp lại cho đến khi n chỉ còn 1 chữ số. In n. (Ví dụ 9875 → 29 → 11 → 2)",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "Vòng ngoài: chừng nào n >= 10; vòng trong (do…while) cộng chữ số.",
   "tests": [
    {
     "in": "9875",
     "out": "2"
    },
    {
     "in": "5",
     "out": "5"
    },
    {
     "in": "99",
     "out": "9"
    },
    {
     "in": "123456",
     "out": "3"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;while(n>=10){int t=0;do{t+=n%10;n/=10;}while(n>0);n=t;}cout<<n<<endl;}"
  },
  {
   "id": "dw6",
   "title": "Vượt mốc 100",
   "desc": "Nhập các số dương lần lượt, cộng dồn. Khi tổng vượt quá 100 thì dừng và in số lượng số đã nhập.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, tong = 0, k = 0;\n\n    return 0;\n}",
   "hint": "Điều kiện lặp: tong <= 100.",
   "tests": [
    {
     "in": "50 30 40",
     "out": "3"
    },
    {
     "in": "200",
     "out": "1"
    },
    {
     "in": "10 20 30 40 5",
     "out": "5"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int x,t=0,k=0;do{cin>>x;t+=x;k++;}while(t<=100);cout<<k<<endl;}"
  },
  {
   "id": "dw7",
   "title": "Điểm hợp lệ",
   "desc": "Điểm hợp lệ là từ 0 đến 10. Đọc lần lượt cho đến khi gặp điểm hợp lệ. In số lần nhập sai.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int d, sai = 0;\n\n    return 0;\n}",
   "hint": "Sai khi d < 0 || d > 10.",
   "tests": [
    {
     "in": "12 -1 8",
     "out": "2"
    },
    {
     "in": "5",
     "out": "0"
    },
    {
     "in": "11 11 11 0",
     "out": "3"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int d,sai=0;do{cin>>d;if(d<0||d>10)sai++;}while(d<0||d>10);cout<<sai<<endl;}"
  },
  {
   "id": "dw8",
   "title": "Nhảy cóc 3 bước",
   "desc": "Nhập n ≥ 0. In n, n-3, n-6, … (chỉ in số không âm), trên một dòng cách nhau dấu cách.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "do { cout << n << \" \"; n -= 3; } while (n >= 0);",
   "tests": [
    {
     "in": "10",
     "out": "10 7 4 1 "
    },
    {
     "in": "0",
     "out": "0 "
    },
    {
     "in": "9",
     "out": "9 6 3 0 "
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;do{cout<<n<<\" \";n-=3;}while(n>=0);cout<<endl;}"
  },
  {
   "id": "dw9",
   "title": "Tiết kiệm có lãi",
   "desc": "Gửi tiết kiệm a đồng, mỗi tháng tiền tăng thêm 10%. Nhập a, in số tháng ít nhất để tiền ít nhất gấp đôi.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a;\n    cin >> a;\n\n    return 0;\n}",
   "hint": "Mỗi tháng: tien = tien * 1.1; lặp khi tien < 2 * a.",
   "tests": [
    {
     "in": "100",
     "out": "8"
    },
    {
     "in": "5000",
     "out": "8"
    },
    {
     "in": "1",
     "out": "8"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){double a;cin>>a;double t=a;int m=0;do{t=t*1.1;m++;}while(t<2*a);cout<<m<<endl;}"
  },
  {
   "id": "dw10",
   "title": "Số nguyên tố tiếp theo",
   "desc": "Nhập n, in số nguyên tố nhỏ nhất lớn hơn n.",
   "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    return 0;\n}",
   "hint": "do { p++; kiểm tra p có phải số nguyên tố } while (p chưa phải số nguyên tố);",
   "tests": [
    {
     "in": "10",
     "out": "11"
    },
    {
     "in": "1",
     "out": "2"
    },
    {
     "in": "13",
     "out": "17"
    },
    {
     "in": "100",
     "out": "101"
    }
   ],
   "sol": "#include <iostream>\nusing namespace std;\n\nint main(){int n;cin>>n;int p=n;bool nt;do{p++;nt=p>=2;for(int i=2;i*i<=p;i++)if(p%i==0)nt=false;}while(!nt);cout<<p<<endl;}"
  }
 ]
};
  const DW = {
 "id": "dowhile",
 "emoji": "🔂",
 "title": "Vòng lặp do…while",
 "theory": "\n<p><code>do…while</code> nghĩa là <b>\"làm trước, hỏi sau\"</b>: máy chạy khối lệnh <b>ít nhất một lần</b>, rồi mới kiểm tra điều kiện để quyết định có lặp lại không.</p>\n<pre class=\"mini\">do {\n    // làm việc gì đó\n} while (điều kiện);   // nhớ dấu ; ở cuối!</pre>\n<p>So sánh: <code>while</code> hỏi <b>trước</b> rồi mới làm (có thể không làm lần nào), còn <code>do…while</code> làm <b>trước</b> rồi mới hỏi.</p>\n<p>Rất hợp khi cần <b>nhập lại đến khi đúng</b>, hoặc trò chơi đoán số: phải đoán ít nhất một lần đã!</p>\n<div class=\"tip\">👀 Soi từng bước ví dụ bên dưới: dòng <code>while</code> ở <b>cuối</b> vòng lặp mới được kiểm tra.</div>",
 "examples": [
  {
   "title": "Làm ít nhất một lần",
   "input": "0",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int dem = 0;\n    do {\n        n = n / 10;\n        dem++;\n    } while (n > 0);\n    cout << \"So chu so: \" << dem << endl;\n    return 0;\n}"
  }
 ]
};
  const SW = {
 "id": "switch",
 "emoji": "🎛️",
 "title": "Rẽ nhánh với switch…case",
 "theory": "\n<p>Khi phải chọn giữa <b>nhiều giá trị cụ thể</b> (như chọn món trong menu, chọn thứ trong tuần), dùng <code>switch</code> gọn hơn nhiều <code>if</code> nối nhau.</p>\n<pre class=\"mini\">switch (lua_chon) {\n    case 1:\n        cout &lt;&lt; \"Kem dau\";\n        break;\n    case 2:\n        cout &lt;&lt; \"Kem socola\";\n        break;\n    default:\n        cout &lt;&lt; \"Khong co mon nay\";\n}</pre>\n<p>Máy xem giá trị trong ngoặc, <b>nhảy thẳng tới</b> <code>case</code> có giá trị bằng nó. <code>default</code> là \"còn lại\" — khi không khớp case nào.</p>\n<p><code>break</code> giúp <b>thoát khỏi switch</b>. Nếu quên break, máy sẽ chạy <b>tiếp xuống case bên dưới</b>! Nhờ vậy có thể gộp nhiều case dùng chung lệnh: <code>case 1: case 2: case 3: ...</code></p>\n<div class=\"tip\">⚠️ <code>case</code> chỉ dùng với số nguyên hoặc ký tự (như <code>'A'</code>), không dùng với chuỗi string hay số thập phân.</div>",
 "examples": [
  {
   "title": "Chọn món",
   "input": "2",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int chon;\n    cin >> chon;\n    switch (chon) {\n        case 1:\n            cout << \"Kem dau\" << endl;\n            break;\n        case 2:\n            cout << \"Kem socola\" << endl;\n            break;\n        case 3:\n            cout << \"Kem vani\" << endl;\n            break;\n        default:\n            cout << \"Khong co mon nay\" << endl;\n    }\n    return 0;\n}"
  },
  {
   "title": "Quên break thì sao?",
   "input": "1",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    switch (n) {\n        case 1:\n            cout << \"Mot\" << endl;\n        case 2:\n            cout << \"Hai\" << endl;\n            break;\n        case 3:\n            cout << \"Ba\" << endl;\n    }\n    return 0;\n}"
  }
 ]
};
  if (!LESSONS.find((l) => l.id === 'dowhile')) { const k = LESSONS.findIndex((l) => l.id === 'while'); LESSONS.splice(k + 1, 0, { ...DW, exercises: [] }); }
  if (!LESSONS.find((l) => l.id === 'switch')) { const k = LESSONS.findIndex((l) => l.id === 'if'); LESSONS.splice(k + 1, 0, { ...SW, exercises: [] }); }
  for (const [id, list] of Object.entries(EXTRA)) { const l = LESSONS.find((x) => x.id === id); for (const e of list) { delete e.sol; if (!l.exercises.find((x) => x.id === e.id)) l.exercises.push(e); } }
})();
