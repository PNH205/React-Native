# Bài 02 - Bt08: Khám phá địa điểm du lịch

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [TravellingApp trên Expo Snack](https://snack.expo.dev/?name=TravellingApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-navigation%2Fbottom-tabs%40%5E7.24.0%2C%40react-navigation%2Fdrawer%40%5E7.0.0%2C%40react-navigation%2Fnative%40%5E7.5.5%2C%40react-navigation%2Fnative-stack%40%5E7.22.0%2Cexpo-status-bar%40~58.0.6%2Creact-native-gesture-handler%40~3.3.0%2Creact-native-reanimated%404.7.1%2Creact-native-safe-area-context%40~5.11.1%2Creact-native-screens%40~4.31.0%2Creact-native-worklets%400.13.3&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2FApp.js%22%7D%2C%22components%2FCategoryList.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FCategoryList.js%22%7D%2C%22components%2FDestinationCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FDestinationCard.js%22%7D%2C%22components%2FFavoriteCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FFavoriteCard.js%22%7D%2C%22components%2FHeartButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FHeartButton.js%22%7D%2C%22components%2FPage.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FPage.js%22%7D%2C%22components%2FProfileInfo.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FProfileInfo.js%22%7D%2C%22components%2FTravelHeader.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fcomponents%2FTravelHeader.js%22%7D%2C%22data%2FAppState.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fdata%2FAppState.js%22%7D%2C%22data%2Fdestinations.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fdata%2Fdestinations.js%22%7D%2C%22screens%2FDetailScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fscreens%2FDetailScreen.js%22%7D%2C%22screens%2FDrawerScreens.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fscreens%2FDrawerScreens.js%22%7D%2C%22screens%2FFavoritesScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fscreens%2FFavoritesScreen.js%22%7D%2C%22screens%2FHomeScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fscreens%2FHomeScreen.js%22%7D%2C%22screens%2FProfileScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Fscreens%2FProfileScreen.js%22%7D%2C%22theme.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt08%2Ftheme.js%22%7D%7D)

Giới thiệu 8 địa điểm du lịch ở Việt Nam, kết hợp ba kiểu điều hướng: Stack ở ngoài cùng, Drawer ở giữa và Tab ở trong. Tên tỉnh, thành theo địa giới từ ngày 1/7/2025. Hình được vẽ riêng cho bài và tải từ GitHub nên cần có mạng.

## Giao diện

| Trang chủ | Chi tiết, mở bằng Stack | Menu, mở bằng Drawer |
| --- | --- | --- |
| <img src="images/trang-chu.png" width="250"> | <img src="images/chi-tiet.png" width="250"> | <img src="images/menu.png" width="250"> |

| Yêu thích | Cá nhân | Cài đặt |
| --- | --- | --- |
| <img src="images/yeu-thich.png" width="250"> | <img src="images/ca-nhan.png" width="250"> | <img src="images/cai-dat.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### TravelHeader

Tiêu đề và nút mở menu, dùng ở mọi màn hình chính. File: [components/TravelHeader.js](components/TravelHeader.js)

| Trước | Sau |
| --- | --- |
| <img src="images/TravelHeader-truoc.png" width="270"> | <img src="images/TravelHeader-sau.png" width="270"> |

Nút menu và tiêu đề nằm trên một hàng, tiêu đề to và đậm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, width: '100%', maxWidth: 600, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 10, backgroundColor: PAGE },
  title: { flex: 1, fontSize: 30, lineHeight: 38, fontWeight: '800', letterSpacing: -0.9, color: INK },
  menu: { width: 48, height: 48, marginLeft: -10, alignItems: 'center', justifyContent: 'center' },
});
```

### CategoryList

Hàng chọn loại địa điểm, dùng `FlatList` ngang. File: [components/CategoryList.js](components/CategoryList.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CategoryList-truoc.png" width="270"> | <img src="images/CategoryList-sau.png" width="270"> |

Các chữ dính liền được tách thành từng nút. Loại đang chọn có nền xanh đậm.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  list: { flexGrow: 0, marginHorizontal: -20 },
  row: { gap: 8, paddingHorizontal: 20 },
  item: { height: 46, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 16, backgroundColor: FOAM },
  selected: { backgroundColor: TEAL },
  text: { fontSize: 15.5, fontWeight: '600', color: INK },
  selectedText: { color: '#FFFFFF' },
});
```

