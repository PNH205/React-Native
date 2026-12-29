import { useEffect, useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text } from 'react-native';
import useReducedMotion from './useReducedMotion';

const useNativeDriver = Platform.OS !== 'web';

// Hai mặt thẻ nằm chồng nhau và cùng xoay quanh trục dọc
export default function Flashcard({ word, meaning, example, color, text, flipped, onFlip }) {
  const reduced = useReducedMotion();
  const turn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const toValue = flipped ? 1 : 0;
    if (reduced) turn.setValue(toValue);
    else Animated.spring(turn, { toValue, friction: 8, tension: 30, useNativeDriver }).start();
  }, [flipped, reduced, turn]);

  // Mặt sau lệch mặt trước đúng nửa vòng
  const rotate = (from, to) => ({
    transform: [{ perspective: 1200 }, { rotateY: turn.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) }],
  });

  return (
    <Pressable
      onPress={onFlip}
      accessibilityRole="button"
      accessibilityLabel={flipped ? `Nghĩa: ${meaning}. Nhấn để lật lại` : `Từ: ${word}. Nhấn để xem nghĩa`}
      style={styles.space}
      testID="Flashcard"
    >
      <Animated.View aria-hidden={flipped} style={[styles.face, styles.front, rotate('0deg', '180deg')]}>
        <Text style={styles.word} numberOfLines={1} adjustsFontSizeToFit>{word}</Text>
        <Text style={styles.hint}>Nhấn thẻ để xem nghĩa</Text>
      </Animated.View>
      <Animated.View aria-hidden={!flipped} style={[styles.face, { backgroundColor: color }, rotate('180deg', '360deg')]}>
        <Text style={[styles.meaning, { color: text }]}>{meaning}</Text>
        <Text style={[styles.example, { color: text }]}>{example}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  space: { flex: 1, minHeight: 250 },
  face: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', padding: 26, borderRadius: 40, backfaceVisibility: 'hidden' },
  front: { backgroundColor: '#FFFFFF' },
  word: { fontSize: 50, lineHeight: 62, fontWeight: '800', letterSpacing: -1.5, textAlign: 'center', color: '#17130A' },
  hint: { position: 'absolute', bottom: 26, fontSize: 15, color: '#625A45' },
  meaning: { fontSize: 42, lineHeight: 52, fontWeight: '800', letterSpacing: -1, textAlign: 'center' },
  example: { marginTop: 16, fontSize: 18, lineHeight: 27, textAlign: 'center' },
});
