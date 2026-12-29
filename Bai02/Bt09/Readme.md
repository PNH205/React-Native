# Bài 02 - Bt09: Flashcard học từ vựng

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B

**Link ứng dụng từ Expo:** [FlashCardApp trên Expo Snack](https://snack.expo.dev/?name=FlashCardApp&sdkVersion=58.0.0&platform=web&dependencies=%40expo%2Fvector-icons%40%5E15.0.2%2Cexpo-status-bar%40~58.0.6%2Creact-native-safe-area-context%40~5.11.1&files=%7B%22App.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2FApp.js%22%7D%2C%22components%2FDeckCard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fcomponents%2FDeckCard.js%22%7D%2C%22components%2FFlashcard.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fcomponents%2FFlashcard.js%22%7D%2C%22components%2FProgressBar.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fcomponents%2FProgressBar.js%22%7D%2C%22components%2FResultSummary.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fcomponents%2FResultSummary.js%22%7D%2C%22components%2FStudyControls.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fcomponents%2FStudyControls.js%22%7D%2C%22components%2FuseReducedMotion.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fcomponents%2FuseReducedMotion.js%22%7D%2C%22data%2Fdecks.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fdata%2Fdecks.js%22%7D%2C%22screens%2FDeckScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fscreens%2FDeckScreen.js%22%7D%2C%22screens%2FStudyScreen.js%22%3A%7B%22type%22%3A%22CODE%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FPNH205%2FReact-Native%2Fmain%2FBai02%2FBt09%2Fscreens%2FStudyScreen.js%22%7D%7D)

Ba bộ từ vựng tiếng Anh với 24 thẻ. Nhấn thẻ để lật xem nghĩa, tự đánh giá đã nhớ hay cần ôn, học hết thì có hiệu ứng chúc mừng và có thể ôn lại riêng các thẻ chưa nhớ.

## Giao diện

| Chọn bộ từ vựng | Mặt tiếng Anh | Đang lật |
| --- | --- | --- |
| <img src="images/chon-bo-tu.png" width="250"> | <img src="images/the-tieng-anh.png" width="250"> | <img src="images/dang-lat.png" width="250"> |

| Mặt tiếng Việt | Hiệu ứng hoàn thành | Kết quả |
| --- | --- | --- |
| <img src="images/the-tieng-viet.png" width="250"> | <img src="images/hieu-ung-hoan-thanh.png" width="250"> | <img src="images/hoan-thanh.png" width="250"> |

## Sự thay đổi giao diện của từng component

Ảnh "Trước" chụp component khi để trống `StyleSheet.create({})`. Ảnh "Sau" chụp cùng component với các dòng style bên dưới.

### DeckCard

Một bộ từ vựng. File: [components/DeckCard.js](components/DeckCard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/DeckCard-truoc.png" width="270"> | <img src="images/DeckCard-sau.png" width="270"> |

Lớp nền thứ hai dùng `position: 'absolute'` nằm ló ra phía sau, trông như xấp thẻ xếp chồng.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  stack: { paddingTop: 12 },
  pressed: { transform: [{ scale: 0.97 }] },
  under: { position: 'absolute', top: 0, left: 18, right: 18, height: 60, borderRadius: 26, opacity: 0.45 },
  card: { flexDirection: 'row', alignItems: 'center', minHeight: 132, padding: 24, borderRadius: 30, borderWidth: 3, borderColor: '#FFE169' },
  texts: { flex: 1 },
  name: { fontSize: 30, lineHeight: 37, fontWeight: '800', letterSpacing: -0.7 },
  count: { marginTop: 4, fontSize: 17, fontWeight: '600' },
});
```

### Flashcard

Thẻ hai mặt, nhấn để lật. File: [components/Flashcard.js](components/Flashcard.js)

| Trước | Sau |
| --- | --- |
| <img src="images/Flashcard-truoc.png" width="270"> | <img src="images/Flashcard-sau.png" width="270"> |

Khi chưa có style, hai mặt nằm nối tiếp và mặt sau hiện chữ ngược. `position: 'absolute'` xếp chúng chồng lên nhau, `backfaceVisibility: 'hidden'` giấu mặt đang quay lưng lại.

Các dòng tạo hiệu ứng:

```jsx
else Animated.spring(turn, { toValue, friction: 8, tension: 30, useNativeDriver }).start();
transform: [{ perspective: 1200 }, { rotateY: turn.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) }],
<Animated.View aria-hidden={flipped} style={[styles.face, styles.front, rotate('0deg', '180deg')]}>
<Animated.View aria-hidden={!flipped} style={[styles.face, { backgroundColor: color }, rotate('180deg', '360deg')]}>
```

Các dòng style:

```jsx
const styles = StyleSheet.create({
  space: { flex: 1, minHeight: 250 },
  face: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', padding: 26, borderRadius: 40, backfaceVisibility: 'hidden' },
  front: { backgroundColor: '#FFFFFF' },
  word: { fontSize: 50, lineHeight: 62, fontWeight: '800', letterSpacing: -1.5, textAlign: 'center', color: '#17130A' },
  hint: { position: 'absolute', bottom: 26, fontSize: 15, color: '#625A45' },
  meaning: { fontSize: 42, lineHeight: 52, fontWeight: '800', letterSpacing: -1, textAlign: 'center' },
  example: { marginTop: 16, fontSize: 18, lineHeight: 27, textAlign: 'center' },
});
```

### ProgressBar

Tiến độ học, ví dụ 3/10 thẻ. File: [components/ProgressBar.js](components/ProgressBar.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ProgressBar-truoc.png" width="270"> | <img src="images/ProgressBar-sau.png" width="270"> |

Thanh tiến độ chỉ hiện khi có `height`, `flex: 1` cho nó chiếm phần còn lại của hàng.

Các dòng tạo hiệu ứng:

```jsx
Animated.timing(width, { toValue: current / total, duration: 300, useNativeDriver: false }).start();
```

Các dòng style:

```jsx
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  track: { flex: 1, height: 14, borderRadius: 7, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  fill: { height: '100%', borderRadius: 7 },
  text: { fontSize: 17, fontWeight: '800', color: '#17130A' },
});
```

### StudyControls

Các nút Cần ôn tập, Đã nhớ, Quay lại, Tiếp theo. File: [components/StudyControls.js](components/StudyControls.js)

| Trước | Sau |
| --- | --- |
| <img src="images/StudyControls-truoc.png" width="270"> | <img src="images/StudyControls-sau.png" width="270"> |

Bốn nút xếp thành hai hàng. Hai nút đánh giá có màu riêng, hai nút chuyển thẻ chỉ có viền.

Các dòng style:

```jsx
const styles = StyleSheet.create({
  controls: { gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, height: 60, borderRadius: 30, borderWidth: 3, borderColor: 'transparent' },
  review: { backgroundColor: '#FFB59E' },
  known: { backgroundColor: '#8FE3B4' },
  chosen: { borderColor: '#17130A' },
  move: { height: 52, borderColor: '#17130A' },
  disabled: { opacity: 0.35 },
  pressed: { transform: [{ scale: 0.96 }] },
  label: { fontSize: 17, fontWeight: '800', color: '#17130A' },
});
```

### ResultSummary

Kết quả sau khi học hết bộ từ. File: [components/ResultSummary.js](components/ResultSummary.js)

| Trước | Sau |
| --- | --- |
| <img src="images/ResultSummary-truoc.png" width="270"> | <img src="images/ResultSummary-sau.png" width="270"> |

Chiếc cúp phóng to và các mảnh giấy bay ra xung quanh. Khi chưa có style, các mảnh giấy không có kích thước nên không thấy.

Các dòng tạo hiệu ứng:

```jsx
Animated.spring(pop, { toValue: 1, friction: 4, tension: 60, useNativeDriver }),
Animated.timing(burst, { toValue: 1, duration: 900, easing: Easing.out(Easing.cubic), useNativeDriver }),
style={[styles.piece, { backgroundColor: p.color, transform: [{ translateX: move(p.x) }, { translateY: move(p.y) }, { rotate: burst.interpolate({ inputRange: [0, 1], outputRange: ['0deg', p.turn] }) }] }]}
```

Các dòng style:

```jsx
const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', gap: 10, minHeight: 600 },
  party: { height: 250, alignItems: 'center', justifyContent: 'center' },
  piece: { position: 'absolute', width: 16, height: 16, borderRadius: 4 },
  cup: { width: 128, height: 128, borderRadius: 64, alignItems: 'center', justifyContent: 'center', backgroundColor: '#17130A' },
  title: { fontSize: 42, lineHeight: 50, fontWeight: '800', letterSpacing: -1.2, textAlign: 'center', color: '#17130A' },
  text: { fontSize: 17, textAlign: 'center', color: '#17130A' },
  scores: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  score: { flex: 1, padding: 18, borderRadius: 28 },
  number: { fontSize: 44, lineHeight: 52, fontWeight: '800', color: '#17130A' },
  label: { fontSize: 16, fontWeight: '600', color: '#17130A' },
  button: { height: 60, alignItems: 'center', justifyContent: 'center', borderRadius: 30, borderWidth: 3, borderColor: '#17130A', backgroundColor: '#17130A' },
  light: { backgroundColor: 'transparent' },
  pressed: { transform: [{ scale: 0.97 }] },
  buttonText: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  lightText: { color: '#17130A' },
});
```

## Ghép các component

Trong [App.js](App.js):

```jsx
<ProgressBar current={index + 1} total={cards.length} color={deck.color} />
{/* key đổi theo từ nên thẻ mới luôn bắt đầu ở mặt tiếng Anh */}
<Flashcard key={card.word} {...card} color={deck.color} text={deck.text} flipped={flipped} onFlip={() => setFlipped(!flipped)} />
<StudyControls
  mark={marks[card.word]}
  isFirst={index === 0}
  isLast={index === cards.length - 1}
  onMark={mark}
  onBack={() => go(index - 1)}
  onNext={() => go(index + 1)}
/>
```

## Cách chạy

```bash
git clone https://github.com/PNH205/React-Native.git
cd React-Native
npm install
cd Bai02/Bt09
npx expo start
```

Nhấn `w` để mở trên trình duyệt, hoặc quét mã QR bằng Expo Go. Nếu điện thoại và máy tính khác mạng, chạy `npx expo start --tunnel ngrok`.

## Kết quả kiểm thử

Chạy bản web trên Microsoft Edge, khung 390x844:

- Thẻ xoay qua nhiều khung hình khi lật và lật lại được
- Tiếp theo, Quay lại và số thẻ hiển thị đúng, thẻ đầu tiên không quay lại được nữa
- Đánh giá 4 thẻ đã nhớ và 2 thẻ cần ôn thì kết quả hiện đúng
- Bấm Ôn lại chỉ học 2 thẻ cần ôn
- Không bị tràn ngang ở bề rộng 320 và 1280, không có lỗi trong console

Đã đóng gói được cho Android. Ảnh trong bài chụp từ bản web, chưa thử trên điện thoại thật.
