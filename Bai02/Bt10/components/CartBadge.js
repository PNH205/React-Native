import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { selectCount } from '../store/cartSlice';
import { CORAL, FOREST, INK } from '../theme';

// Biểu tượng giỏ hàng, số lượng đọc thẳng từ Redux
export default function CartBadge({ onPress }) {
  const count = useSelector(selectCount);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Giỏ hàng, ${count} sản phẩm`} style={styles.button} testID="CartBadge">
      <Ionicons name="cart" size={26} color="#FFFFFF" />
      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.count}>{count > 99 ? '99+' : count}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: FOREST },
  badge: { position: 'absolute', top: -4, right: -4, minWidth: 26, height: 26, paddingHorizontal: 6, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: CORAL },
  count: { fontSize: 14, fontWeight: '800', color: INK },
});
