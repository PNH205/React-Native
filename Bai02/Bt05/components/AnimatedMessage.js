import { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import useReducedMotion from './useReducedMotion';

const useNativeDriver = Platform.OS !== 'web';

export default function AnimatedMessage({ text, finished }) {
  const reduced = useReducedMotion();
  // key đổi theo nội dung nên mỗi thông báo mới đều chạy hiệu ứng từ đầu
  return (
    <View style={styles.space}>
      {text ? <Bubble key={text} text={text} finished={finished} reduced={reduced} /> : null}
    </View>
  );
}

// Thông báo trượt lên, phóng to và rõ dần khi xuất hiện
function Bubble({ text, finished, reduced }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) {
      progress.setValue(1);
      return;
    }
    Animated.spring(progress, { toValue: 1, friction: 6, tension: 70, useNativeDriver }).start();
  }, [reduced, progress]);

  const animated = {
    opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0, 1], extrapolate: 'clamp' }),
    transform: [
      { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) },
      { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) },
    ],
  };

  return (
    <Animated.View style={[styles.message, finished && styles.finished, animated]} testID="AnimatedMessage">
      <Ionicons name={finished ? 'trophy' : 'flash'} size={24} color="#1D1B2E" />
      <Text style={styles.text} accessibilityLiveRegion="polite">{text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // Giữ sẵn chỗ để giao diện không bị xô khi thông báo xuất hiện
  space: { height: 72, justifyContent: 'center' },
  message: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingHorizontal: 20, borderRadius: 30, backgroundColor: '#FFFFFF' },
  finished: { backgroundColor: '#FFE45C' },
  text: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: '700', color: '#1D1B2E' },
});
