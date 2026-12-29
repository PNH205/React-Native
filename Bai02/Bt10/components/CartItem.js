import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatPrice } from '../data/products';
import { INK, MINT } from '../theme';

// Một dòng trong giỏ: tăng, giảm số lượng hoặc xóa
export default function CartItem({ name, image, price, color, quantity, onAdd, onDecrease, onRemove }) {
  return (
    <View style={styles.row} testID="CartItem">
      <View style={[styles.picture, { backgroundColor: color }]}>
        <Image source={image} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <Text style={styles.name}>{name}</Text>
          <IconButton icon="trash-outline" label={`Xóa ${name}`} onPress={onRemove} />
        </View>
        <View style={styles.bottom}>
          <View style={styles.stepper}>
            <IconButton icon="remove" label={`Giảm ${name}`} disabled={quantity === 1} onPress={onDecrease} />
            <Text style={styles.quantity}>{quantity}</Text>
            <IconButton icon="add" label={`Tăng ${name}`} onPress={onAdd} />
          </View>
          <Text style={styles.price}>{formatPrice(price * quantity)}</Text>
        </View>
      </View>
    </View>
  );
}

function IconButton({ icon, label, disabled, onPress }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} style={styles.button}>
      <Ionicons name={icon} size={21} color={disabled ? '#A9BDB0' : INK} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14 },
  picture: { width: 96, height: 112, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 48, borderTopRightRadius: 48, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  image: { width: 88, height: 92 },
  body: { flex: 1, justifyContent: 'space-between' },
  top: { flexDirection: 'row', alignItems: 'center' },
  name: { flex: 1, fontSize: 18, lineHeight: 24, fontWeight: '700', color: INK },
  bottom: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  stepper: { flexDirection: 'row', alignItems: 'center', borderRadius: 22, backgroundColor: MINT },
  button: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  quantity: { minWidth: 24, fontSize: 17, fontWeight: '800', textAlign: 'center', color: INK },
  price: { fontSize: 17, fontWeight: '800', color: INK },
});
