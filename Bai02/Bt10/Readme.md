# Bài 02 - Bt10: Giỏ hàng mini với Redux

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [ShoppingApp trên Expo Snack](https://snack.expo.dev/?name=ShoppingApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-navigation%2Fnative%40%5E7.5.5%2C%40react-navigation%2Fnative-stack%40%5E7.22.0%2C%40reduxjs%2Ftoolkit%40%5E2.0.0%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1%2Creact-native-screens%40~4.31.0%2Creact-redux%40%5E9.0.0%2C%40types%2Freact%40~19.2.0%2Credux%40%5E5.0.0&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2FApp.js%22%7D%2C%22components%2FButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FButton.js%22%7D%2C%22components%2FCartBadge.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FCartBadge.js%22%7D%2C%22components%2FCartItem.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FCartItem.js%22%7D%2C%22components%2FCartSummary.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FCartSummary.js%22%7D%2C%22components%2FProductCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FProductCard.js%22%7D%2C%22components%2FProductDetail.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FProductDetail.js%22%7D%2C%22components%2FTopBar.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fcomponents%2FTopBar.js%22%7D%2C%22data%2Fproducts.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fdata%2Fproducts.js%22%7D%2C%22screens%2FCartScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fscreens%2FCartScreen.js%22%7D%2C%22screens%2FCheckoutScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fscreens%2FCheckoutScreen.js%22%7D%2C%22screens%2FDetailScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fscreens%2FDetailScreen.js%22%7D%2C%22screens%2FProductListScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fscreens%2FProductListScreen.js%22%7D%2C%22store%2FcartSlice.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fstore%2FcartSlice.js%22%7D%2C%22store%2Findex.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Fstore%2Findex.js%22%7D%2C%22theme.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt10%2Ftheme.js%22%7D%7D)

Cửa hàng cây cảnh với 8 sản phẩm. Giỏ hàng lưu trong Redux Toolkit nên giữ nguyên khi chuyển màn hình. Thanh toán là giả lập. Tên và giá là dữ liệu mẫu, hình được vẽ riêng cho bài và tải từ GitHub nên cần có mạng.

## Giao diện

| Danh sách sản phẩm | Chi tiết sản phẩm | Giỏ hàng |
| --- | --- | --- |
| <img src="images/danh-sach.png" width="250"> | <img src="images/chi-tiet.png" width="250"> | <img src="images/gio-hang.png" width="250"> |

| Giỏ hàng trống | Thanh toán | Đặt hàng thành công |
| --- | --- | --- |
| <img src="images/gio-trong.png" width="250"> | <img src="images/thanh-toan.png" width="250"> | <img src="images/thanh-cong.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ProductCard

Một sản phẩm trong danh sách, có nút thêm vào giỏ. File: [components/ProductCard.js](components/ProductCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProductCard-truoc.png" width="270"> | <img src="images/ProductCard-sau.png" width="270"> |

Khung hình có hai góc trên bo lớn thành vòm. Nút thêm nằm ở góc dưới bên phải. Hình tải từ mạng không tự có kích thước nên ảnh "Trước" không thấy hình.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flex: 1 },
  pressed: { opacity: 0.7 },
  picture: { height: 210, alignItems: 'center', justifyContent: 'flex-end', borderTopLeftRadius: 90, borderTopRightRadius: 90, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
  image: { width: '92%', height: 176, marginBottom: 4 },
  name: { marginTop: 12, paddingRight: 56, fontSize: 17, lineHeight: 22, fontWeight: '700', color: INK },
  price: { marginTop: 2, paddingRight: 56, fontSize: 16, color: INK },
  add: { position: 'absolute', right: 0, bottom: 0, width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: FOREST },
  addPressed: { transform: [{ scale: 0.88 }] },
});
```

### ProductDetail

Nội dung trang chi tiết. File: [components/ProductDetail.js](components/ProductDetail.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProductDetail-truoc.png" width="270"> | <img src="images/ProductDetail-sau.png" width="270"> |

Hình lớn ở trên, tên và giá nổi bật. Cách chăm sóc nằm trong hai ô cạnh nhau.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { gap: 8 },
  image: { width: '100%', height: 310 },
  name: { fontSize: 40, lineHeight: 48, fontWeight: '800', letterSpacing: -1.3, color: INK },
  price: { fontSize: 23, fontWeight: '700', color: INK },
  description: { marginTop: 6, fontSize: 18, lineHeight: 27, color: INK },
  care: { flexDirection: 'row', gap: 12, marginTop: 14 },
  item: { flex: 1, padding: 18, borderRadius: 26, backgroundColor: 'rgba(255, 255, 255, 0.65)' },
  label: { marginTop: 10, fontSize: 14.5, color: INK },
  value: { marginTop: 2, fontSize: 16.5, lineHeight: 22, fontWeight: '700', color: INK },
});
```

