# Bài 04 - Bt03: Ứng dụng quản lý sinh viên

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [StudentApp trên Expo Snack](https://snack.expo.dev/?name=StudentApp&sdkVersion=58.0.0&platform=mydevice&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-sqlite%40~58.0.20%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2FApp.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FButton.js%22%7D%2C%22components%2FChipBar.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FChipBar.js%22%7D%2C%22components%2FClassCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FClassCard.js%22%7D%2C%22components%2FFormField.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FFormField.js%22%7D%2C%22components%2FOpening.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FOpening.js%22%7D%2C%22components%2FScreenTitle.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FScreenTitle.js%22%7D%2C%22components%2FSearchBox.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FSearchBox.js%22%7D%2C%22components%2FStudentRow.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FStudentRow.js%22%7D%2C%22components%2FTabBar.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fcomponents%2FTabBar.js%22%7D%2C%22db%2Fclasses.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fdb%2Fclasses.js%22%7D%2C%22db%2Fdatabase.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fdb%2Fdatabase.js%22%7D%2C%22db%2Fsample.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fdb%2Fsample.js%22%7D%2C%22db%2Fstudents.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fdb%2Fstudents.js%22%7D%2C%22db%2Fvalidate.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fdb%2Fvalidate.js%22%7D%2C%22hooks%2FuseBack.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fhooks%2FuseBack.js%22%7D%2C%22screens%2FClassesScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fscreens%2FClassesScreen.js%22%7D%2C%22screens%2FStudentForm.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fscreens%2FStudentForm.js%22%7D%2C%22screens%2FStudentsScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt03%2Fscreens%2FStudentsScreen.js%22%7D%7D)

Quản lý lớp học và sinh viên bằng SQLite. Tìm theo mã hoặc họ tên, lọc theo lớp, sắp xếp theo tên hoặc điểm, xem số sinh viên và điểm trung bình từng lớp. Nút "Nạp dữ liệu mẫu" thêm 3 lớp và 20 sinh viên, tất cả đều là dữ liệu mẫu.

Thư viện: `expo-sqlite`.

## Giao diện

| Lần mở đầu tiên | 20 sinh viên, xếp theo tên | Lọc theo lớp, điểm cao trước |
| --- | --- | --- |
| <img src="images/chua-co-du-lieu.png" width="250"> | <img src="images/sinh-vien.png" width="250"> | <img src="images/loc-va-sap-xep.png" width="250"> |

| Tìm "dang" | Báo trùng mã và dữ liệu sai | Sửa sinh viên |
| --- | --- | --- |
| <img src="images/tim-kiem.png" width="250"> | <img src="images/trung-ma.png" width="250"> | <img src="images/sua-sinh-vien.png" width="250"> |

| Thống kê từng lớp | Lớp còn sinh viên | Hỏi trước khi xóa |
| --- | --- | --- |
| <img src="images/lop-hoc.png" width="250"> | <img src="images/khong-xoa-lop.png" width="250"> | <img src="images/xac-nhan-xoa.png" width="250"> |

Khung web của Expo Snack không chạy được SQLite. Hãy chọn My Device rồi quét mã QR bằng điện thoại có Expo Go, hoặc chạy trên máy theo phần Cách chạy. Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web. Ảnh trong bài chụp từ bản web.

## Các dòng code chính

Mọi câu lệnh SQL nằm trong thư mục [db](db), tách khỏi giao diện. Giá trị luôn truyền qua dấu `?`.

Hai bảng có quan hệ một nhiều, trong [db/database.js](db/database.js):

```jsx
const SCHEMA = `
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE
  );
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
    code TEXT NOT NULL UNIQUE COLLATE NOCASE,
    fullname TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    score REAL NOT NULL CHECK (score BETWEEN 0 AND 10)
  );
  CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);
`;
```

Thống kê từng lớp, trong [db/classes.js](db/classes.js):

```jsx
export const getClasses = async () => {
  const db = await getDb();
  return db.getAllAsync(`
    SELECT c.id, c.name, COUNT(s.id) AS total, AVG(s.score) AS average
    FROM classes c LEFT JOIN students s ON s.class_id = c.id
    GROUP BY c.id
    ORDER BY c.name
  `);
};
```

Truy vấn có tham số, trong [db/students.js](db/students.js):

```jsx
export const codeExists = async (code, exceptId = 0) => {
  const db = await getDb();
  return (await db.getFirstAsync('SELECT id FROM students WHERE code = ? AND id <> ?', [code, exceptId])) !== null;
};

export const addStudent = async ({ classId, code, fullname, email, phone, score }) => {
  const db = await getDb();
  await db.runAsync('INSERT INTO students (class_id, code, fullname, email, phone, score) VALUES (?, ?, ?, ?, ?, ?)', [classId, code, fullname, email, phone, score]);
};
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ScreenTitle

Tiêu đề màn hình và nút thêm. File: [components/ScreenTitle.js](components/ScreenTitle.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ScreenTitle-truoc.png" width="270"> | <img src="images/ScreenTitle-sau.png" width="270"> |

Tiêu đề to, nút tròn ở bên phải. Dấu cộng trắng chỉ thấy khi nút có nền tím.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 62, paddingHorizontal: 20 },
  back: { width: 48, height: 48, justifyContent: 'center' },
  title: { flex: 1, fontSize: 36, lineHeight: 44, fontWeight: '800', letterSpacing: -1.2, color: '#1C1230' },
  add: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 28, backgroundColor: '#4B23D1' },
});
```

### SearchBox

Ô tìm sinh viên. File: [components/SearchBox.js](components/SearchBox.js)

