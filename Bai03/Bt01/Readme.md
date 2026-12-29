# Bài 03 - Bt01: Xác nhận thao tác bằng Alert

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [AllertApp trên Expo Snack](https://snack.expo.dev/?name=AllertApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt01%2FApp.js%22%7D%2C%22components%2FActionButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt01%2Fcomponents%2FActionButton.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt01%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FResultPanel.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt01%2Fcomponents%2FResultPanel.js%22%7D%7D)

Ba nút Lưu thông tin, Xóa dữ liệu và Thoát. Lưu hiện thông báo thành công, Xóa và Thoát hỏi lại trước khi làm. Lựa chọn của người dùng hiện trên màn hình. Việc lưu và xóa là mô phỏng.

API sử dụng: Alert.

## Giao diện

| Mở ứng dụng | Bấm Lưu thông tin | Kết quả sau khi lưu |
| --- | --- | --- |
| <img src="images/man-hinh.png" width="250"> | <img src="images/luu-thanh-cong.png" width="250"> | <img src="images/ket-qua-luu.png" width="250"> |

| Bấm Xóa dữ liệu | Chọn Đồng ý | Bấm Thoát |
| --- | --- | --- |
| <img src="images/xac-nhan-xoa.png" width="250"> | <img src="images/ket-qua-xoa.png" width="250"> | <img src="images/xac-nhan-thoat.png" width="250"> |

| Đã kết thúc phiên |
| --- |
| <img src="images/da-thoat.png" width="250"> |

Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web. Ảnh trong bài chụp từ bản web.

## Các dòng code dùng API

Hỏi trước khi xóa và thoát, trong [App.js](App.js):

```jsx
const askDelete = () =>
  showDialog('Xóa dữ liệu?', 'Dữ liệu đã xóa không thể khôi phục.', yesNo(() => setResult('deleted'), () => setResult('kept')));
const askExit = () =>
  showDialog('Kết thúc phiên làm việc?', 'Bạn sẽ thoát khỏi phiên hiện tại.', yesNo(() => setResult('ended'), () => setResult('stayed')));
```

Gọi Alert của hệ thống, trong [components/AppDialog.js](components/AppDialog.js):

```jsx
export function showDialog(title, message, buttons = [{ text: 'Đóng' }]) {
  if (Platform.OS === 'web') openOnWeb?.({ title, message, buttons });
  else Alert.alert(title, message, buttons);
}
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ResultPanel

Kết quả lựa chọn gần nhất, nhận `icon`, `title`, `detail`, `color` qua props. File: [components/ResultPanel.js](components/ResultPanel.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ResultPanel-truoc.png" width="270"> | <img src="images/ResultPanel-sau.png" width="270"> |

`flex: 1` cho khung chiếm phần màn hình còn trống. `justifyContent: 'space-between'` đẩy biểu tượng lên trên và chữ xuống dưới. Màu nền có sẵn ở cả hai ảnh vì được truyền qua props.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  panel: { flex: 1, minHeight: 250, justifyContent: 'space-between', padding: 26, borderRadius: 40 },
  title: { fontSize: 35, lineHeight: 42, fontWeight: '800', letterSpacing: -1, color: '#231A2E' },
  detail: { marginTop: 8, fontSize: 17, lineHeight: 25, color: '#231A2E' },
});
```

### ActionButton

Nút thao tác, dùng lại cho cả bốn nút. File: [components/ActionButton.js](components/ActionButton.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ActionButton-truoc.png" width="270"> | <img src="images/ActionButton-sau.png" width="270"> |

`flexDirection: 'row'` đưa biểu tượng và chữ lên cùng hàng. Nút cao 68, có góc bo và thu nhỏ khi nhấn.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', gap: 14, height: 68, paddingHorizontal: 24, borderRadius: 24 },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 19, fontWeight: '800', color: '#231A2E' },
});
```

### AppDialog

Hộp thoại dùng khi chạy trên web. File: [components/AppDialog.js](components/AppDialog.js)

| Trước | Sau |
| --- | --- |
| <img src="images/AppDialog-truoc.png" width="270"> | <img src="images/AppDialog-sau.png" width="270"> |

Nền tối phủ toàn màn hình, hộp trắng nằm giữa. Hai nút chia đều một hàng, nút xóa có nền đỏ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  box: { width: '100%', maxWidth: 380, padding: 24, borderRadius: 30, backgroundColor: '#FFFFFF' },
  title: { fontSize: 23, lineHeight: 30, fontWeight: '800', color: '#161616' },
  message: { marginTop: 8, fontSize: 16.5, lineHeight: 25, color: '#484848' },
  row: { flexDirection: 'row', gap: 10, marginTop: 22 },
  button: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, borderRadius: 26, backgroundColor: '#161616' },
  cancel: { backgroundColor: '#ECECEC' },
  danger: { backgroundColor: '#C62828' },
  label: { fontSize: 16.5, fontWeight: '700', color: '#FFFFFF' },
  dark: { color: '#161616' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt01
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Lưu hiện thông báo thành công và cập nhật kết quả
- Hộp thoại xóa có đúng hai lựa chọn Hủy bỏ và Đồng ý
- Hủy bỏ thì dữ liệu được giữ lại, Đồng ý thì báo đã xóa
- Đồng ý thoát thì phiên kết thúc và bắt đầu lại được
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
