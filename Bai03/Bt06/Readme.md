# Bài 03 - Bt06: Quản lý ghi chú không cần mạng

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [OfflineNoteApp trên Expo Snack](https://snack.expo.dev/?name=OfflineNoteApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-native-async-storage%2Fasync-storage%402.2.0%2Cexpo-clipboard%40~58.0.4%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2FApp.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FCategoryPicker.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fcomponents%2FCategoryPicker.js%22%7D%2C%22components%2FNoteRow.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fcomponents%2FNoteRow.js%22%7D%2C%22components%2FSearchBox.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fcomponents%2FSearchBox.js%22%7D%2C%22data%2Fnotes.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fdata%2Fnotes.js%22%7D%2C%22data%2Fstorage.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fdata%2Fstorage.js%22%7D%2C%22screens%2FEditorScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fscreens%2FEditorScreen.js%22%7D%2C%22screens%2FListScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt06%2Fscreens%2FListScreen.js%22%7D%7D)

Thêm, sửa, xóa, tìm kiếm và phân loại ghi chú. Vuốt trái để xóa, vuốt phải để đánh dấu quan trọng. Nội dung đang soạn được lưu khi ứng dụng xuống nền và khôi phục khi mở lại. Tìm kiếm không cần gõ dấu.

API sử dụng: AsyncStorage, AppState, Clipboard, Keyboard, PanResponder, Alert.

## Giao diện

| Danh sách ghi chú | Vuốt phải | Vuốt trái |
| --- | --- | --- |
| <img src="images/danh-sach.png" width="250"> | <img src="images/vuot-phai.png" width="250"> | <img src="images/vuot-trai.png" width="250"> |

| Hỏi trước khi xóa | Tìm "on tap" | Soạn và dán nội dung |
| --- | --- | --- |
| <img src="images/xac-nhan-xoa.png" width="250"> | <img src="images/tim-kiem.png" width="250"> | <img src="images/soan-ghi-chu.png" width="250"> |

| Mở lại, còn nội dung đang soạn |
| --- |
| <img src="images/khoi-phuc.png" width="250"> |

Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web. Ảnh trong bài chụp từ bản web. Các ghi chú trong ảnh là nội dung mẫu. Khung xem web của Expo Snack chặn việc đọc Clipboard nên nút Dán báo không được phép. Bấm biểu tượng mở cửa sổ mới bên phải nút Web thì dán được.

## Các dòng code dùng API

Xử lý vuốt bằng PanResponder, trong [components/NoteRow.js](components/NoteRow.js):

```jsx
pan.current = PanResponder.create({
  // Chỉ nhận khi kéo ngang rõ ràng, để danh sách vẫn cuộn dọc được
  onMoveShouldSetPanResponderCapture: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy) * 2,
  onPanResponderGrant: () => {
    swiping.current = true;
  },
  onPanResponderTerminationRequest: () => false,
  onPanResponderMove: (_, g) => x.setValue(Math.max(-150, Math.min(150, g.dx))),
  onPanResponderRelease: (_, g) => {
    back();
    if (g.dx < -LIMIT) actions.current.onDelete();
    else if (g.dx > LIMIT) actions.current.onToggle();
  },
  onPanResponderTerminate: back,
});
```

Lưu nội dung đang soạn khi xuống nền, trong [screens/EditorScreen.js](screens/EditorScreen.js):

```jsx
useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state !== 'active' && !same(latest.current, original)) save(DRAFT_KEY, latest.current).catch(() => {});
  });
  return () => sub.remove();
}, [original]);
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### NoteRow

Một ghi chú, nhận thao tác vuốt. File: [components/NoteRow.js](components/NoteRow.js)

| Trước | Sau |
| --- | --- |
| <img src="images/NoteRow-truoc.png" width="270"> | <img src="images/NoteRow-sau.png" width="270"> |

Màu nền theo loại ghi chú. Hai lớp Quan trọng và Xóa dùng `position: 'absolute'` nên nằm dưới ghi chú và lộ ra khi vuốt.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { overflow: 'hidden', backgroundColor: '#FFFFFF' },
  behind: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, justifyContent: 'center', gap: 4, paddingHorizontal: 14 },
  star: { alignItems: 'flex-start', backgroundColor: '#1A1A1A' },
  trash: { alignItems: 'flex-end', backgroundColor: '#C62828' },
  behindText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
  web: { touchAction: 'pan-y', userSelect: 'none' },
  note: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 104, paddingHorizontal: 22, paddingVertical: 18 },
  texts: { flex: 1 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#1A1A1A' },
  content: { marginTop: 4, fontSize: 16, lineHeight: 23, color: '#1A1A1A' },
});
```

### SearchBox

Ô tìm kiếm. File: [components/SearchBox.js](components/SearchBox.js)

| Trước | Sau |
| --- | --- |
| <img src="images/SearchBox-truoc.png" width="270"> | <img src="images/SearchBox-sau.png" width="270"> |

Biểu tượng và ô nhập trên một hàng, nền xám, hai đầu tròn.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, marginHorizontal: 20, paddingHorizontal: 18, borderRadius: 27, backgroundColor: '#EFEFEF' },
  input: { flex: 1, height: '100%', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#1A1A1A' },
});
```

### CategoryPicker

Chọn loại ghi chú, dùng ở cả danh sách và màn hình soạn. File: [components/CategoryPicker.js](components/CategoryPicker.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CategoryPicker-truoc.png" width="270"> | <img src="images/CategoryPicker-sau.png" width="270"> |

Các mục có viền và khoảng cách, cuộn ngang được. Mục đang chọn có màu của loại đó. Ở ảnh "Trước", nền mục Tất cả được đổi sang xám để đọc được chữ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: 8, paddingHorizontal: 20 },
  item: { height: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 22, borderWidth: 2, borderColor: '#D9D9D9' },
  text: { fontSize: 15.5, fontWeight: '700', color: '#1A1A1A' },
  light: { color: '#FFFFFF' },
});
```

