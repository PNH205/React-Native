import { useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const useNativeDriver = Platform.OS !== 'web';

// Nút chính: thu nhỏ khi chạm vào và nảy lại khi thả ra
export default function ActionButton({ label, icon, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const springTo = (toValue) => Animated.spring(scale, { toValue, friction: 4, tension: 140, useNativeDriver }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }} testID="ActionButton">
      <Pressable
        onPressIn={() => springTo(0.93)}
        onPressOut={() => springTo(1)}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={styles.button}
      >
        <Ionicons name={icon} size={26} color="#FFFFFF" />
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 72, borderRadius: 36, backgroundColor: '#1D1B2E' },
  label: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
});
