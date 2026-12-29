import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';

// Hiện khi đang mở cơ sở dữ liệu. Khung web của Expo Snack không chạy được SQLite nên cần báo cho người dùng
export default function Opening() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.box}>
      <ActivityIndicator size="large" color="#4B23D1" accessibilityLabel="Đang mở cơ sở dữ liệu" />
      {slow && (
        <Text style={styles.text}>
          {Platform.OS === 'web' ? 'Trình duyệt này chưa mở được SQLite. Nếu đang dùng Expo Snack, hãy chọn My Device và mở bằng Expo Go.' : 'Cơ sở dữ liệu mở lâu hơn bình thường. Hãy đóng và mở lại ứng dụng.'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', gap: 20, padding: 28 },
  text: { fontSize: 18, lineHeight: 27, textAlign: 'center', color: '#1C1230' },
});