| Trước | Sau |
| --- | --- |
| <img src="images/SearchBox-truoc.png" width="270"> | <img src="images/SearchBox-sau.png" width="270"> |

Có viền đậm và hai đầu tròn, biểu tượng cùng hàng với ô nhập.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, marginHorizontal: 20, paddingHorizontal: 18, borderWidth: 2, borderColor: '#1C1230', borderRadius: 27 },
  input: { flex: 1, height: '100%', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#1C1230' },
});
```

### ChipBar

Hàng chọn cuộn ngang, dùng để lọc lớp, sắp xếp và chọn lớp trong form. File: [components/ChipBar.js](components/ChipBar.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ChipBar-truoc.png" width="270"> | <img src="images/ChipBar-sau.png" width="270"> |

Các chữ dính liền được tách thành từng nút nhờ `gap` và `paddingHorizontal`. Mục đang chọn có nền tím.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: 8, paddingHorizontal: 20 },
  chip: { height: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 22, backgroundColor: '#EFEBF8' },
  active: { backgroundColor: '#4B23D1' },
  text: { fontSize: 15.5, fontWeight: '700', color: '#1C1230' },
  activeText: { color: '#FFFFFF' },
});
```

### StudentRow

Một sinh viên trong danh sách. File: [components/StudentRow.js](components/StudentRow.js)

| Trước | Sau |
| --- | --- |
| <img src="images/StudentRow-truoc.png" width="270"> | <img src="images/StudentRow-sau.png" width="270"> |

Điểm sang bên phải trong ô màu, điểm dưới 5 có nền đỏ nhạt. Các dòng cách nhau bằng đường kẻ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#DDD8EA' },
  pressed: { opacity: 0.5 },
  texts: { flex: 1 },
  name: { fontSize: 19, lineHeight: 26, fontWeight: '700', color: '#1C1230' },
  detail: { fontSize: 15, lineHeight: 21, color: '#5A5070' },
  score: { minWidth: 62, paddingVertical: 8, borderRadius: 18, overflow: 'hidden', fontSize: 21, fontWeight: '800', textAlign: 'center', color: '#1C1230', backgroundColor: '#D4F53C' },
  low: { backgroundColor: '#FFC2B8' },
});
```

### ClassCard

Thống kê của một lớp. File: [components/ClassCard.js](components/ClassCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ClassCard-truoc.png" width="270"> | <img src="images/ClassCard-sau.png" width="270"> |

Điểm trung bình là con số lớn nhất. Thanh ngang chỉ hiện khi có `height`, bề rộng tính theo điểm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { padding: 22, borderRadius: 34, backgroundColor: '#D4F53C' },
  name: { paddingRight: 104, fontSize: 21, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#1C1230' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 14 },
  average: { fontSize: 50, lineHeight: 60, fontWeight: '800', letterSpacing: -2, color: '#1C1230' },
  detail: { flex: 1, fontSize: 16, lineHeight: 22, color: '#1C1230' },
  track: { height: 10, marginTop: 12, borderRadius: 5, overflow: 'hidden', backgroundColor: '#B5D42A' },
  bar: { height: 10, borderRadius: 5, backgroundColor: '#4B23D1' },
  actions: { position: 'absolute', top: 12, right: 12, flexDirection: 'row', gap: 4 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: '#E6FA8A' },
});
```

### FormField

Một ô nhập trong form. File: [components/FormField.js](components/FormField.js)

| Trước | Sau |
| --- | --- |
| <img src="images/FormField-truoc.png" width="270"> | <img src="images/FormField-sau.png" width="270"> |

Ô nhập cao 56, có nền và góc bo. Khi có lỗi, viền chuyển sang đỏ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  label: { marginBottom: 6, fontSize: 16, fontWeight: '700', color: '#1C1230' },
  input: { height: 56, paddingHorizontal: 18, borderWidth: 2, borderColor: '#EFEBF8', borderRadius: 20, outlineWidth: 0, outlineStyle: 'solid', fontSize: 18, color: '#1C1230', backgroundColor: '#EFEBF8' },
  inputError: { borderColor: '#B3261E' },
  error: { marginTop: 5, fontSize: 15, fontWeight: '600', color: '#B3261E' },
});
```

### TabBar

Chuyển giữa Sinh viên và Lớp học. File: [components/TabBar.js](components/TabBar.js)

| Trước | Sau |
| --- | --- |
| <img src="images/TabBar-truoc.png" width="270"> | <img src="images/TabBar-sau.png" width="270"> |

Hai mục chia đều một hàng trên nền tối, mục đang chọn có nền vàng chanh.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  bar: { flexDirection: 'row', margin: 12, padding: 6, borderRadius: 34, backgroundColor: '#1C1230' },
  tab: { flex: 1, height: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, borderRadius: 27 },
  active: { backgroundColor: '#D4F53C' },
  text: { fontSize: 16.5, fontWeight: '700', color: '#FFFFFF' },
  activeText: { color: '#1C1230' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai04/Bt03
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge:

- Nạp 3 lớp và 20 sinh viên, tải lại trang vẫn còn đủ
- Thêm, sửa, xóa lớp và sinh viên, đều hỏi trước khi xóa
- Không cho trùng mã khi thêm và khi sửa, không phân biệt chữ hoa và chữ thường
- Tìm không cần gõ dấu, lọc theo lớp, sắp xếp đúng theo tên và theo điểm
- Điểm trung bình khớp với kết quả tính tay
- Không xóa được lớp còn sinh viên
- Tìm bằng chuỗi `' OR 1=1 --` không làm lộ hay hỏng dữ liệu
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
