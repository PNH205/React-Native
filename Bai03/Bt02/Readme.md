# Bài 03 - Bt02: Sao chép và dán văn bản

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [ClipboardApp trên Expo Snack](https://snack.expo.dev/?name=ClipboardApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-clipboard%40~58.0.4%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt02%2FApp.js%22%7D%2C%22components%2FActionBar.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt02%2Fcomponents%2FActionBar.js%22%7D%2C%22components%2FNotice.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt02%2Fcomponents%2FNotice.js%22%7D%2C%22components%2FPastedCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt02%2Fcomponents%2FPastedCard.js%22%7D%2C%22components%2FTextEditor.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt02%2Fcomponents%2FTextEditor.js%22%7D%7D)

Nhập văn bản, sao chép vào Clipboard, dán nội dung từ Clipboard và xóa. Số ký tự cập nhật khi gõ. Sau khi sao chép, bàn phím tự ẩn.

API sử dụng: Clipboard, Keyboard.

## Giao diện

| Mở ứng dụng | Sao chép khi chưa nhập | Đã sao chép |
| --- | --- | --- |
| <img src="images/man-hinh.png" width="250"> | <img src="images/chua-nhap.png" width="250"> | <img src="images/sao-chep.png" width="250"> |

| Dán nội dung từ ứng dụng khác |
| --- |
| <img src="images/dan.png" width="250"> |

Khung xem web của Expo Snack chặn việc đọc Clipboard nên nút Dán báo không được phép. Bấm biểu tượng mở cửa sổ mới bên phải nút Web thì dán được.

## Các dòng code dùng API

Sao chép, ẩn bàn phím và kiểm tra nội dung, trong [App.js](App.js):

```jsx
const copy = async () => {
  if (!text.trim()) {
    setNotice({ text: 'Bạn chưa nhập nội dung để sao chép.', error: true });
    return;
  }
  Keyboard.dismiss(); // ẩn bàn phím để thấy thông báo
  try {
    await Clipboard.setStringAsync(text);
    setNotice({ text: 'Đã sao chép vào Clipboard.' });
  } catch {
    setNotice({ text: 'Thiết bị không cho phép sao chép.', error: true });
  }
};
```

Dán từ Clipboard, trong [App.js](App.js):

```jsx
const paste = async () => {
  Keyboard.dismiss();
  try {
    const value = await Clipboard.getStringAsync();
    setPasted(value);
    setNotice(value ? { text: 'Đã dán từ Clipboard.' } : { text: 'Clipboard đang trống.', error: true });
  } catch {
    setNotice({ text: 'Thiết bị không cho phép đọc Clipboard.', error: true });
  }
};
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### TextEditor

Ô nhập văn bản và số ký tự. File: [components/TextEditor.js](components/TextEditor.js)

| Trước | Sau |
| --- | --- |
| <img src="images/TextEditor-truoc.png" width="270"> | <img src="images/TextEditor-sau.png" width="270"> |

Ba lớp nền tạo hình tờ giấy trên bìa kẹp, kẹp dùng `position: 'absolute'` để nằm đè lên mép trên. Số ký tự sang bên phải nhờ `textAlign`.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  board: { marginTop: 14, padding: 14, paddingTop: 30, borderRadius: 34, backgroundColor: '#B5652F' },
  clip: { position: 'absolute', zIndex: 1, top: -14, alignSelf: 'center', width: 130, height: 44, borderRadius: 14, backgroundColor: '#1B2A3A' },
  paper: { minHeight: 236, padding: 18, borderRadius: 22, backgroundColor: '#FFFFFF' },
  input: { flex: 1, minHeight: 160, outlineWidth: 0, outlineStyle: 'solid', fontSize: 19, lineHeight: 28, textAlignVertical: 'top', color: '#1B2A3A' },
  count: { marginTop: 10, fontSize: 17, fontWeight: '800', textAlign: 'right', color: '#1B2A3A' },
});
```

### ActionBar

Ba nút Sao chép, Dán, Xóa. File: [components/ActionBar.js](components/ActionBar.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ActionBar-truoc.png" width="270"> | <img src="images/ActionBar-sau.png" width="270"> |

Ba nút từ cột dọc thành một hàng. `flex: 1.5` làm nút Sao chép rộng hơn hai nút còn lại.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, height: 84, alignItems: 'center', justifyContent: 'center', gap: 5, borderRadius: 26, backgroundColor: '#FFFFFF' },
  copy: { flex: 1.5, backgroundColor: '#FFD166' },
  pressed: { transform: [{ scale: 0.95 }] },
  label: { fontSize: 16, fontWeight: '800', color: '#1B2A3A' },
});
```

### Notice

Dòng báo kết quả, nhận `text` và `error`. File: [components/Notice.js](components/Notice.js)

| Trước | Sau |
| --- | --- |
| <img src="images/Notice-truoc.png" width="270"> | <img src="images/Notice-sau.png" width="270"> |

Thành công có nền xanh, lỗi có nền đỏ. Khi chưa có style, biểu tượng trắng nằm trên nền trắng nên không thấy.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 18, paddingVertical: 14, borderRadius: 24, backgroundColor: '#17603D' },
  error: { backgroundColor: '#B3261E' },
  text: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '600', color: '#FFFFFF' },
});
```

### PastedCard

Nội dung vừa dán, có nút đưa vào ô nhập. File: [components/PastedCard.js](components/PastedCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/PastedCard-truoc.png" width="270"> | <img src="images/PastedCard-sau.png" width="270"> |

Khung có nền xanh và khoảng đệm, nút tối nằm bên trái nhờ `alignSelf: 'flex-start'`.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { padding: 22, borderRadius: 30, backgroundColor: '#A9D8F2' },
  title: { fontSize: 20, fontWeight: '800', color: '#1B2A3A' },
  text: { marginTop: 8, fontSize: 18, lineHeight: 27, color: '#1B2A3A' },
  empty: { marginTop: 8, fontSize: 16, lineHeight: 24, color: '#2F4558' },
  button: { alignSelf: 'flex-start', height: 48, justifyContent: 'center', marginTop: 16, paddingHorizontal: 20, borderRadius: 24, backgroundColor: '#1B2A3A' },
  label: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt02
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Chưa nhập hoặc chỉ nhập khoảng trắng thì không sao chép, có thông báo
- Nội dung trong Clipboard đúng với nội dung đã nhập
- Ô nhập mất focus sau khi sao chép
- Đếm đúng 27 ký tự khi có biểu tượng cảm xúc
- Dán được nội dung sao chép từ nơi khác, báo khi Clipboard trống
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
