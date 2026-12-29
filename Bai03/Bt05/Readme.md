# Bài 03 - Bt05: Giám sát trạng thái thiết bị

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [DeviceStateApp trên Expo Snack](https://snack.expo.dev/?name=DeviceStateApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2C%40react-native-community%2Fnetinfo%4012.0.1%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt05%2FApp.js%22%7D%2C%22components%2FAppStateCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt05%2Fcomponents%2FAppStateCard.js%22%7D%2C%22components%2FEventHistory.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt05%2Fcomponents%2FEventHistory.js%22%7D%2C%22components%2FNetworkCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt05%2Fcomponents%2FNetworkCard.js%22%7D%2C%22components%2Ftime.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt05%2Fcomponents%2Ftime.js%22%7D%2C%22hooks%2FuseDeviceState.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai03%2FBt05%2Fhooks%2FuseDeviceState.js%22%7D%7D)

Theo dõi ứng dụng đang hoạt động hay chạy nền, có mạng hay mất mạng và loại kết nối. Thẻ mạng màu xanh khi có mạng, màu đỏ khi mất. Năm sự kiện gần nhất được ghi kèm thời gian.

API sử dụng: AppState, NetInfo.

## Giao diện

| Có mạng | Mất mạng | Năm sự kiện gần nhất |
| --- | --- | --- |
| <img src="images/co-mang.png" width="250"> | <img src="images/mat-mang.png" width="250"> | <img src="images/lich-su.png" width="250"> |

Trình duyệt trên máy tính không cho biết loại mạng nên ảnh ghi "Không xác định". Khi kiểm thử với loại mạng giả lập, ứng dụng hiện đúng Wi-Fi, Mạng di động và Mạng dây. Việc mất mạng và chuyển nền trong ảnh cũng được giả lập trên trình duyệt.

## Các dòng code dùng API

Đăng ký và hủy listener, trong [hooks/useDeviceState.js](hooks/useDeviceState.js):

```jsx
const appSub = AppState.addEventListener('change', (next) => {
  setAppState(next);
  const now = new Date();
  if (next === 'background' && !wasBackground) {
    wasBackground = true;
    setTimes((old) => ({ ...old, background: now }));
    log('background', now);
  }
  // iOS có trạng thái inactive ở giữa, chỉ tính khi thực sự từ background trở lại
  if (next === 'active' && wasBackground) {
    wasBackground = false;
    setTimes((old) => ({ ...old, foreground: now }));
    log('foreground', now);
  }
});

const stopNetwork = NetInfo.addEventListener(({ isConnected, type }) => {
  if (isConnected === null) return;
  setNetwork({ online: isConnected, type });
  // Lần đầu chỉ là trạng thái hiện tại, chưa phải thay đổi
  if (lastOnline !== null && lastOnline !== isConnected) log(isConnected ? 'online' : 'offline', new Date());
  lastOnline = isConnected;
});

// Hủy cả hai listener khi component bị unmount
return () => {
  appSub.remove();
  stopNetwork();
};
```

Chỉ giữ năm sự kiện, trong [hooks/useDeviceState.js](hooks/useDeviceState.js):

```jsx
const log = (type, at) => {
  id += 1;
  const event = { id, type, at };
  setEvents((old) => [event, ...old].slice(0, LIMIT));
};
```

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### NetworkCard

Trạng thái mạng và loại kết nối. File: [components/NetworkCard.js](components/NetworkCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/NetworkCard-truoc.png" width="270"> | <img src="images/NetworkCard-sau.png" width="270"> |

Nền chọn theo trạng thái: `online` màu xanh, `offline` màu đỏ. Biểu tượng trắng chỉ thấy khi có nền màu.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { minHeight: 300, justifyContent: 'space-between', padding: 28, borderRadius: 44, backgroundColor: '#4A5560' },
  online: { backgroundColor: '#0B7A43' },
  offline: { backgroundColor: '#C3202F' },
  title: { fontSize: 40, lineHeight: 47, fontWeight: '800', letterSpacing: -1.3, color: '#FFFFFF' },
  type: { marginTop: 8, fontSize: 18, color: '#FFFFFF' },
});
```

### AppStateCard

Trạng thái ứng dụng, thời điểm xuống nền và quay lại. File: [components/AppStateCard.js](components/AppStateCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/AppStateCard-truoc.png" width="270"> | <img src="images/AppStateCard-sau.png" width="270"> |

Nhãn bên trái, giá trị bên phải nhờ `justifyContent: 'space-between'`.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { gap: 14, padding: 24, borderRadius: 34, backgroundColor: '#E6EBEF' },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 12 },
  label: { fontSize: 17, color: '#3F4B55' },
  value: { fontSize: 17, fontWeight: '800', fontVariant: ['tabular-nums'], color: '#12191F' },
});
```

### EventHistory

Năm sự kiện gần nhất, mới nhất ở trên. File: [components/EventHistory.js](components/EventHistory.js)

| Trước | Sau |
| --- | --- |
| <img src="images/EventHistory-truoc.png" width="270"> | <img src="images/EventHistory-sau.png" width="270"> |

Mỗi sự kiện từ ba dòng thành một hàng. `flex: 1` ở phần chữ đẩy thời gian sang phải, biểu tượng nằm trong hình tròn.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  list: { gap: 14, paddingHorizontal: 8 },
  title: { marginTop: 10, fontSize: 24, fontWeight: '800', letterSpacing: -0.5, color: '#12191F' },
  empty: { fontSize: 16.5, lineHeight: 25, color: '#3F4B55' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  icon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, fontSize: 17, fontWeight: '600', color: '#12191F' },
  time: { fontSize: 16, fontVariant: ['tabular-nums'], color: '#3F4B55' },
});
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai03/Bt05
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Mất mạng thì thẻ chuyển đỏ, có lại thì chuyển xanh, cả hai được ghi vào lịch sử
- Chuyển nền và quay lại đều ghi đúng thời điểm
- Có hơn năm sự kiện thì chỉ giữ năm sự kiện mới nhất
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Chưa thử trên điện thoại thật.
