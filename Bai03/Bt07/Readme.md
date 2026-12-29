# Bài 03 - Bt07: Nhật ký hành trình GPS

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [GPSApp trên Expo Snack](https://snack.expo.dev/?name=GPSApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-native-async-storage%2Fasync-storage%402.2.0%2Cexpo-clipboard%40~58.0.4%2Cexpo-location%40~58.0.24%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1%2Creact-native-svg%4015.16.0%2Cexpo-task-manager%40~58.0.17&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2FApp.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FButton.js%22%7D%2C%22components%2FJourneyCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FJourneyCard.js%22%7D%2C%22components%2FPermissionDenied.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FPermissionDenied.js%22%7D%2C%22components%2FPositionCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FPositionCard.js%22%7D%2C%22components%2FRouteMap.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FRouteMap.js%22%7D%2C%22components%2FTripPanel.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fcomponents%2FTripPanel.js%22%7D%2C%22data%2Fformat.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fdata%2Fformat.js%22%7D%2C%22data%2Fgeo.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fdata%2Fgeo.js%22%7D%2C%22data%2Fstorage.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fdata%2Fstorage.js%22%7D%2C%22hooks%2FuseLocation.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt07%2Fhooks%2FuseLocation.js%22%7D%7D)

Hiển thị tọa độ, sai số và thời gian ghi nhận. Khi bắt đầu hành trình, ứng dụng theo dõi vị trí, vẽ đường đi và cộng quãng đường. Hành trình kết thúc được lưu trên thiết bị và có thể sao chép để chia sẻ.

API sử dụng: expo-location, AsyncStorage, AppState, Clipboard, Alert.

## Giao diện

| Từ chối quyền vị trí | Vị trí hiện tại | Đang ghi hành trình |
| --- | --- | --- |
| <img src="images/tu-choi-quyen.png" width="250"> | <img src="images/vi-tri.png" width="250"> | <img src="images/dang-di.png" width="250"> |

| Hỏi trước khi kết thúc | Hành trình đã lưu |
| --- | --- |
| <img src="images/xac-nhan-ket-thuc.png" width="250"> | <img src="images/lich-su.png" width="250"> |

Ảnh trong bài dùng tọa độ giả lập trên trình duyệt, không phải chuyến đi thật. Ứng dụng chỉ theo dõi khi đang mở, xuống nền thì tạm dừng và nối tiếp khi quay lại. Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web. Ảnh trong bài chụp từ bản web. Khung xem web của Expo Snack không cấp quyền Clipboard nên sao chép hoặc dán ở đó có thể bị từ chối. Hãy thử trên điện thoại hoặc chạy trên máy.

## Các dòng code dùng API

Theo dõi vị trí, dừng khi xuống nền, trong [hooks/useLocation.js](hooks/useLocation.js):

```jsx
let sub = null;
let stopped = false;
Location.watchPositionAsync({ accuracy: Location.Accuracy.High, timeInterval: 2000, distanceInterval: 3 }, ({ coords, timestamp }) => {
  if (stopped) return;
  const point = { latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy ?? 0, time: timestamp };
  setError('');
  setPosition(point);
  callback.current(point);
})
  .then((result) => {
    if (stopped) result.remove();
    else sub = result;
  })
  .catch(() => setError('Chưa lấy được vị trí. Hãy bật định vị trên thiết bị.'));
return () => {
  stopped = true;
  sub?.remove();
};
```

Tính quãng đường, bỏ tọa độ sai số lớn, trong [data/geo.js](data/geo.js):

```jsx
export const distance = (a, b) => {
  const dLat = rad(b.latitude - a.latitude);
  const dLng = rad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
};

const MAX_ERROR = 100; // bỏ tọa độ sai số lớn hơn 100 m
const MIN_STEP = 3; // bỏ dao động nhỏ khi đứng yên

// Thêm một tọa độ vào hành trình và cộng dồn quãng đường
export const addPoint = (trip, point) => {
  if (point.accuracy > MAX_ERROR) return trip;
  const last = trip.points[trip.points.length - 1];
  if (!last) return { ...trip, points: [point] };
  const step = distance(last, point);
  if (step < MIN_STEP) return trip;
  return { ...trip, points: [...trip.points, point], meters: trip.meters + step };
};
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### PositionCard

Tọa độ, sai số và thời gian ghi nhận. File: [components/PositionCard.js](components/PositionCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/PositionCard-truoc.png" width="270"> | <img src="images/PositionCard-sau.png" width="270"> |

Tọa độ là dòng to nhất, hai dòng còn lại nhỏ và nhạt hơn.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { padding: 22, borderRadius: 30, backgroundColor: '#FFFFFF' },
  label: { fontSize: 16, color: '#47573B' },
  coordinate: { marginTop: 4, fontSize: 27, lineHeight: 35, fontWeight: '800', letterSpacing: -0.6, fontVariant: ['tabular-nums'], color: '#17260F' },
  detail: { marginTop: 4, fontSize: 15.5, lineHeight: 22, color: '#47573B' },
});
```

### TripPanel

Hành trình đang ghi. File: [components/TripPanel.js](components/TripPanel.js)

| Trước | Sau |
| --- | --- |
| <img src="images/TripPanel-truoc.png" width="270"> | <img src="images/TripPanel-sau.png" width="270"> |

Quãng đường và thời gian nằm hai bên một hàng. `tabular-nums` giữ các chữ số bằng nhau để số không nhảy khi đồng hồ chạy. Chữ trắng trên nút chỉ đọc được khi nút có nền tối.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  panel: { gap: 16, padding: 16, borderRadius: 40, backgroundColor: '#B5D486' },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 16, paddingHorizontal: 8 },
  label: { fontSize: 16, color: '#17260F' },
  number: { fontSize: 32, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9, fontVariant: ['tabular-nums'], color: '#17260F' },
});
```

### RouteMap

Đường đi vẽ từ các tọa độ, thu phóng vừa khung. File: [components/RouteMap.js](components/RouteMap.js)

| Trước | Sau |
| --- | --- |
| <img src="images/RouteMap-truoc.png" width="270"> | <img src="images/RouteMap-sau.png" width="270"> |

Khung có chiều cao cố định, nền xanh nhạt và góc bo. Điểm trắng là nơi bắt đầu, điểm tối là vị trí cuối.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  map: { height: 200, borderRadius: 28, overflow: 'hidden', backgroundColor: '#CFE3AE' },
});
```

