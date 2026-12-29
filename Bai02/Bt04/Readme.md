# Bài 02 - Bt04: Ứng dụng nhiều màn hình

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [MultiScreenApp trên Expo Snack](https://snack.expo.dev/?name=MultiScreenApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-navigation%2Fbottom-tabs%40%5E7.24.0%2C%40react-navigation%2Fnative%40%5E7.5.5%2C%40react-navigation%2Fnative-stack%40%5E7.22.0%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1%2Creact-native-screens%40~4.31.0&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2FApp.js%22%7D%2C%22components%2FLanguageCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Fcomponents%2FLanguageCard.js%22%7D%2C%22data%2Flanguages.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Fdata%2Flanguages.js%22%7D%2C%22screens%2FDetailScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Fscreens%2FDetailScreen.js%22%7D%2C%22screens%2FHomeScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Fscreens%2FHomeScreen.js%22%7D%2C%22screens%2FListScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Fscreens%2FListScreen.js%22%7D%2C%22screens%2FProfileScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Fscreens%2FProfileScreen.js%22%7D%2C%22theme.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt04%2Ftheme.js%22%7D%7D)

Ứng dụng giới thiệu 8 ngôn ngữ lập trình. Tab Navigation chuyển giữa Trang chủ, Danh sách, Cá nhân. Stack Navigation mở màn hình chi tiết và quay lại.

## Giao diện

| HomeScreen | ListScreen | DetailScreen |
| --- | --- | --- |
| <img src="images/trang-chu.png" width="250"> | <img src="images/danh-sach.png" width="250"> | <img src="images/chi-tiet.png" width="250"> |

| ProfileScreen |
| --- |
| <img src="images/ca-nhan.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

Nền ứng dụng ở ảnh "Trước" được đổi sang trắng để đọc được chữ đen mặc định.

### HomeScreen

Trang chủ, có nút sang danh sách và ba ngôn ngữ mở nhanh. File: [screens/HomeScreen.js](screens/HomeScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/HomeScreen-truoc.png" width="270"> | <img src="images/HomeScreen-sau.png" width="270"> |

Tiêu đề lớn, nút chính nổi bật. `flexWrap: 'wrap'` cùng `flexBasis` xếp một ô rộng ở trên và hai ô nhỏ ở dưới.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 22, paddingBottom: 32 },
  title: { marginTop: 14, fontSize: 43, lineHeight: 49, fontWeight: '800', letterSpacing: -1.4, color: TEXT },
  intro: { marginTop: 14, fontSize: 17, lineHeight: 26, color: SOFT },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 64, marginTop: 24, paddingHorizontal: 24, borderRadius: 32, backgroundColor: LIME },
  buttonText: { fontSize: 18, fontWeight: '800', color: INK },
  pressed: { transform: [{ scale: 0.97 }] },
  heading: { marginTop: 32, marginBottom: 14, fontSize: 23, fontWeight: '800', color: TEXT },
  featured: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { flexGrow: 1, flexBasis: '45%', height: 132, justifyContent: 'space-between', padding: 18, borderRadius: 28 },
  tileWide: { flexBasis: '100%' },
  tileShort: { fontSize: 42, lineHeight: 48, fontWeight: '800', letterSpacing: -1, color: INK },
  tileName: { fontSize: 16, fontWeight: '600', color: INK },
});
```

### ListScreen

Danh sách dùng `FlatList`, bấm một dòng để xem chi tiết. File: [screens/ListScreen.js](screens/ListScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ListScreen-truoc.png" width="270"> | <img src="images/ListScreen-sau.png" width="270"> |

`gap` tách các dòng, `maxWidth` giữ danh sách không quá rộng trên máy tính bảng.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: 10, padding: 18, paddingBottom: 32 },
  title: { marginTop: 10, marginBottom: 8, marginLeft: 4, fontSize: 38, fontWeight: '800', letterSpacing: -1, color: TEXT },
});
```

### LanguageCard

