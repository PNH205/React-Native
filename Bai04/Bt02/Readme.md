# Bài 04 - Bt02: Ứng dụng sổ tay cá nhân

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [NotebookApp trên Expo Snack](https://snack.expo.dev/?name=NotebookApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-file-system%40~58.0.18%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2FApp.js%22%7D%2C%22components%2FAppDialog.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fcomponents%2FAppDialog.js%22%7D%2C%22components%2FButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fcomponents%2FButton.js%22%7D%2C%22components%2FCategoryCounts.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fcomponents%2FCategoryCounts.js%22%7D%2C%22components%2FNoteCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fcomponents%2FNoteCard.js%22%7D%2C%22components%2FScreenTitle.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fcomponents%2FScreenTitle.js%22%7D%2C%22components%2FSearchBox.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fcomponents%2FSearchBox.js%22%7D%2C%22data%2FfileStore.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fdata%2FfileStore.js%22%7D%2C%22data%2FfileStore.web.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fdata%2FfileStore.web.js%22%7D%2C%22data%2Fnotes.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fdata%2Fnotes.js%22%7D%2C%22hooks%2FuseBack.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fhooks%2FuseBack.js%22%7D%2C%22hooks%2FuseNotebook.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fhooks%2FuseNotebook.js%22%7D%2C%22screens%2FDataScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fscreens%2FDataScreen.js%22%7D%2C%22screens%2FEditorScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fscreens%2FEditorScreen.js%22%7D%2C%22screens%2FListScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai04%2FBt02%2Fscreens%2FListScreen.js%22%7D%7D)

Thêm, sửa, xóa và tìm ghi chú. Mỗi ghi chú có mã, tiêu đề, nội dung, danh mục và ngày cập nhật. Danh sách được lưu trong tệp `notes.json`, bản sao lưu nằm trong `notes-backup.json`. Nếu tệp bị hỏng, ứng dụng giữ lại bản hỏng trong `notes-loi.json` rồi mở sổ tay trống để khôi phục.

Thư viện: `expo-file-system`.

## Giao diện

| Chưa có tệp notes.json | 10 ghi chú và số lượng theo danh mục | Tìm "dong tien" |
| --- | --- | --- |
| <img src="images/trong.png" width="250"> | <img src="images/danh-sach.png" width="250"> | <img src="images/tim-kiem.png" width="250"> |

| Sửa ghi chú | Đã sao lưu | Hỏi trước khi xóa toàn bộ |
| --- | --- | --- |
| <img src="images/sua.png" width="250"> | <img src="images/sao-luu.png" width="250"> | <img src="images/xac-nhan-xoa.png" width="250"> |

| Đã xóa hết | Khôi phục đủ 10 ghi chú | Tệp notes.json bị hỏng |
| --- | --- | --- |
| <img src="images/da-xoa-het.png" width="250"> | <img src="images/khoi-phuc.png" width="250"> | <img src="images/tep-hong.png" width="250"> |

`expo-file-system` chỉ chạy trên điện thoại. Khi mở bằng trình duyệt, [data/fileStore.web.js](data/fileStore.web.js) dùng `localStorage` thay cho tệp để xem thử giao diện. Ảnh trong bài chụp từ bản web, các ghi chú là nội dung mẫu. Trên điện thoại, hộp thoại là `Alert.alert` của hệ thống nên trông khác ảnh. React Native Web không hỗ trợ `Alert.alert`, vì vậy [components/AppDialog.js](components/AppDialog.js) hiện hộp thoại riêng khi chạy trên web.

## Các dòng code chính

Đọc và ghi tệp bằng expo-file-system, trong [data/fileStore.js](data/fileStore.js):

```jsx
const open = (name) => new File(Paths.document, name);

// Trả về null nếu tệp chưa tồn tại
const read = async (name) => {
  const file = open(name);
  return file.exists ? file.text() : null;
};

const write = async (name, text) => {
  const file = open(name);
  if (!file.exists) file.create();
  file.write(text);
};

const remove = async (name) => {
  const file = open(name);
  if (file.exists) file.delete();
};

export default { read, write, remove };
```

Tệp không tồn tại hoặc dữ liệu không hợp lệ, trong [hooks/useNotebook.js](hooks/useNotebook.js):

```jsx
const readNotes = async (name) => {
  const text = await files.read(name);
  if (text === null) return { status: 'missing', notes: [] };
  try {
    return { status: 'ok', ...parseNotes(text) };
  } catch {
    return { status: 'broken', notes: [], text };
  }
};
```

Sao lưu và khôi phục, trong [hooks/useNotebook.js](hooks/useNotebook.js):

```jsx
const makeBackup = async () => {
  try {
    await files.write(BACKUP, toText(notes));
    setBackup(await readNotes(BACKUP));
    setNotice(`Đã sao lưu ${notes.length} ghi chú.`);
  } catch {
    setNotice('Chưa sao lưu được.');
  }
};

const restore = async () => {
  const result = await readNotes(BACKUP).catch(() => ({ status: 'broken' }));
  if (result.status !== 'ok') setNotice(result.status === 'missing' ? 'Chưa có bản sao lưu.' : 'Bản sao lưu bị hỏng, dữ liệu hiện tại được giữ nguyên.');
  else if (await saveNotes(result.notes)) setNotice(`Đã khôi phục ${result.notes.length} ghi chú.`);
};
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới. Nền ứng dụng ở ảnh "Trước" được đổi sang trắng để đọc được chữ đen mặc định.

### ScreenTitle

Tiêu đề và các nút của màn hình. File: [components/ScreenTitle.js](components/ScreenTitle.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ScreenTitle-truoc.png" width="270"> | <img src="images/ScreenTitle-sau.png" width="270"> |

Tiêu đề to và đậm, các nút nằm cùng hàng ở bên phải. Biểu tượng trắng chỉ thấy khi có nền tối.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 62 },
  back: { width: 48, height: 48, justifyContent: 'center' },
  title: { flex: 1, fontSize: 34, lineHeight: 42, fontWeight: '800', letterSpacing: -1.1, color: '#FFFFFF' },
});
```

### CategoryCounts

Số ghi chú theo danh mục, nhấn để lọc. File: [components/CategoryCounts.js](components/CategoryCounts.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CategoryCounts-truoc.png" width="270"> | <img src="images/CategoryCounts-sau.png" width="270"> |

`flexWrap: 'wrap'` và `flexBasis: '45%'` xếp bốn ô thành hai hàng, con số to và đậm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { flexGrow: 1, flexBasis: '45%', flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 24 },
  dim: { opacity: 0.4 },
  count: { fontSize: 34, lineHeight: 42, fontWeight: '800', letterSpacing: -1, color: '#0D2B2A' },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: '#0D2B2A' },
});
```

### SearchBox

Ô tìm theo mã, tiêu đề hoặc nội dung. File: [components/SearchBox.js](components/SearchBox.js)

| Trước | Sau |
| --- | --- |
| <img src="images/SearchBox-truoc.png" width="270"> | <img src="images/SearchBox-sau.png" width="270"> |

Biểu tượng và ô nhập trên một hàng, nền trắng, hai đầu tròn.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, paddingHorizontal: 18, borderRadius: 27, backgroundColor: '#FFFFFF' },
  input: { flex: 1, height: '100%', outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: '#0D2B2A' },
});
```

