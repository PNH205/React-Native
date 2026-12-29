# Bài 03 - Bt04: Lưu hồ sơ cá nhân

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [ProfileApp trên Expo Snack](https://snack.expo.dev/?name=ProfileApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-native-async-storage%2Fasync-storage%402.2.0%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2FApp.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fcomponents%2FButton.js%22%7D%2C%22components%2FFormField.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fcomponents%2FFormField.js%22%7D%2C%22components%2FProfileCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fcomponents%2FProfileCard.js%22%7D%2C%22components%2FProfileForm.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fcomponents%2FProfileForm.js%22%7D%2C%22data%2Fstorage.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fdata%2Fstorage.js%22%7D%2C%22data%2Fvalidate.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt04%2Fdata%2Fvalidate.js%22%7D%7D)

Nhập mã sinh viên, họ tên, lớp, email, sở thích rồi lưu trên thiết bị. Mở lại ứng dụng thì hồ sơ tự hiện, có thể cập nhật hoặc xóa. Sở thích không bắt buộc. Email trong ảnh là địa chỉ mẫu.

API sử dụng: AsyncStorage, Alert.

## Giao diện

| Chưa có hồ sơ | Lưu khi chưa nhập | Đã nhập đủ |
| --- | --- | --- |
| <img src="images/form-trong.png" width="250"> | <img src="images/bao-loi.png" width="250"> | <img src="images/da-nhap.png" width="250"> |

| Hồ sơ đã lưu | Hỏi trước khi xóa |
| --- | --- |
| <img src="images/ho-so.png" width="250"> | <img src="images/xac-nhan-xoa.png" width="250"> |

Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web. Ảnh trong bài chụp từ bản web.

## Các dòng code dùng API

Lưu và đọc bằng AsyncStorage, trong [data/storage.js](data/storage.js):

```jsx
export const load = async (key, fallback) => {
  try {
    const text = await AsyncStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
};

export const save = (key, value) => AsyncStorage.setItem(key, JSON.stringify(value));
export const remove = (key) => AsyncStorage.removeItem(key);
```

Tự đọc khi mở ứng dụng, trong [App.js](App.js):

```jsx
useEffect(() => {
  load(KEY, null).then((saved) => {
    setProfile(saved);
    setLoading(false);
  });
}, []);
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ProfileForm

Form dùng cho cả tạo mới và cập nhật. File: [components/ProfileForm.js](components/ProfileForm.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProfileForm-truoc.png" width="270"> | <img src="images/ProfileForm-sau.png" width="270"> |

`gap: 16` tách các ô, tiêu đề to và đậm, các nút chia đều một hàng.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  form: { gap: 16 },
  title: { marginTop: 8, fontSize: 34, lineHeight: 41, fontWeight: '800', letterSpacing: -1, color: '#3B0F1E' },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 6 },
});
```

### FormField

Một ô nhập gồm nhãn, ô nhập và lỗi. File: [components/FormField.js](components/FormField.js)

| Trước | Sau |
| --- | --- |
| <img src="images/FormField-truoc.png" width="270"> | <img src="images/FormField-sau.png" width="270"> |

Ô nhập cao 56, nền trắng, góc bo. Khi có lỗi, viền và dòng báo lỗi chuyển sang đỏ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  label: { marginBottom: 7, fontSize: 16, fontWeight: '700', color: '#3B0F1E' },
  input: { minHeight: 56, paddingHorizontal: 18, borderRadius: 18, borderWidth: 2, borderColor: '#FFFFFF', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#3B0F1E', backgroundColor: '#FFFFFF' },
  tall: { minHeight: 92, paddingVertical: 14, textAlignVertical: 'top' },
  inputError: { borderColor: '#C4122F' },
  error: { marginTop: 6, fontSize: 15, fontWeight: '600', color: '#A30F27' },
});
```

### ProfileCard

Hồ sơ đã lưu, có nút Cập nhật và Xóa hồ sơ. File: [components/ProfileCard.js](components/ProfileCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProfileCard-truoc.png" width="270"> | <img src="images/ProfileCard-sau.png" width="270"> |

Phần trên nền đỏ đậm có chữ cái đầu của tên, phần dưới nền trắng có nhãn nhỏ và giá trị đậm. `overflow: 'hidden'` cắt cả hai phần theo góc bo.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  page: { gap: 18, paddingTop: 12 },
  card: { borderRadius: 38, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  top: { gap: 18, padding: 26, backgroundColor: '#8A1538' },
  photo: { width: 108, height: 128, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFB8C6' },
  initial: { fontSize: 60, fontWeight: '800', color: '#3B0F1E' },
  name: { fontSize: 36, lineHeight: 43, fontWeight: '800', letterSpacing: -1.1, color: '#FFFFFF' },
  rows: { gap: 16, padding: 26 },
  label: { fontSize: 15, color: '#75505C' },
  value: { marginTop: 2, fontSize: 19, lineHeight: 26, fontWeight: '700', color: '#3B0F1E' },
  buttons: { flexDirection: 'row', gap: 10 },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt04
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Báo lỗi ở đủ bốn ô bắt buộc, báo khi mã hoặc email sai dạng
- Tải lại trang vẫn còn hồ sơ
- Cập nhật sở thích thành công, bấm Hủy thì không đổi
- Hủy bỏ thì hồ sơ còn, Xóa rồi tải lại thì không còn
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
