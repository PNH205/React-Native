import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { formatPrice } from '../data/products';

// Thẻ sản phẩm dùng lại được: mọi nội dung đều nhận qua props
export default function ProductCard({ name, image, price, description, color, quantity = 0, onAdd }) {
  return (
    <View style={styles.card} testID="ProductCard">
      <View style={[styles.picture, { backgroundColor: color }]}>
        <Image source={image} style={styles.image} resizeMode="contain" accessibilityLabel={`Hình ${name}`} />
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>{formatPrice(price)}</Text>
        <Pressable
          onPress={onAdd}
          accessibilityRole="button"
          accessibilityLabel={`Thêm ${name}`}
          style={({ pressed }) => [styles.add, quantity > 0 && styles.added, pressed && styles.pressed]}
        >
          {quantity > 0 ? <Text style={styles.quantity}>{quantity}</Text> : <Ionicons name="add" size={24} color="#FFFFFF" />}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1 },
  picture: { height: 176, borderRadius: 28, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' },
  image: { width: '100%', height: 158 },
  name: { marginTop: 12, fontSize: 17, lineHeight: 22, fontWeight: '700', color: '#22181C' },
  description: { flex: 1, marginTop: 4, fontSize: 14, lineHeight: 20, color: '#665A5F' },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  price: { fontSize: 17, fontWeight: '800', color: '#22181C' },
  add: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#22181C' },
  added: { backgroundColor: '#D62F4B' },
  quantity: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
  pressed: { transform: [{ scale: 0.9 }] },
});
