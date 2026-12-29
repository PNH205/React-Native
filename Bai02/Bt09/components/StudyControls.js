import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Hai nút tự đánh giá và hai nút chuyển thẻ
export default function StudyControls({ mark, isFirst, isLast, onMark, onBack, onNext }) {
  return (
    <View style={styles.controls} testID="StudyControls">
      <View style={styles.row}>
        <Button label="Cần ôn tập" icon="refresh" style={[styles.review, mark === 'review' && styles.chosen]} onPress={() => onMark('review')} />
        <Button label="Đã nhớ" icon="checkmark" style={[styles.known, mark === 'known' && styles.chosen]} onPress={() => onMark('known')} />
      </View>
      <View style={styles.row}>
        <Button label="Quay lại" disabled={isFirst} style={[styles.move, isFirst && styles.disabled]} onPress={onBack} />
        <Button label={isLast ? 'Hoàn thành' : 'Tiếp theo'} style={styles.move} onPress={onNext} />
      </View>
    </View>
  );
}

function Button({ label, icon, style, ...rest }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, style, pressed && styles.pressed]} {...rest}>
      {icon && <Ionicons name={icon} size={22} color="#17130A" />}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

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
