# Bài 02 - Bt03: Danh sách sản phẩm có thể tái sử dụng

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [ProductApp trên Expo Snack](https://snack.expo.dev/?name=ProductApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2FApp.js%22%7D%2C%22assets%2Fbac-xiu.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fbac-xiu.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fbac-xiu.png%22%7D%2C%22assets%2Fca-phe-den-da.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fca-phe-den-da.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fca-phe-den-da.png%22%7D%2C%22assets%2Fca-phe-sua-da.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fca-phe-sua-da.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fca-phe-sua-da.png%22%7D%2C%22assets%2Fmatcha-da-xay.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fmatcha-da-xay.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fmatcha-da-xay.png%22%7D%2C%22assets%2Ftra-chanh-bac-ha.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Ftra-chanh-bac-ha.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Ftra-chanh-bac-ha.png%22%7D%2C%22assets%2Ftra-dao-cam-sa.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Ftra-dao-cam-sa.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Ftra-dao-cam-sa.png%22%7D%2C%22assets%2Ftra-vai-hoa-hong.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Ftra-vai-hoa-hong.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Ftra-vai-hoa-hong.png%22%7D%2C%22assets%2Fviet-quat-da-xay.png%22%3A%7B%22type%22%3A%22ASSET%22%2C%22contents%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fviet-quat-da-xay.png%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fassets%2Fviet-quat-da-xay.png%22%7D%2C%22components%2FCategoryBar.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fcomponents%2FCategoryBar.js%22%7D%2C%22components%2FHeader.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fcomponents%2FHeader.js%22%7D%2C%22components%2FProductCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fcomponents%2FProductCard.js%22%7D%2C%22data%2Fproducts.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt03%2Fdata%2Fproducts.js%22%7D%7D)

Cửa hàng đồ uống với 8 sản phẩm, mỗi sản phẩm có tên, hình, giá và mô tả. Có thể lọc theo loại và bấm dấu cộng để chọn món. Hình được vẽ riêng cho bài, tên món và giá là dữ liệu mẫu.

## Giao diện

| Danh sách sản phẩm | Đã chọn 3 món | Lọc loại Trà |
| --- | --- | --- |
| <img src="images/man-hinh.png" width="250"> | <img src="images/chon-mon.png" width="250"> | <img src="images/loc-tra.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### Header

Tiêu đề và số món đã chọn. File: [components/Header.js](components/Header.js)

| Trước | Sau |
| --- | --- |
| <img src="images/Header-truoc.png" width="270"> | <img src="images/Header-sau.png" width="270"> |

Tiêu đề to và đậm, giỏ hàng sang bên phải và có nền hồng.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 16, paddingBottom: 18 },
  titles: { flex: 1 },
  title: { fontSize: 30, lineHeight: 37, fontWeight: '800', letterSpacing: -0.7, color: '#22181C' },
  subtitle: { marginTop: 4, fontSize: 15, color: '#665A5F' },
  bag: { flexDirection: 'row', alignItems: 'center', gap: 7, height: 48, paddingHorizontal: 16, borderRadius: 24, backgroundColor: '#FFC9D3' },
  count: { fontSize: 17, fontWeight: '800', color: '#22181C' },
});
```

### CategoryBar

Hàng chọn loại đồ uống, cuộn ngang được. File: [components/CategoryBar.js](components/CategoryBar.js)

| Trước | Sau |
| --- | --- |
| <img src="images/CategoryBar-truoc.png" width="270"> | <img src="images/CategoryBar-sau.png" width="270"> |

Các chữ dính liền được tách thành từng nút nhờ `gap` và `paddingHorizontal`. Loại đang chọn có nền đỏ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  bar: { flexGrow: 0, marginHorizontal: -20 },
  row: { gap: 8, paddingHorizontal: 20 },
  item: { height: 44, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 22, backgroundColor: '#F3EEF0' },
  itemActive: { backgroundColor: '#D62F4B' },
  text: { fontSize: 15, fontWeight: '600', color: '#22181C' },
  textActive: { color: '#FFFFFF' },
});
```

### ProductCard

Thẻ sản phẩm, nhận `name`, `image`, `price`, `description`, `color`, `quantity`, `onAdd` qua props. File: [components/ProductCard.js](components/ProductCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProductCard-truoc.png" width="270"> | <img src="images/ProductCard-sau.png" width="270"> |

Khi chưa có style, hình hiện theo kích thước gốc nên tràn khỏi thẻ. `width: '100%'`, `height: 158` và `resizeMode="contain"` thu hình vừa khung. Giá và nút thêm nằm hai đầu một hàng nhờ `justifyContent: 'space-between'`.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flex: 1 },
  picture: { height: 176, borderRadius: 28, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' },
  image: { width: '100%', height: 158 },
  name: { marginTop: 12, fontSize: 17, lineHeight: 22, fontWeight: '700', color: '#22181C' },
  description: { flex: 1, marginTop: 4, fontSize: 14, lineHeight: 20, color: '#665A5F' },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  price: { fontSize: 17, fontWeight: '800', color: '#22181C' },
  add: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#22181C' },
  added: { backgroundColor: '#D62F4B' },
  quantity: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
  pressed: { transform: [{ scale: 0.9 }] },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<FlatList
  style={styles.list}
  data={visible}
  numColumns={2}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.content}
  showsVerticalScrollIndicator={false}
  ListHeaderComponent={
    <View style={styles.header}>
      <Header count={count} />
      <CategoryBar categories={CATEGORIES} value={category} onChange={setCategory} />
    </View>
  }
  renderItem={({ item }) => (
    <View style={styles.cell}>
      <ProductCard
        name={item.name}
        image={item.image}
        price={item.price}
        description={item.description}
        color={item.color}
        quantity={quantities[item.id]}
        onAdd={() => add(item.id)}
      />
    </View>
  )}
/>
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt03
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Đủ 8 sản phẩm, tất cả hình đều tải được
- Thêm 3 món thì giỏ hiện 3
- Lọc Trà còn 3 sản phẩm, thẻ lẻ cuối vẫn bằng các thẻ khác
- Bỏ lọc thì số món đã chọn vẫn giữ
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
