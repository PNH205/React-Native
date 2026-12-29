import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useReducedMotion from './useReducedMotion';

const useNativeDriver = Platform.OS !== 'web';
const COLORS = ['#3D5AFE', '#FF6B4A', '#0E8F6E', '#FFFFFF', '#17130A'];
// Mười tám mảnh giấy bay ra theo vòng tròn quanh chiếc cúp
const PIECES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * 2 * Math.PI;
  const distance = i % 2 ? 150 : 105;
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance * 0.75, color: COLORS[i % COLORS.length], turn: `${120 + i * 40}deg` };
});

// Kết quả khi học hết bộ từ, có hiệu ứng chúc mừng
export default function ResultSummary({ total, known, review, onReview, onChoose }) {
  const reduced = useReducedMotion();
  const pop = useRef(new Animated.Value(0)).current;
  const burst = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) {
      pop.setValue(1);
      burst.setValue(1);
      return;
    }
    Animated.parallel([
      Animated.spring(pop, { toValue: 1, friction: 4, tension: 60, useNativeDriver }),
      Animated.timing(burst, { toValue: 1, duration: 900, easing: Easing.out(Easing.cubic), useNativeDriver }),
    ]).start();
  }, [reduced, pop, burst]);

  const move = (to) => burst.interpolate({ inputRange: [0, 1], outputRange: [0, to] });

  return (
    <View style={styles.page} testID="ResultSummary">
      <View style={styles.party}>
        {PIECES.map((p, i) => (
          <Animated.View
            key={i}
            style={[styles.piece, { backgroundColor: p.color, transform: [{ translateX: move(p.x) }, { translateY: move(p.y) }, { rotate: burst.interpolate({ inputRange: [0, 1], outputRange: ['0deg', p.turn] }) }] }]}
          />
        ))}
        <Animated.View style={[styles.cup, { transform: [{ scale: pop }] }]}>
          <Ionicons name="trophy" size={62} color="#FFE169" />
        </Animated.View>
      </View>
      <Text style={styles.title} accessibilityRole="header">Hoàn thành!</Text>
      <Text style={styles.text}>Bạn đã xem hết {total} thẻ.</Text>
      <View style={styles.scores}>
        <Score value={known} label="Đã nhớ" color="#8FE3B4" />
        <Score value={review} label="Cần ôn tập" color="#FFB59E" />
      </View>
      {review > 0 && <Button label={`Ôn lại ${review} thẻ`} onPress={onReview} />}
      <Button label="Chọn bộ khác" light={review > 0} onPress={onChoose} />
    </View>
  );
}

function Score({ value, label, color }) {
  return (
    <View style={[styles.score, { backgroundColor: color }]}>
      <Text style={styles.number}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

function Button({ label, light, onPress }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={({ pressed }) => [styles.button, light && styles.light, pressed && styles.pressed]}>
      <Text style={[styles.buttonText, light && styles.lightText]}>{label}</Text>
    </Pressable>
  );
}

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