### NoteCard

Một ghi chú trong `FlatList`. File: [components/NoteCard.js](components/NoteCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/NoteCard-truoc.png" width="270"> | <img src="images/NoteCard-sau.png" width="270"> |

`borderLeftWidth: 14` tạo dải màu của danh mục. Tiêu đề to hơn, nút xóa sang bên phải.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flexDirection: 'row', borderLeftWidth: 14, borderRadius: 24, backgroundColor: '#FFFFFF' },
  body: { flex: 1, paddingLeft: 16, paddingVertical: 16 },
  title: { fontSize: 20, lineHeight: 26, fontWeight: '800', letterSpacing: -0.3, color: '#0D2B2A' },
  content: { marginTop: 3, marginBottom: 7, fontSize: 16, lineHeight: 23, color: '#0D2B2A' },
  meta: { fontSize: 14, lineHeight: 20, color: '#4D6665' },
  delete: { width: 54, height: 54, alignItems: 'center', justifyContent: 'center' },
});
```

### EditorScreen

Màn hình thêm và sửa. Ảnh chụp phần giấy viết. File: [screens/EditorScreen.js](screens/EditorScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/EditorPaper-truoc.png" width="270"> | <img src="images/EditorPaper-sau.png" width="270"> |

Phần viết có nền trắng, góc bo. `flex: 1` cho ô nội dung chiếm hết chỗ trống.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  scroll: { flex: 1 },
  page: { flexGrow: 1, gap: 12, padding: 16 },
  error: { padding: 14, borderRadius: 20, overflow: 'hidden', fontSize: 16, fontWeight: '600', color: '#0D2B2A', backgroundColor: '#FFADAD' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  category: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 15, borderWidth: 2, borderColor: '#5E8E8B', borderRadius: 22 },
  categoryText: { fontSize: 15.5, fontWeight: '700', color: '#FFFFFF' },
  dark: { color: '#0D2B2A' },
  paper: { flex: 1, minHeight: 300, padding: 20, borderRadius: 30, backgroundColor: '#FFFFFF' },
  input: { outlineWidth: 0, outlineStyle: 'solid', color: '#0D2B2A' },
  title: { minHeight: 52, fontSize: 25, fontWeight: '800', letterSpacing: -0.5 },
  content: { flex: 1, minHeight: 200, fontSize: 18, lineHeight: 27, textAlignVertical: 'top' },
});
```

### DataScreen

Sao lưu, khôi phục và xóa toàn bộ. Ảnh chụp khung thông tin tệp. File: [screens/DataScreen.js](screens/DataScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/DataPanel-truoc.png" width="270"> | <img src="images/DataPanel-sau.png" width="270"> |

Khung có nền xanh, tên tệp to và đậm hơn mô tả, `gap: 22` tách hai tệp.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  scroll: { flex: 1 },
  page: { gap: 12, padding: 16 },
  notice: { padding: 16, borderRadius: 22, overflow: 'hidden', fontSize: 16, lineHeight: 23, fontWeight: '600', color: '#0D2B2A', backgroundColor: '#CDEB8B' },
  panel: { gap: 22, marginBottom: 8, padding: 24, borderRadius: 34, backgroundColor: '#1F5E5B' },
  file: { fontSize: 23, lineHeight: 30, fontWeight: '800', letterSpacing: -0.4, color: '#FFFFFF' },
  detail: { marginTop: 2, fontSize: 16, lineHeight: 23, color: '#D5EBE9' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai04/Bt02
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Tạo 10 ghi chú, sao lưu, xóa toàn bộ, tải lại trang, khôi phục: dữ liệu giống hệt lúc sao lưu
- Số lượng theo danh mục đúng sau khi thêm, sửa, xóa
- Tìm được theo mã và không cần gõ dấu
- Chưa có tệp thì sổ tay trống, tệp hỏng thì báo và giữ lại bản hỏng, khôi phục được sau đó
- Ghi chú sai định dạng bị bỏ qua, bản sao lưu hỏng thì không cho khôi phục
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Phần ghi tệp thật trên điện thoại chưa chạy thử, mới đối chiếu với kiểu dữ liệu của `expo-file-system` 58.
