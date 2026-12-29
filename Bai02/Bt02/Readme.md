# Bài 02 - Bt02: Trang chủ ứng dụng học tập

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [LearningApp trên Expo Snack](https://snack.expo.dev/?name=LearningApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt02%2FApp.js%22%7D%2C%22components%2FBottomMenu.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt02%2Fcomponents%2FBottomMenu.js%22%7D%2C%22components%2FCourseCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt02%2Fcomponents%2FCourseCard.js%22%7D%2C%22components%2FHeader.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt02%2Fcomponents%2FHeader.js%22%7D%2C%22components%2FStatCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt02%2Fcomponents%2FStatCard.js%22%7D%2C%22data%2Fcourses.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt02%2Fdata%2Fcourses.js%22%7D%7D)

Trang chủ hiển thị lời chào theo giờ trong ngày, thông tin sinh viên, thống kê khóa học và danh sách môn học. Danh sách môn và tiến độ là dữ liệu mẫu.

## Giao diện

| Trang chủ | Bấm Lịch học trên menu |
| --- | --- |
| <img src="images/man-hinh.png" width="250"> | <img src="images/doi-menu.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### Header

Lời chào và thông tin sinh viên. File: [components/Header.js](components/Header.js)

| Trước | Sau |
| --- | --- |
| <img src="images/Header-truoc.png" width="270"> | <img src="images/Header-sau.png" width="270"> |

Nền xanh phủ hết chiều ngang, tên đậm và lớn hơn lời chào. `flexDirection: 'row'` đưa chữ cái đại diện sang bên phải, `borderRadius` bằng nửa cạnh biến nó thành hình tròn.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  header: { paddingHorizontal: 22, paddingTop: 18, paddingBottom: 76, backgroundColor: '#2447F9' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  info: { flex: 1 },
  greeting: { fontSize: 17, color: '#FFFFFF' },
  name: { marginTop: 2, fontSize: 31, lineHeight: 38, fontWeight: '800', letterSpacing: -0.5, color: '#FFFFFF' },
  avatar: { width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD23F' },
  initial: { fontSize: 27, fontWeight: '800', color: '#131A33' },
  detail: { marginTop: 10, fontSize: 15, color: '#FFFFFF' },
});
```

### StatCard

Một ô thống kê, dùng lại ba lần với `value`, `label`, `color` khác nhau. File: [components/StatCard.js](components/StatCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/StatCard-truoc.png" width="150"> | <img src="images/StatCard-sau.png" width="150"> |

`flex: 1` chia đều ba ô trên một hàng. Con số to lên, ô có góc bo và khoảng đệm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flex: 1, minHeight: 112, justifyContent: 'space-between', padding: 15, borderRadius: 22 },
  value: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -1, color: '#131A33' },
  label: { fontSize: 14, lineHeight: 19, fontWeight: '500', color: '#131A33' },
});
```

### CourseCard

Một môn học, dùng lại cho cả danh sách. File: [components/CourseCard.js](components/CourseCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CourseCard-truoc.png" width="270"> | <img src="images/CourseCard-sau.png" width="270"> |

Biểu tượng, tên môn và phần trăm nằm trên một hàng. Thanh tiến độ chỉ hiện khi có `height`, bề rộng tính từ số bài đã học.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 24, backgroundColor: '#FFFFFF' },
  icon: { width: 54, height: 54, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  name: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: '#131A33' },
  lessons: { marginTop: 2, fontSize: 14, color: '#535C7A' },
  track: { height: 8, marginTop: 10, borderRadius: 4, overflow: 'hidden', backgroundColor: '#E3E7F3' },
  fill: { height: '100%', borderRadius: 4 },
  percent: { width: 50, fontSize: 16, fontWeight: '800', textAlign: 'right', color: '#131A33' },
});
```

### BottomMenu

Thanh menu giả lập, bấm để đổi mục đang chọn, chưa chuyển màn hình. File: [components/BottomMenu.js](components/BottomMenu.js)

| Trước | Sau |
| --- | --- |
| <img src="images/BottomMenu-truoc.png" width="270"> | <img src="images/BottomMenu-sau.png" width="270"> |

Bốn mục chuyển từ cột dọc thành hàng ngang nhờ `flexDirection: 'row'` và `flex: 1`. Mục đang chọn có nền xanh.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  menu: { flexDirection: 'row', paddingTop: 10, paddingBottom: 8, paddingHorizontal: 8, backgroundColor: '#FFFFFF' },
  item: { flex: 1, alignItems: 'center', gap: 4 },
  icon: { width: 58, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: '#2447F9' },
  label: { fontSize: 12.5, color: '#535C7A' },
  labelActive: { fontWeight: '700', color: '#131A33' },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<View style={styles.stats}>
  <StatCard value={courses.length} label="Môn đang học" color="#FFD23F" />
  <StatCard value={finished} label="Môn đã xong" color="#8CE8C3" />
  <StatCard value={lessons} label="Bài đã học" color="#FFB3A1" />
</View>
<Text style={styles.heading} accessibilityRole="header">Môn học của bạn</Text>
<View style={styles.list}>
  {courses.map(({ id, ...course }) => (
    <CourseCard key={id} {...course} />
  ))}
</View>
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt02
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Ba ô thống kê hiện đúng 5 môn, 2 môn đã xong, 35 bài, tính từ dữ liệu
- Đủ 5 môn học, phần trăm đúng
- Bấm Lịch học thì mục này được chọn
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
