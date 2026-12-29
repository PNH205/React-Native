# Bài 02 - Bt05: Giao diện có hiệu ứng động

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [AnimateApp trên Expo Snack](https://snack.expo.dev/?name=AnimateApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt05%2FApp.js%22%7D%2C%22components%2FActionButton.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt05%2Fcomponents%2FActionButton.js%22%7D%2C%22components%2FAnimatedMessage.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt05%2Fcomponents%2FAnimatedMessage.js%22%7D%2C%22components%2FGoalTabs.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt05%2Fcomponents%2FGoalTabs.js%22%7D%2C%22components%2FProgressCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt05%2Fcomponents%2FProgressCard.js%22%7D%2C%22components%2FuseReducedMotion.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt05%2Fcomponents%2FuseReducedMotion.js%22%7D%7D)

Theo dõi ba mục tiêu trong ngày: đọc sách, chạy bộ, học từ vựng. Bấm Bắt đầu, sau đó bấm mỗi khi xong một lượt. Thẻ đầy dần và thông báo hiện ra, đủ số lượt thì báo hoàn thành.

## Giao diện

| Chưa bắt đầu | Vừa bấm Bắt đầu | Đang chuyển động |
| --- | --- | --- |
| <img src="images/01-chua-bat-dau.png" width="250"> | <img src="images/02-bat-dau.png" width="250"> | <img src="images/03-dang-chuyen-dong.png" width="250"> |

| Xong một lượt | Mục tiêu khác | Hoàn thành |
| --- | --- | --- |
| <img src="images/04-xong-mot-luot.png" width="250"> | <img src="images/05-muc-tieu-khac.png" width="250"> | <img src="images/06-hoan-thanh.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### ProgressCard

Thẻ tiến độ. Con số nảy lên và màu dâng dần sau mỗi lượt. File: [components/ProgressCard.js](components/ProgressCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProgressCard-truoc.png" width="270"> | <img src="images/ProgressCard-sau.png" width="270"> |

Phần màu dùng `position: 'absolute'` và `bottom: 0` nên dâng lên từ đáy thẻ, `overflow: 'hidden'` cắt nó theo góc bo. Con số lớn thành điểm nhìn chính.

Các dòng tạo hiệu ứng:

```jsx
Animated.timing(fill, { toValue: target, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: false }).start();
```

Các dòng style:

```jsx
const styles = StyleSheet.create({
  card: { flex: 1, minHeight: 300, justifyContent: 'space-between', padding: 26, borderRadius: 40, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  fill: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  name: { fontSize: 27, lineHeight: 34, fontWeight: '800', letterSpacing: -0.5, color: '#1D1B2E' },
  number: { alignSelf: 'flex-start', fontSize: 132, lineHeight: 144, fontWeight: '800', letterSpacing: -6, color: '#1D1B2E', transformOrigin: 'left bottom' },
  total: { fontSize: 20, fontWeight: '600', color: '#1D1B2E' },
});
```

### AnimatedMessage

Thông báo trượt lên, phóng to và rõ dần. File: [components/AnimatedMessage.js](components/AnimatedMessage.js)

| Trước | Sau |
| --- | --- |
| <img src="images/AnimatedMessage-truoc.png" width="270"> | <img src="images/AnimatedMessage-sau.png" width="270"> |

Biểu tượng và chữ nằm trên một hàng, có nền trắng. Khi hoàn thành, nền đổi sang vàng.

Các dòng tạo hiệu ứng:

```jsx
Animated.spring(progress, { toValue: 1, friction: 6, tension: 70, useNativeDriver }).start();
opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0, 1], extrapolate: 'clamp' }),
{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) },
{ scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) },
```

Các dòng style:

```jsx
const styles = StyleSheet.create({
  // Giữ sẵn chỗ để giao diện không bị xô khi thông báo xuất hiện
  space: { height: 72, justifyContent: 'center' },
  message: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingHorizontal: 20, borderRadius: 30, backgroundColor: '#FFFFFF' },
  finished: { backgroundColor: '#FFE45C' },
  text: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '700', color: '#1D1B2E' },
});
```

### ActionButton

Nút chính, thu nhỏ khi chạm và nảy lại khi thả. File: [components/ActionButton.js](components/ActionButton.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ActionButton-truoc.png" width="270"> | <img src="images/ActionButton-sau.png" width="270"> |

Nút cao 72, nền tối, chữ trắng ở giữa.

Các dòng tạo hiệu ứng:

```jsx
const springTo = (toValue) => Animated.spring(scale, { toValue, friction: 4, tension: 140, useNativeDriver }).start();
onPressIn={() => springTo(0.93)}
onPressOut={() => springTo(1)}
```

Các dòng style:

```jsx
const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 72, borderRadius: 36, backgroundColor: '#1D1B2E' },
  label: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
});
```

### GoalTabs

Hàng chọn mục tiêu. File: [components/GoalTabs.js](components/GoalTabs.js)

| Trước | Sau |
| --- | --- |
| <img src="images/GoalTabs-truoc.png" width="270"> | <img src="images/GoalTabs-sau.png" width="270"> |

Ba mục chia đều một hàng, mục đang chọn có nền tối.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  tab: { flex: 1, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 23, backgroundColor: 'rgba(255, 255, 255, 0.55)' },
  active: { backgroundColor: '#1D1B2E' },
  text: { fontSize: 15, fontWeight: '700', color: '#1D1B2E' },
  textActive: { color: '#FFFFFF' },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<GoalTabs goals={GOALS} value={goalId} onChange={setGoalId} />
{/* key đổi theo mục tiêu để mỗi thẻ có hiệu ứng riêng */}
<ProgressCard key={goal.id} goal={goal} done={current.done} />
<AnimatedMessage text={messageFor(goal, current)} finished={finished} />
<ActionButton {...button} onPress={press} />
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt05
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Nút thu nhỏ khi đang nhấn
- Thông báo đi từ mờ sang rõ, vị trí và kích thước đổi qua nhiều khung hình
- Xong 1 trên 4 lượt thì màu dâng dần đến 25%
- Mỗi mục tiêu giữ tiến độ riêng
- Hoàn thành rồi bấm Làm lại thì về 0
- Khi máy bật giảm chuyển động, thông báo hiện ngay
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
