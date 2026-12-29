import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import useReducedMotion from './useReducedMotion';

// Thẻ tiến độ: con số nảy lên và cột đầy dần sau mỗi lượt
export default function ProgressCard({ goal, done }) {
  const reduced = useReducedMotion();
  const fill = useRef(new Animated.Value(done / goal.total)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const target = done / goal.total;
    if (reduced) {
      fill.setValue(target);
      return;
    }
    // Chiều cao không hỗ trợ native driver nên phải đặt là false
    Animated.timing(fill, { toValue: target, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
    if (done > 0) {
      scale.setValue(1.35);
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: false }).start();
    }
  }, [done, goal, reduced, fill, scale]);

  const height = fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View
      style={styles.card}
      testID="ProgressCard"
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={goal.name}
      aria-valuemin={0}
      aria-valuemax={goal.total}
      aria-valuenow={done}
    >
      <Animated.View style={[styles.fill, { height, backgroundColor: goal.color }]} />
      <Text style={styles.name}>{goal.name}</Text>
      <View>
        <Animated.Text style={[styles.number, { transform: [{ scale }] }]}>{done}</Animated.Text>
        <Text style={styles.total}>trên {goal.total} {goal.unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minHeight: 300, justifyContent: 'space-between', padding: 26, borderRadius: 40, overflow: 'hidden', backgroundColor: '#FFFFFF' },
  fill: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  name: { fontSize: 27, lineHeight: 34, fontWeight: '800', letterSpacing: -0.5, color: '#1D1B2E' },
  number: { alignSelf: 'flex-start', fontSize: 132, lineHeight: 144, fontWeight: '800', letterSpacing: -6, color: '#1D1B2E', transformOrigin: 'left bottom' },
  total: { fontSize: 20, fontWeight: '600', color: '#1D1B2E' },
});