Một dòng trong danh sách, nhận `language` và `onPress` qua props. File: [components/LanguageCard.js](components/LanguageCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/LanguageCard-truoc.png" width="270"> | <img src="images/LanguageCard-sau.png" width="270"> |

Ký hiệu, nội dung và mũi tên chuyển từ cột dọc thành một hàng, có nền và góc bo.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 15, padding: 14, borderRadius: 24, backgroundColor: SURFACE },
  pressed: { transform: [{ scale: 0.98 }], opacity: 0.8 },
  logo: { width: 62, height: 62, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  short: { fontSize: 21, fontWeight: '800', color: INK },
  body: { flex: 1 },
  name: { fontSize: 19, fontWeight: '700', color: TEXT },
  use: { marginTop: 3, fontSize: 14.5, lineHeight: 20, color: SOFT },
});
```

### DetailScreen

Chi tiết của mục đã chọn, có nút Quay lại. File: [screens/DetailScreen.js](screens/DetailScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/DetailScreen-truoc.png" width="270"> | <img src="images/DetailScreen-sau.png" width="270"> |

Màu nền lấy theo ngôn ngữ. Tên to, đoạn mã nằm trong khung tối, từng dòng thông tin có đường kẻ ngăn cách.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center' },
  frame: { flex: 1, width: '100%', maxWidth: 560, paddingHorizontal: 22 },
  back: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 8, height: 48, marginTop: 12, paddingLeft: 14, paddingRight: 20, borderRadius: 24, backgroundColor: 'rgba(255, 255, 255, 0.5)' },
  backText: { fontSize: 16, fontWeight: '700', color: INK },
  pressed: { opacity: 0.6 },
  content: { paddingTop: 26, paddingBottom: 36 },
  name: { fontSize: 54, lineHeight: 62, fontWeight: '800', letterSpacing: -2, color: INK },
  about: { marginTop: 14, fontSize: 18, lineHeight: 28, color: INK },
  code: { marginTop: 24, marginBottom: 12, padding: 20, borderRadius: 24, backgroundColor: INK },
  codeText: { fontFamily: 'monospace', fontSize: 16, lineHeight: 24, color: TEXT },
  info: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(18, 21, 28, 0.25)' },
  label: { fontSize: 14, color: INK },
  value: { marginTop: 3, fontSize: 19, lineHeight: 26, fontWeight: '700', color: INK },
});
```

### ProfileScreen

Thông tin sinh viên. File: [screens/ProfileScreen.js](screens/ProfileScreen.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProfileScreen-truoc.png" width="270"> | <img src="images/ProfileScreen-sau.png" width="270"> |

Mỗi dòng có nhãn bên trái và giá trị bên phải nhờ `justifyContent: 'space-between'`.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 22 },
  avatar: { width: 112, height: 112, marginTop: 22, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: LIME },
  initial: { fontSize: 54, fontWeight: '800', color: INK },
  name: { marginTop: 20, fontSize: 36, lineHeight: 43, fontWeight: '800', letterSpacing: -1, color: TEXT },
  box: { marginTop: 24, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 26, backgroundColor: SURFACE },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 15 },
  label: { fontSize: 16, color: SOFT },
  value: { flexShrink: 1, fontSize: 16, fontWeight: '700', color: TEXT },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<Stack.Navigator screenOptions={{ headerShown: false }}>
  <Stack.Screen name="Tabs" component={Tabs} options={{ title: 'MultiScreenApp' }} />
  <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
</Stack.Navigator>
```

Mở chi tiết và quay lại:

```jsx
// ListScreen.js: truyền mã sang màn hình chi tiết
navigation.navigate('Detail', { id: item.id });

// DetailScreen.js: nhận mã, tìm dữ liệu rồi quay lại
const language = languages.find((item) => item.id === route.params.id);
navigation.goBack();
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt04
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Mở đủ 8 ngôn ngữ từ danh sách, mỗi trang hiện đúng người tạo
- Nút Quay lại về đúng danh sách
- Mở chi tiết từ trang chủ và chuyển qua lại ba tab
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
