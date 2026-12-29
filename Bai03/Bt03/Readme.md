# Bài 03 - Bt03: Giao diện thích ứng với kích thước màn hình

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [ScreenApp trên Expo Snack](https://snack.expo.dev/?name=ScreenApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt03%2FApp.js%22%7D%2C%22components%2FProductCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt03%2Fcomponents%2FProductCard.js%22%7D%2C%22components%2FScreenInfo.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt03%2Fcomponents%2FScreenInfo.js%22%7D%2C%22data%2Fproducts.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt03%2Fdata%2Fproducts.js%22%7D%7D)

Hiển thị chiều rộng, chiều cao và hướng màn hình. Sáu sản phẩm xếp 1 cột khi bề rộng dưới 600, 2 cột từ 600 và 3 cột từ 900. Xoay máy hoặc đổi kích thước cửa sổ thì giao diện tự cập nhật. Tên và giá là dữ liệu mẫu, hình vẽ riêng cho bài và tải từ GitHub nên cần có mạng.

API sử dụng: useWindowDimensions.

## Giao diện

| Điện thoại dọc, 1 cột | Điện thoại ngang, 2 cột |
| --- | --- |
| <img src="images/dien-thoai-doc.png" width="250"> | <img src="images/dien-thoai-ngang.png" width="420"> |

| Máy tính bảng dọc, 2 cột | Màn hình rộng, 3 cột |
| --- | --- |
| <img src="images/may-tinh-bang.png" width="300"> | <img src="images/man-hinh-rong.png" width="420"> |

## Các dòng code dùng API

Chọn số cột, trong [App.js](App.js):

```jsx
const columnsFor = (width) => {
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
};
```

Đọc kích thước màn hình, trong [App.js](App.js):

```jsx
const { width, height } = useWindowDimensions();
const columns = columnsFor(width);
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ScreenInfo

Kích thước, hướng màn hình và hình thu nhỏ đúng tỉ lệ. File: [components/ScreenInfo.js](components/ScreenInfo.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ScreenInfo-truoc.png" width="270"> | <img src="images/ScreenInfo-sau.png" width="270"> |

Nền tối làm nổi con số kích thước. Hình thu nhỏ có viền nên hiện ra, chiều rộng và cao của nó tính theo màn hình thật.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  panel: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 24, borderRadius: 34, backgroundColor: '#161616' },
  texts: { flex: 1 },
  label: { fontSize: 16, color: '#D0D0D0' },
  size: { marginVertical: 2, fontSize: 37, lineHeight: 46, fontWeight: '800', letterSpacing: -1.2, color: '#FFFFFF' },
  mode: { fontSize: 17, fontWeight: '700', color: '#7CF5C4' },
  space: { width: 96, height: 96, alignItems: 'center', justifyContent: 'center' },
  device: { borderRadius: 9, borderWidth: 4, borderColor: '#7CF5C4' },
});
```

### ProductCard

Thẻ sản phẩm. `horizontal` cho biết danh sách đang có một cột. File: [components/ProductCard.js](components/ProductCard.js)

| Trước | Sau | Sau, nhiều cột |
| --- | --- | --- |
| <img src="images/ProductCard-truoc.png" width="270"> | <img src="images/ProductCard-sau.png" width="270"> | <img src="images/ProductCard-doc-sau.png" width="270"> |

Hình tải từ mạng không tự có kích thước nên chưa có style thì không hiện. Khi có một cột, hình nằm bên trái chữ. Khi có nhiều cột, hình nằm trên chữ.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flex: 1, padding: 18, borderRadius: 32 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  small: { width: 104, height: 104 },
  large: { width: '100%', height: 170, marginBottom: 14 },
  body: { flex: 1 },
  name: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#161616' },
  unit: { fontSize: 15, color: '#3F3F3F' },
  price: { marginTop: 8, fontSize: 19, fontWeight: '800', color: '#161616' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt03
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge:

- Đúng số cột tại các bề rộng 390, 599, 600, 768, 844, 899, 900 và 1280
- Đổi kích thước cửa sổ thì con số, hướng và số cột cập nhật mà không cần tải lại
- Luôn đủ sáu thẻ, sáu hình đều tải được
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
