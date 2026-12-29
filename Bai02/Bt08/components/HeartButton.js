import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppState } from '../data/AppState';
import { INK } from '../theme';

// Nút thêm hoặc bỏ yêu thích
export default function HeartButton({ id, name }) {
  const { favorites, toggle } = useAppState();
  const liked = favorites.includes(id);
  return (
    <Pressable
      onPress={() => toggle(id)}
      accessibilityRole="button"
      accessibilityLabel={liked ? `Bỏ yêu thích ${name}` : `Yêu thích ${name}`}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name={liked ? 'heart' : 'heart-outline'} size={25} color={liked ? '#D92B4B' : INK} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  pressed: { transform: [{ scale: 0.85 }] },
});