### EditorScreen

Màn hình soạn ghi chú. File: [screens/EditorScreen.js](screens/EditorScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/EditorScreen-truoc.png" width="270"> | <img src="images/EditorScreen-sau.png" width="270"> |

Các nút lên một hàng, tiêu đề to và đậm. `flex: 1` cho phần viết chiếm hết chỗ trống, hàng chọn loại nằm sát đáy.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  screen: { flex: 1 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 12, paddingVertical: 10 },
  space: { flex: 1 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  save: { height: 48, justifyContent: 'center', marginLeft: 6, paddingHorizontal: 24, borderRadius: 24, backgroundColor: '#1A1A1A' },
  pressed: { opacity: 0.7 },
  saveText: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
  message: { marginHorizontal: 20, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 18, overflow: 'hidden', fontSize: 15.5, fontWeight: '600', color: '#1A1A1A', backgroundColor: 'rgba(255, 255, 255, 0.6)' },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 10, paddingBottom: 20 },
  input: { outlineWidth: 0, outlineStyle: 'solid', color: '#1A1A1A' },
  title: { minHeight: 56, marginBottom: 8, overflow: 'hidden', fieldSizing: 'content', fontSize: 32, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9 },
  text: { flex: 1, minHeight: 220, fontSize: 19, lineHeight: 29, textAlignVertical: 'top' },
  categories: { paddingVertical: 12, backgroundColor: '#FFFFFF' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt06
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Vuốt phải thì ghi chú có sao và lên đầu, vuốt trái thì hỏi trước khi xóa
- Vuốt ngắn không làm gì, vuốt không mở nhầm ghi chú
- Gõ "on tap" tìm ra "Ôn tập", lọc đúng theo loại
- Đang soạn thì xuống nền và tải lại trang: nội dung được khôi phục, lưu không tạo bản trùng
- Tải lại trang vẫn còn ghi chú và dấu quan trọng
- Sao chép, dán đúng nội dung
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