### JourneyCard

Một hành trình đã lưu, có nút sao chép và xóa. File: [components/JourneyCard.js](components/JourneyCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/JourneyCard-truoc.png" width="270"> | <img src="images/JourneyCard-sau.png" width="270"> |

Đường đi ở trên, thông tin và hai nút tròn trên một hàng ở dưới.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { gap: 14, padding: 14, borderRadius: 38, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, paddingBottom: 4 },
  texts: { flex: 1 },
  distance: { fontSize: 27, lineHeight: 34, fontWeight: '800', letterSpacing: -0.6, color: '#17260F' },
  detail: { fontSize: 15, lineHeight: 21, color: '#47573B' },
  button: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E7F0D8' },
});
```

### PermissionDenied

Hướng dẫn khi chưa có quyền vị trí. File: [components/PermissionDenied.js](components/PermissionDenied.js)

| Trước | Sau |
| --- | --- |
| <img src="images/PermissionDenied-truoc.png" width="270"> | <img src="images/PermissionDenied-sau.png" width="270"> |

Nền cam nhạt khác các khung còn lại, tiêu đề lớn. Trên điện thoại có thêm nút Mở Cài đặt.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { gap: 14, padding: 26, borderRadius: 40, backgroundColor: '#FFC7AE' },
  title: { fontSize: 33, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9, color: '#17260F' },
  text: { fontSize: 17, lineHeight: 26, color: '#17260F' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt07
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Từ chối quyền thì có hướng dẫn, cấp quyền rồi thử lại thì chạy được
- Quãng đường khớp với tổng tính riêng, lệch dưới 6 m
- Bỏ qua tọa độ sai số 500 m và dao động nhỏ khi đứng yên
- Xuống nền thì dừng theo dõi, quay lại thì tiếp tục
- Tải lại trang vẫn còn lịch sử, sao chép đúng nội dung
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
