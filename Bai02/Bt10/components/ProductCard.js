import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatPrice } from '../data/products';
import { FOREST, INK } from '../theme';

// Một sản phẩm trong danh sách: bấm thẻ để xem, bấm dấu cộng để thêm vào giỏ
export default function ProductCard({ name, image, price, color, onPress, onAdd }) {
  return (
    <View style={styles.card} testID="ProductCard">
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Xem ${name}`} style={({ pressed }) => pressed && styles.pressed}>
        <View style={[styles.picture, { backgroundColor: color }]}>
          <Image source={image} style={styles.image} resizeMode="contain" />
        </View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>{formatPrice(price)}</Text>
      </Pressable>
      <Pressable onPress={onAdd} accessibilityRole="button" accessibilityLabel={`Thêm ${name} vào giỏ`} style={({ pressed }) => [styles.add, pressed && styles.addPressed]}>
        <Ionicons name="add" size={26} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1 },
  pressed: { opacity: 0.7 },
  picture: { height: 210, alignItems: 'center', justifyContent: 'flex-end', borderTopLeftRadius: 90, borderTopRightRadius: 90, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
  image: { width: '92%', height: 176, marginBottom: 4 },
  name: { marginTop: 12, paddingRight: 56, fontSize: 17, lineHeight: 22, fontWeight: '700', color: INK },
  price: { marginTop: 2, paddingRight: 56, fontSize: 16, color: INK },
  add: { position: 'absolute', right: 0, bottom: 0, width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: FOREST },
  addPressed: { transform: [{ scale: 0.88 }] },
});
