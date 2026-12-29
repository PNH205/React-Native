import { Pressable, StyleSheet, Text, View } from 'react-native';

// Nội dung vừa dán từ Clipboard
export default function PastedCard({ text, onUse }) {
  return (
    <View style={styles.card} testID="PastedCard">
      <Text style={styles.title}>Nội dung đã dán</Text>
      <Text style={text ? styles.text : styles.empty}>{text || 'Bấm Dán để xem nội dung trong Clipboard.'}</Text>
      {text !== '' && (
        <Pressable onPress={onUse} accessibilityRole="button" accessibilityLabel="Đưa vào ô nhập" style={styles.button}>
          <Text style={styles.label}>Đưa vào ô nhập</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 22, borderRadius: 30, backgroundColor: '#A9D8F2' },
  title: { fontSize: 20, fontWeight: '800', color: '#1B2A3A' },
  text: { marginTop: 8, fontSize: 18, lineHeight: 27, color: '#1B2A3A' },
  empty: { marginTop: 8, fontSize: 16, lineHeight: 24, color: '#2F4558' },
  button: { alignSelf: 'flex-start', height: 48, justifyContent: 'center', marginTop: 16, paddingHorizontal: 20, borderRadius: 24, backgroundColor: '#1B2A3A' },
  label: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
