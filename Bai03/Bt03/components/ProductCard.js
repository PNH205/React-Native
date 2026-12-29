import { Image, StyleSheet, Text, View } from 'react-native';

// Thẻ sản phẩm. horizontal là true khi danh sách chỉ có một cột
export default function ProductCard({ name, unit, price, color, image, horizontal }) {
  return (
    <View style={[styles.card, horizontal && styles.row, { backgroundColor: color }]} testID="ProductCard">
      <Image source={image} style={horizontal ? styles.small : styles.large} resizeMode="contain" />
      <View style={horizontal && styles.body}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.unit}>{unit}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: 18, borderRadius: 32 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  small: { width: 104, height: 104 },
  large: { width: '100%', height: 170, marginBottom: 14 },
  body: { flex: 1 },
  name: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: '#161616' },
  unit: { fontSize: 15, color: '#3F3F3F' },
  price: { marginTop: 8, fontSize: 19, fontWeight: '800', color: '#161616' },
});
