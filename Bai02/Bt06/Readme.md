# Bài 02 - Bt06: Quản lý thời khóa biểu cá nhân

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [ScheduleApp trên Expo Snack](https://snack.expo.dev/?name=ScheduleApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2FApp.js%22%7D%2C%22components%2FClassCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2Fcomponents%2FClassCard.js%22%7D%2C%22components%2FDaySelector.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2Fcomponents%2FDaySelector.js%22%7D%2C%22components%2FEmptyDay.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2Fcomponents%2FEmptyDay.js%22%7D%2C%22components%2FHeader.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2Fcomponents%2FHeader.js%22%7D%2C%22data%2Fschedule.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2Fdata%2Fschedule.js%22%7D%2C%22data%2Fweek.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt06%2Fdata%2Fweek.js%22%7D%7D)

Hiển thị bảy ngày của tuần hiện tại và lịch học của ngày đang chọn, mở ứng dụng là thấy ngay ngày hôm nay. Lịch gồm 9 buổi học của 5 môn, là dữ liệu mẫu trong [data/schedule.js](data/schedule.js).

## Giao diện

| Chọn thứ Hai | Chọn thứ Tư | Ngày không có lịch học |
| --- | --- | --- |
| <img src="images/thu-hai.png" width="250"> | <img src="images/thu-tu.png" width="250"> | <img src="images/khong-co-lich.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

Nền ứng dụng ở ảnh "Trước" được đổi sang trắng để đọc được chữ đen mặc định.

### Header

Tên ứng dụng và tên sinh viên. File: [components/Header.js](components/Header.js)

| Trước | Sau |
| --- | --- |
| <img src="images/Header-truoc.png" width="270"> | <img src="images/Header-sau.png" width="270"> |

Biểu tượng và chữ nằm trên một hàng. Tên ứng dụng to và đậm hơn tên sinh viên.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 18 },
  logo: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFC24B' },
  texts: { flex: 1 },
  app: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#FFFFFF' },
  student: { fontSize: 15, lineHeight: 21, color: '#D6D5EE' },
});
```

### DaySelector

Bảy ngày trong tuần theo hàng ngang. File: [components/DaySelector.js](components/DaySelector.js)

| Trước | Sau |
| --- | --- |
| <img src="images/DaySelector-truoc.png" width="270"> | <img src="images/DaySelector-sau.png" width="270"> |

`flexDirection: 'row'` và `flex: 1` chia đều bảy ngày trên một hàng. Ngày đang chọn có nền trắng, hôm nay có số màu vàng. Chấm màu cho biết ngày đó học môn nào.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 4, paddingHorizontal: 12, paddingBottom: 18 },
  day: { flex: 1, height: 84, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
  selected: { backgroundColor: '#FFFFFF' },
  name: { fontSize: 13.5, fontWeight: '600', color: '#D6D5EE' },
  date: { marginTop: 2, fontSize: 21, lineHeight: 27, fontWeight: '800', color: '#FFFFFF' },
  today: { color: '#FFC24B' },
  dark: { color: '#1C1B3A' },
  dots: { flexDirection: 'row', gap: 3, height: 7, marginTop: 5 },
  dot: { width: 7, height: 7, borderRadius: 4 },
});
```

### ClassCard

Một buổi học: tên môn, phòng, giờ học và giảng viên. File: [components/ClassCard.js](components/ClassCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ClassCard-truoc.png" width="270"> | <img src="images/ClassCard-sau.png" width="270"> |

Giờ học nằm bên trái, thông tin nằm trong thẻ bên phải. Mỗi môn có một màu, buổi học càng dài thì thẻ càng cao.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  time: { width: 54, justifyContent: 'space-between', paddingVertical: 4 },
  start: { fontSize: 17, fontWeight: '800', color: '#1C1B3A' },
  end: { fontSize: 15, color: '#5E5D7A' },
  card: { flex: 1, justifyContent: 'space-between', gap: 14, padding: 18, borderRadius: 24 },
  name: { fontSize: 20, lineHeight: 26, fontWeight: '800', letterSpacing: -0.3, color: '#1C1B3A' },
  details: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 6 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  text: { fontSize: 15, fontWeight: '600', color: '#1C1B3A' },
});
```

### EmptyDay

Thông báo khi ngày được chọn không có lịch học. File: [components/EmptyDay.js](components/EmptyDay.js)

| Trước | Sau |
| --- | --- |
| <img src="images/EmptyDay-truoc.png" width="270"> | <img src="images/EmptyDay-sau.png" width="270"> |

Nội dung được đưa vào giữa nhờ `alignItems: 'center'`, biểu tượng có nền và góc bo.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { alignItems: 'center', paddingTop: 44, paddingHorizontal: 24 },
  icon: { width: 112, height: 112, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: '#DEDCF7' },
  title: { marginTop: 22, fontSize: 24, fontWeight: '800', color: '#1C1B3A' },
  text: { marginTop: 8, maxWidth: 290, fontSize: 16, lineHeight: 24, textAlign: 'center', color: '#5E5D7A' },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<View style={styles.heading}>
  <Text style={styles.title} accessibilityRole="header">{LONG[day]}</Text>
  {list.length > 0 && <Text style={styles.count}>{list.length} buổi học</Text>}
</View>
{list.length === 0 && <EmptyDay day={LONG[day]} />}
{list.map(({ id, subject, room, start, end }) => (
  <ClassCard key={id} {...subjects[subject]} room={room} start={start} end={end} />
))}
```

Danh sách đổi theo ngày:

```jsx
const lessonsOf = (day) => lessons.filter((lesson) => lesson.day === day);

const [day, setDay] = useState(todayIndex);
const list = lessonsOf(day);
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt06
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Mở lên là chọn đúng ngày hôm nay
- Bấm lần lượt bảy ngày, mỗi ngày hiện đúng số buổi học kèm phòng, giờ và giảng viên
- Thứ Năm và Chủ nhật hiện thông báo không có lịch học
- 5 môn có 5 màu khác nhau
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
