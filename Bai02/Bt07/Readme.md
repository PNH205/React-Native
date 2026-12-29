# Bài 02 - Bt07: Đặt lịch dịch vụ

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [BookingApp trên Expo Snack](https://snack.expo.dev/?name=BookingApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-navigation%2Fnative%40%5E7.5.5%2C%40react-navigation%2Fnative-stack%40%5E7.22.0%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1%2Creact-native-screens%40~4.31.0&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2FApp.js%22%7D%2C%22components%2FBookingSummary.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fcomponents%2FBookingSummary.js%22%7D%2C%22components%2FButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fcomponents%2FButton.js%22%7D%2C%22components%2FDateSelector.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fcomponents%2FDateSelector.js%22%7D%2C%22components%2FScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fcomponents%2FScreen.js%22%7D%2C%22components%2FServiceCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fcomponents%2FServiceCard.js%22%7D%2C%22components%2FTimeSlot.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fcomponents%2FTimeSlot.js%22%7D%2C%22data%2Fdates.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fdata%2Fdates.js%22%7D%2C%22data%2Fservices.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fdata%2Fservices.js%22%7D%2C%22screens%2FBookingScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fscreens%2FBookingScreen.js%22%7D%2C%22screens%2FConfirmationScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fscreens%2FConfirmationScreen.js%22%7D%2C%22screens%2FHomeScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fscreens%2FHomeScreen.js%22%7D%2C%22screens%2FServiceDetailScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Fscreens%2FServiceDetailScreen.js%22%7D%2C%22theme.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt07%2Ftheme.js%22%7D%7D)

Đặt lịch chăm sóc thú cưng qua bốn màn hình: trang chủ, chi tiết dịch vụ, chọn ngày giờ và xác nhận. Dịch vụ, giá và các giờ đã kín là dữ liệu giả lập. Hình được vẽ riêng cho bài và tải từ GitHub nên cần có mạng.

## Giao diện

| HomeScreen | ServiceDetailScreen | BookingScreen |
| --- | --- | --- |
| <img src="images/trang-chu.png" width="250"> | <img src="images/chi-tiet.png" width="250"> | <img src="images/chon-lich.png" width="250"> |

| Báo lỗi khi thiếu thông tin | ConfirmationScreen trước khi xác nhận | Sau khi bấm Xác nhận |
| --- | --- | --- |
| <img src="images/bao-loi.png" width="250"> | <img src="images/xem-lai.png" width="250"> | <img src="images/da-dat-lich.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ServiceCard

Một dịch vụ: hình, tên, thời lượng và giá. File: [components/ServiceCard.js](components/ServiceCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ServiceCard-truoc.png" width="270"> | <img src="images/ServiceCard-sau.png" width="270"> |

Hình nằm bên trái trong khung màu, chữ nằm bên phải. Hình tải từ mạng không tự có kích thước nên ảnh "Trước" không thấy hình.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  pressed: { opacity: 0.6 },
  picture: { width: 124, height: 116, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  image: { width: 102, height: 102 },
  body: { flex: 1 },
  name: { fontSize: 20, lineHeight: 26, fontWeight: '800', letterSpacing: -0.3, color: INK },
  minutes: { marginTop: 3, fontSize: 15, color: SOFT },
  price: { marginTop: 8, fontSize: 18, fontWeight: '800', color: INK },
});
```

### DateSelector

Chọn một trong bảy ngày tới, cuộn ngang được. File: [components/DateSelector.js](components/DateSelector.js)

| Trước | Sau |
| --- | --- |
| <img src="images/DateSelector-truoc.png" width="270"> | <img src="images/DateSelector-sau.png" width="270"> |

Mỗi ngày thành một ô riêng có viền và góc bo, số ngày to nhất. Ngày đang chọn có nền cam.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0, marginHorizontal: -20 },
  row: { gap: 10, paddingHorizontal: 20 },
  day: { width: 88, alignItems: 'center', paddingVertical: 14, borderRadius: 26, borderWidth: 2, borderColor: LINE, backgroundColor: PAGE },
  selected: { borderColor: ORANGE, backgroundColor: ORANGE },
  number: { fontSize: 29, lineHeight: 36, fontWeight: '800', color: INK },
  small: { fontSize: 14, color: SOFT },
  dark: { fontWeight: '600', color: INK },
});
```

### TimeSlot

Một khung giờ, có ba trạng thái: còn trống, đang chọn, đã kín. File: [components/TimeSlot.js](components/TimeSlot.js)

| Trước | Sau |
| --- | --- |
| <img src="images/TimeSlot-truoc.png" width="110"> | <img src="images/TimeSlot-sau.png" width="110"> |

Chữ được đưa vào giữa nút bo tròn. Giờ đang chọn có nền cam, giờ đã kín bị gạch ngang và không bấm được.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  slot: { flexGrow: 1, flexBasis: '22%', height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 26, borderWidth: 2, borderColor: LINE, backgroundColor: PAGE },
  selected: { borderColor: ORANGE, backgroundColor: ORANGE },
  taken: { borderColor: '#F3ECE7', backgroundColor: '#F3ECE7' },
  time: { fontSize: 16, fontWeight: '700', color: INK },
  takenText: { fontWeight: '400', textDecorationLine: 'line-through', color: '#8A7568' },
});
```

### BookingSummary

Tóm tắt lịch hẹn. File: [components/BookingSummary.js](components/BookingSummary.js)

| Trước | Sau |
| --- | --- |
| <img src="images/BookingSummary-truoc.png" width="270"> | <img src="images/BookingSummary-sau.png" width="270"> |

Nhãn bên trái, giá trị bên phải nhờ `justifyContent: 'space-between'`, các dòng ngăn cách bằng đường kẻ mảnh.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { padding: 24, borderRadius: 36 },
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  name: { flex: 1, fontSize: 29, lineHeight: 36, fontWeight: '800', letterSpacing: -0.7, color: INK },
  image: { width: 104, height: 104 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 18, paddingVertical: 11, borderTopWidth: 1, borderTopColor: 'rgba(42, 20, 8, 0.2)' },
  label: { fontSize: 16, color: INK },
  value: { flexShrink: 1, fontSize: 16, fontWeight: '800', textAlign: 'right', color: INK },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<Stack.Navigator screenOptions={{ headerShown: false }}>
  <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'BookingApp' }} />
  <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: 'Chi tiết dịch vụ' }} />
  <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt lịch' }} />
  <Stack.Screen name="Confirmation" component={ConfirmationScreen} options={{ title: 'Xác nhận' }} />
</Stack.Navigator>
```

Truyền tham số giữa các màn hình:

```jsx
// ServiceDetailScreen.js
navigation.navigate('Booking', { serviceId: service.id });

// BookingScreen.js
navigation.navigate('Confirmation', { serviceId, date, time, customer: customer.trim() });

// ConfirmationScreen.js: quay lại để thay đổi, các lựa chọn vẫn còn
<Button label="Thay đổi lịch hẹn" light onPress={() => navigation.goBack()} />
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt07
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Đặt trọn một lịch từ chọn dịch vụ đến xác nhận
- Thiếu giờ hoặc tên thì báo lỗi, tên chỉ có dấu cách cũng không được nhận
- Giờ đã kín không bấm được
- Đổi sang ngày mà giờ đang chọn đã kín thì phải chọn lại giờ
- Bấm Thay đổi lịch hẹn thì ngày, giờ và tên vẫn còn, đổi xong thông tin được cập nhật
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
