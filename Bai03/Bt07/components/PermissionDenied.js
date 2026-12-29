import { Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from './Button';

// Hiện khi người dùng từ chối cấp quyền vị trí
export default function PermissionDenied({ onRetry }) {
  const web = Platform.OS === 'web';
  return (
    <View style={styles.box} testID="PermissionDenied">
      <Ionicons name="location" size={64} color="#17260F" />
      <Text style={styles.title}>Chưa có quyền vị trí</Text>
      <Text style={styles.text}>
        Ứng dụng cần vị trí để ghi hành trình. {web ? 'Hãy cho phép vị trí trong phần cài đặt trang của trình duyệt rồi thử lại.' : 'Hãy cho phép trong phần Cài đặt rồi quay lại đây.'}
      </Text>
      {!web && <Button label="Mở Cài đặt" icon="settings" onPress={() => Linking.openSettings()} />}
      <Button label="Thử lại" icon="refresh" dark onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 14, padding: 26, borderRadius: 40, backgroundColor: '#FFC7AE' },
  title: { fontSize: 33, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9, color: '#17260F' },
  text: { fontSize: 17, lineHeight: 26, color: '#17260F' },
});
