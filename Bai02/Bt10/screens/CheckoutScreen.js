import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button';
import CartSummary from '../components/CartSummary';
import TopBar from '../components/TopBar';
import { formatPrice } from '../data/products';
import { clear, selectItems, selectTotal } from '../store/cartSlice';
import { CORAL, FOREST, INK, MINT, PAGE } from '../theme';

const METHODS = [
  { id: 'cash', label: 'Tiền mặt khi nhận', icon: 'cash' },
  { id: 'bank', label: 'Chuyển khoản', icon: 'card' },
];

// Thanh toán giả lập, không thu tiền thật
export default function CheckoutScreen({ navigation }) {
  const [method, setMethod] = useState('cash');
  const [paid, setPaid] = useState(null); // số tiền của đơn vừa đặt
  const items = useSelector(selectItems);
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();

  const order = () => {
    setPaid(total);
    dispatch(clear());
  };

  if (paid !== null) {
    return (
      <SafeAreaView style={[styles.screen, styles.success]}>
        <View style={[styles.frame, styles.center]}>
          <View style={styles.check}>
            <Ionicons name="checkmark" size={64} color={INK} />
          </View>
          <Text style={styles.done} accessibilityRole="header">Đặt hàng thành công!</Text>
          <Text style={styles.doneText}>Đơn hàng {formatPrice(paid)} đã được ghi nhận. Đây là đơn giả lập, bạn không phải trả tiền.</Text>
          <Button label="Tiếp tục mua sắm" onPress={() => navigation.popToTop()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.frame}>
        <TopBar title="Thanh toán" onBack={() => navigation.goBack()} />
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {items.map((item) => (
            <View key={item.id} style={styles.row}>
              <Text style={styles.name}>{item.quantity} x {item.name}</Text>
              <Text style={styles.price}>{formatPrice(item.price * item.quantity)}</Text>
            </View>
          ))}
          <Text style={styles.heading}>Cách trả tiền</Text>
          {METHODS.map(({ id, label, icon }) => (
            <Pressable key={id} onPress={() => setMethod(id)} accessibilityRole="radio" accessibilityLabel={label} aria-checked={id === method} style={[styles.method, id === method && styles.chosen]}>
              <Ionicons name={icon} size={24} color={FOREST} />
              <Text style={styles.name}>{label}</Text>
              {id === method && <Ionicons name="checkmark-circle" size={26} color={FOREST} />}
            </Pressable>
          ))}
        </ScrollView>
        <CartSummary>
          <Button label="Đặt hàng" onPress={order} />
        </CartSummary>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: PAGE },
  frame: { flex: 1, width: '100%', maxWidth: 560, paddingHorizontal: 20, paddingBottom: 12 },
  scroll: { flex: 1 },
  content: { gap: 12, paddingTop: 8, paddingBottom: 24 },
  row: { flexDirection: 'row', gap: 12 },
  name: { flex: 1, fontSize: 17, lineHeight: 24, color: INK },
  price: { fontSize: 17, fontWeight: '700', color: INK },
  heading: { marginTop: 16, fontSize: 22, fontWeight: '800', color: INK },
  method: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 66, paddingHorizontal: 18, borderRadius: 24, borderWidth: 2, borderColor: MINT, backgroundColor: MINT },
  chosen: { borderColor: FOREST },
  success: { backgroundColor: FOREST },
  center: { justifyContent: 'center' },
  check: { width: 124, height: 124, borderRadius: 62, alignItems: 'center', justifyContent: 'center', backgroundColor: CORAL },
  done: { marginTop: 26, fontSize: 44, lineHeight: 52, fontWeight: '800', letterSpacing: -1.4, color: '#FFFFFF' },
  doneText: { marginTop: 12, marginBottom: 22, fontSize: 18, lineHeight: 27, color: '#D3E6DA' },
});
