import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

// Tiến độ học, ví dụ 3/10 thẻ
export default function ProgressBar({ current, total, color }) {
  const width = useRef(new Animated.Value(current / total)).current;

  useEffect(() => {
    Animated.timing(width, { toValue: current / total, duration: 300, useNativeDriver: false }).start();
  }, [current, total, width]);

  return (
    <View
      style={styles.row}
      testID="ProgressBar"
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Tiến độ học"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
    >
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { backgroundColor: color, width: width.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
      </View>
      <Text style={styles.text}>{current}/{total} thẻ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  track: { flex: 1, height: 14, borderRadius: 7, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  fill: { height: '100%', borderRadius: 7 },
  text: { fontSize: 17, fontWeight: '800', color: '#17130A' },
});
