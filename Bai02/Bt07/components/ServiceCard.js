import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatPrice } from '../data/services';
import { INK, SOFT } from '../theme';

// Một dịch vụ: hình, tên, thời lượng và giá
export default function ServiceCard({ name, image, minutes, price, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Xem ${name}`}
      testID="ServiceCard"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.picture, { backgroundColor: color }]}>
        <Image source={image} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.body}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.minutes}>{minutes} phút</Text>
        <Text style={styles.price}>{formatPrice(price)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  pressed: { opacity: 0.6 },
  picture: { width: 124, height: 116, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  image: { width: 102, height: 102 },
  body: { flex: 1 },
  name: { fontSize: 20, lineHeight: 26, fontWeight: '800', letterSpacing: -0.3, color: INK },
  minutes: { marginTop: 3, fontSize: 15, color: SOFT },
  price: { marginTop: 8, fontSize: 18, fontWeight: '800', color: INK },
});
