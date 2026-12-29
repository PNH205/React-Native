import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Kết quả lựa chọn gần nhất của người dùng
export default function ResultPanel({ icon, title, detail, color }) {
  return (
    <View style={[styles.panel, { backgroundColor: color }]} testID="ResultPanel" accessibilityLiveRegion="polite">
      <Ionicons name={icon} size={76} color="#231A2E" />
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.detail}>{detail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { flex: 1, minHeight: 250, justifyContent: 'space-between', padding: 26, borderRadius: 40 },
  title: { fontSize: 35, lineHeight: 42, fontWeight: '800', letterSpacing: -1, color: '#231A2E' },
  detail: { marginTop: 8, fontSize: 17, lineHeight: 25, color: '#231A2E' },
});