### CartBadge

Biểu tượng giỏ hàng kèm số lượng, đọc thẳng từ Redux. File: [components/CartBadge.js](components/CartBadge.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CartBadge-truoc.png" width="80"> | <img src="images/CartBadge-sau.png" width="80"> |

Số lượng nằm đè lên góc biểu tượng nhờ `position: 'absolute'`. Ở ảnh "Trước", biểu tượng trắng nằm trên nền trắng nên không thấy.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  button: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: FOREST },
  badge: { position: 'absolute', top: -4, right: -4, minWidth: 26, height: 26, paddingHorizontal: 6, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: CORAL },
  count: { fontSize: 14, fontWeight: '800', color: INK },
});
```

### CartItem

Một dòng trong giỏ, có nút tăng, giảm và xóa. File: [components/CartItem.js](components/CartItem.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CartItem-truoc.png" width="270"> | <img src="images/CartItem-sau.png" width="270"> |

Các nút tăng giảm gom thành một nhóm có nền, thành tiền nằm bên phải.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14 },
  picture: { width: 96, height: 112, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 48, borderTopRightRadius: 48, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  image: { width: 88, height: 92 },
  body: { flex: 1, justifyContent: 'space-between' },
  top: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontSize: 18, lineHeight: 24, fontWeight: '700', color: INK },
  bottom: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  stepper: { flexDirection: 'row', alignItems: 'center', borderRadius: 22, backgroundColor: MINT },
  button: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  quantity: { minWidth: 24, fontSize: 17, fontWeight: '800', textAlign: 'center', color: INK },
  price: { fontSize: 17, fontWeight: '800', color: INK },
});
```

### CartSummary

Tổng số lượng và tổng tiền. File: [components/CartSummary.js](components/CartSummary.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CartSummary-truoc.png" width="270"> | <img src="images/CartSummary-sau.png" width="270"> |

Nền xanh đậm tách phần tổng khỏi danh sách, tổng tiền là chữ lớn nhất.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  box: { gap: 6, padding: 24, borderRadius: 34, backgroundColor: FOREST },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 12 },
  label: { fontSize: 16, color: '#D3E6DA' },
  value: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
  total: { fontSize: 29, lineHeight: 37, fontWeight: '800', letterSpacing: -0.6, color: '#FFFFFF' },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<Provider store={store}>
  <SafeAreaProvider>
    <StatusBar style="auto" />
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'ShoppingApp' }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết sản phẩm' }} />
        <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Giỏ hàng' }} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Thanh toán' }} />
      </Stack.Navigator>
    </NavigationContainer>
  </SafeAreaProvider>
</Provider>
```

Quản lý giỏ hàng trong [store/cartSlice.js](store/cartSlice.js):

```jsx
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    add(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (item) item.quantity += 1;
      else state.items.push({ id, quantity: 1 });
    },
    decrease(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    remove(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const selectCount = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotal = createSelector([selectItems], (items) => items.reduce((sum, i) => sum + i.price * i.quantity, 0));
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt10
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Số trên biểu tượng giỏ hàng đúng khi thêm từ danh sách và từ trang chi tiết
- Tăng, giảm, xóa thì tổng số lượng và tổng tiền tự tính lại
- Số lượng không giảm xuống dưới 1
- Rời trang thanh toán rồi quay lại, giỏ hàng vẫn còn
- Đặt hàng xong thì hiện thông báo thành công và giỏ hàng trống
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
