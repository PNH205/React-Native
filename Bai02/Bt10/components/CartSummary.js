import { StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { formatPrice } from '../data/products';
import { selectCount, selectTotal } from '../store/cartSlice';
import { FOREST } from '../theme';

// Tổng số lượng và tổng tiền, tự tính lại khi giỏ hàng thay đổi
export default function CartSummary({ children }) {
  const count = useSelector(selectCount);
  const total = useSelector(selectTotal);
  return (
    <View style={styles.box} testID="CartSummary">
      <View style={styles.row}>
        <Text style={styles.label}>Số lượng</Text>
        <Text style={styles.value}>{count} cây</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Tổng tiền</Text>
        <Text style={styles.total}>{formatPrice(total)}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 6, padding: 24, borderRadius: 34, backgroundColor: FOREST },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 12 },
  label: { fontSize: 16, color: '#D3E6DA' },
  value: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
  total: { fontSize: 29, lineHeight: 37, fontWeight: '800', letterSpacing: -0.6, color: '#FFFFFF' },
});
