# Bài 04 - Bt01: Ứng dụng cài đặt cá nhân

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [SettingsApp trên Expo Snack](https://snack.expo.dev/?name=SettingsApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-native-async-storage%2Fasync-storage%402.2.0%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2FApp.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FGreeting.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FGreeting.js%22%7D%2C%22components%2FLook.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FLook.js%22%7D%2C%22components%2FOptionPicker.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FOptionPicker.js%22%7D%2C%22components%2FSwitchRow.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FSwitchRow.js%22%7D%2C%22components%2FTextField.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FTextField.js%22%7D%2C%22components%2FThemePicker.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fcomponents%2FThemePicker.js%22%7D%2C%22data%2Fsettings.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fdata%2Fsettings.js%22%7D%2C%22data%2Fstorage.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fdata%2Fstorage.js%22%7D%2C%22data%2Ftexts.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fdata%2Ftexts.js%22%7D%2C%22hooks%2FuseSettings.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt01%2Fhooks%2FuseSettings.js%22%7D%7D)

Cài đặt họ tên, email, ngôn ngữ, cỡ chữ, giao diện sáng hoặc tối và thông báo. Mỗi thay đổi có tác dụng ngay trên màn hình và được lưu lại, mở lại ứng dụng thì vẫn giữ nguyên. Có nút khôi phục mặc định, hỏi trước khi thực hiện. Mục thông báo chỉ lưu lựa chọn bật hoặc tắt, ứng dụng chưa gửi thông báo.

Thư viện: `@react-native-async-storage/async-storage`.

## Giao diện

| Cài đặt mặc định | Email chưa đúng | Đã nhập thông tin |
| --- | --- | --- |
| <img src="images/mac-dinh.png" width="250"> | <img src="images/bao-loi-email.png" width="250"> | <img src="images/da-nhap.png" width="250"> |

| Giao diện tối, chữ lớn | Tiếng Anh | Mở lại ứng dụng, cài đặt vẫn còn |
| --- | --- | --- |
| <img src="images/toi-chu-lon.png" width="250"> | <img src="images/tieng-anh.png" width="250"> | <img src="images/mo-lai.png" width="250"> |

| Hỏi trước khi đặt lại |
| --- |
| <img src="images/xac-nhan-dat-lai.png" width="250"> |

Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web. Ảnh trong bài chụp từ bản web. Email trong ảnh là địa chỉ mẫu.

## Các dòng code chính

Đọc khi mở ứng dụng, lưu sau mỗi thay đổi, trong [hooks/useSettings.js](hooks/useSettings.js):

```jsx
useEffect(() => {
  load(KEY, DEFAULTS).then((saved) => show(clean(saved)));
}, []);

const run = (task) => task.then(() => setFailed(false)).catch(() => setFailed(true));

const update = (part) => {
  const next = { ...latest.current, ...part };
  show(next);
  run(save(KEY, next)); // lưu toàn bộ cấu hình
};

const reset = () => {
  show(DEFAULTS);
  run(remove(KEY));
};
```

Hộp thoại trước khi đặt lại, trong [App.js](App.js):

```jsx
const askReset = () =>
  showDialog(t.resetTitle, t.resetMessage, [
    { text: t.cancel, style: 'cancel' },
    { text: t.confirm, style: 'destructive', onPress: reset },
  ]);
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới. Màu và cỡ chữ của ứng dụng này đổi theo cài đặt nên được truyền trực tiếp vào component, vì vậy ảnh "Trước" vẫn có màu.

### Greeting

Lời chào, đổi ngay theo họ tên, ngôn ngữ, cỡ chữ và màu. File: [components/Greeting.js](components/Greeting.js)

| Trước | Sau |
| --- | --- |
| <img src="images/Greeting-truoc.png" width="270"> | <img src="images/Greeting-sau.png" width="270"> |

Khung cao tối thiểu 190, chữ nằm sát đáy nhờ `justifyContent: 'flex-end'`, có góc bo và khoảng đệm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { minHeight: 190, justifyContent: 'flex-end', padding: 26, borderRadius: 40 },
  email: { marginTop: 4 },
});
```

### TextField

Ô nhập gồm nhãn, ô nhập và lỗi nếu có. File: [components/TextField.js](components/TextField.js)

| Trước | Sau | Sau, khi có lỗi |
| --- | --- | --- |
| <img src="images/TextField-truoc.png" width="270"> | <img src="images/TextField-sau.png" width="270"> | <img src="images/TextField-loi-sau.png" width="270"> |

Ô nhập cao 50, có đường kẻ dưới và chữ đậm. Khi có lỗi, đường kẻ chuyển sang đỏ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  field: { gap: 4 },
  input: { minHeight: 50, borderBottomWidth: 2, outlineWidth: 0, outlineStyle: 'solid', fontWeight: '700' },
});
```

### ThemePicker

Hai ô xem trước giao diện sáng và tối. File: [components/ThemePicker.js](components/ThemePicker.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ThemePicker-truoc.png" width="270"> | <img src="images/ThemePicker-sau.png" width="270"> |

Hai ô từ cột dọc thành một hàng bằng nhau nhờ `flexDirection: 'row'` và `flex: 1`. Ô đang chọn có viền xanh.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  tile: { flex: 1, minHeight: 132, justifyContent: 'space-between', padding: 20, borderWidth: 4, borderRadius: 34 },
});
```

### OptionPicker

Chọn một trong nhiều mục, dùng cho ngôn ngữ và cỡ chữ. File: [components/OptionPicker.js](components/OptionPicker.js)

| Trước | Sau |
| --- | --- |
| <img src="images/OptionPicker-truoc.png" width="270"> | <img src="images/OptionPicker-sau.png" width="270"> |

Các mục nằm ngang trong một khung bo tròn, mục đang chọn có nền đậm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { gap: 8 },
  row: { flexDirection: 'row', padding: 5, borderRadius: 24 },
  item: { flex: 1, minHeight: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
});
```

### SwitchRow

Tùy chọn thông báo dùng `Switch`. File: [components/SwitchRow.js](components/SwitchRow.js)

| Trước | Sau |
| --- | --- |
| <img src="images/SwitchRow-truoc.png" width="270"> | <img src="images/SwitchRow-sau.png" width="270"> |

`flex: 1` ở phần chữ đẩy nút gạt sang mép phải.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  texts: { flex: 1 },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai04/Bt01
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Đổi họ tên, email, ngôn ngữ, cỡ chữ, giao diện và thông báo rồi tải lại trang: tất cả vẫn giữ nguyên
- Hủy bỏ thì cài đặt còn, Khôi phục thì về mặc định và tải lại vẫn là mặc định
- Email sai dạng thì báo lỗi
- Dữ liệu lưu bị hỏng hoặc có giá trị lạ thì dùng giá trị mặc định, ứng dụng không lỗi
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