### DestinationCard

Một địa điểm trên trang chủ. File: [components/DestinationCard.js](components/DestinationCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/DestinationCard-truoc.png" width="270"> | <img src="images/DestinationCard-sau.png" width="270"> |

Hình phủ hết chiều ngang, nút trái tim nằm đè lên góc hình nhờ `position: 'absolute'`. Hình tải từ mạng không tự có kích thước nên ảnh "Trước" không thấy hình.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
  image: { width: '100%', height: 220, borderRadius: 32 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 10, marginTop: 12 },
  name: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: INK },
  place: { fontSize: 16, color: INK },
  season: { marginTop: 2, fontSize: 15, color: SOFT },
  heart: { position: 'absolute', top: 14, right: 14 },
});
```

### FavoriteCard

Một địa điểm trong danh sách yêu thích. File: [components/FavoriteCard.js](components/FavoriteCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/FavoriteCard-truoc.png" width="270"> | <img src="images/FavoriteCard-sau.png" width="270"> |

Hình nhỏ, tên và nút trái tim nằm trên một hàng, có nền và góc bo.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, paddingRight: 14, borderRadius: 28, backgroundColor: FOAM },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  image: { width: 98, height: 86, borderRadius: 20 },
  texts: { flex: 1 },
  name: { fontSize: 18, lineHeight: 24, fontWeight: '800', color: INK },
  place: { marginTop: 2, fontSize: 15, color: SOFT },
});
```

### ProfileInfo

Thông tin cá nhân, nhận `name` và `rows` qua props. File: [components/ProfileInfo.js](components/ProfileInfo.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProfileInfo-truoc.png" width="270"> | <img src="images/ProfileInfo-sau.png" width="270"> |

Chữ cái đại diện nằm trong hình tròn. Mỗi dòng có nhãn bên trái và giá trị bên phải.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { padding: 26, borderRadius: 36, backgroundColor: TEAL },
  avatar: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center', backgroundColor: SUN },
  initial: { fontSize: 42, fontWeight: '800', color: INK },
  name: { marginTop: 18, marginBottom: 14, fontSize: 32, lineHeight: 39, fontWeight: '800', letterSpacing: -0.9, color: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 14, paddingVertical: 9 },
  label: { fontSize: 16, color: '#D2EBEA' },
  value: { flexShrink: 1, fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<Stack.Navigator screenOptions={{ headerShown: false }}>
  <Stack.Screen name="Menu" component={Menu} options={{ title: 'TravellingApp' }} />
  <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết địa điểm' }} />
</Stack.Navigator>
```

Drawer chứa Tab, Tab chứa ba màn hình chính:

```jsx
<Drawer.Screen name="Khám phá" component={Tabs} />
<Drawer.Screen name="Giới thiệu" component={AboutScreen} />
<Drawer.Screen name="Cài đặt" component={SettingsScreen} />
<Drawer.Screen name="Liên hệ" component={ContactScreen} />

<Tab.Screen name="Trang chủ" component={HomeScreen} />
<Tab.Screen name="Yêu thích" component={FavoritesScreen} />
<Tab.Screen name="Cá nhân" component={ProfileScreen} />
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt08
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Đủ 8 địa điểm, tất cả hình đều tải được, lọc theo loại đúng số lượng
- Mở chi tiết từ thẻ và từ banner, quay lại đúng trang chủ
- Thêm hai địa điểm yêu thích thì tab Yêu thích và Cá nhân cập nhật theo
- Mở được Giới thiệu, Cài đặt, Liên hệ từ menu
- Hai mục trong Cài đặt có tác dụng thật: ẩn thời điểm đẹp và xóa danh sách yêu thích
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
