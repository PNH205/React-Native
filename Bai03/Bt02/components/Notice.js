import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Dòng báo kết quả, màu đỏ khi có lỗi
export default function Notice({ text, error }) {
  if (!text) return null;
  return (
    <View style={[styles.box, error && styles.error]} testID="Notice" accessibilityLiveRegion="polite">
      <Ionicons name={error ? 'alert-circle' : 'checkmark-circle'} size={24} color="#FFFFFF" />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 18, paddingVertical: 14, borderRadius: 24, backgroundColor: '#17603D' },
  error: { backgroundColor: '#B3261E' },
  text: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '600', color: '#FFFFFF' },
});
