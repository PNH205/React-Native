import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../components/Button';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import TopBar from '../components/TopBar';
import { add, decrease, remove, selectItems } from '../store/cartSlice';
import { FOREST, INK, MINT, PAGE, SOFT } from '../theme';

export default function CartScreen({ navigation }) {
  const items = useSelector(selectItems);
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.frame}>
        <TopBar title="Giỏ hàng" onBack={() => navigation.goBack()} />
        {items.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.icon}>
              <Ionicons name="leaf" size={54} color={FOREST} />
            </View>
            <Text style={styles.title}>Giỏ hàng trống</Text>
            <Text style={styles.text}>Chọn một cây bạn thích để bắt đầu.</Text>
            <Button label="Xem sản phẩm" onPress={() => navigation.popToTop()} />
          </View>
        ) : (
          <>
            <FlatList
              style={styles.list}
              data={items}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <CartItem
                  {...item}
                  onAdd={() => dispatch(add(item.id))}
                  onDecrease={() => dispatch(decrease(item.id))}
                  onRemove={() => dispatch(remove(item.id))}
                />
              )}
            />
            <CartSummary>
              <Button label="Thanh toán" onPress={() => navigation.navigate('Checkout')} />
            </CartSummary>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: PAGE },
  frame: { flex: 1, width: '100%', maxWidth: 560, paddingHorizontal: 20, paddingBottom: 12 },
  list: { flex: 1 },
  content: { gap: 22, paddingTop: 8, paddingBottom: 24 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  icon: { width: 124, height: 124, borderRadius: 62, alignItems: 'center', justifyContent: 'center', backgroundColor: MINT },
  title: { marginTop: 22, fontSize: 27, fontWeight: '800', color: INK },
  text: { marginTop: 6, marginBottom: 14, fontSize: 17, textAlign: 'center', color: SOFT },
});
