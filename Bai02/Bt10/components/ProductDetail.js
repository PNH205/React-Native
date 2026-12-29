import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatPrice } from '../data/products';
import { FOREST, INK } from '../theme';

// Phần nội dung của trang chi tiết
export default function ProductDetail({ name, image, price, description, light, water }) {
  return (
    <View style={styles.box} testID="ProductDetail">
      <Image source={image} style={styles.image} resizeMode="contain" />
      <Text style={styles.name} accessibilityRole="header">{name}</Text>
      <Text style={styles.price}>{formatPrice(price)}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.care}>
        <Care icon="sunny" label="Ánh sáng" value={light} />
        <Care icon="water" label="Tưới nước" value={water} />
      </View>
    </View>
  );
}

function Care({ icon, label, value }) {
  return (
    <View style={styles.item}>
      <Ionicons name={icon} size={26} color={FOREST} />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8 },
  image: { width: '100%', height: 310 },
  name: { fontSize: 40, lineHeight: 48, fontWeight: '800', letterSpacing: -1.3, color: INK },
  price: { fontSize: 23, fontWeight: '700', color: INK },
  description: { marginTop: 6, fontSize: 18, lineHeight: 27, color: INK },
  care: { flexDirection: 'row', gap: 12, marginTop: 14 },
  item: { flex: 1, padding: 18, borderRadius: 26, backgroundColor: 'rgba(255, 255, 255, 0.65)' },
  label: { marginTop: 10, fontSize: 14.5, color: INK },
  value: { marginTop: 2, fontSize: 16.5, lineHeight: 22, fontWeight: '700', color: INK },
});
