import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import Button from '../components/Button';
import CartBadge from '../components/CartBadge';
import ProductDetail from '../components/ProductDetail';
import TopBar from '../components/TopBar';
import { findProduct } from '../data/products';
import { add } from '../store/cartSlice';

export default function DetailScreen({ navigation, route }) {
  const dispatch = useDispatch();
  const product = findProduct(route.params.id);
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: product.color }]}>
      <View style={styles.frame}>
        <TopBar onBack={() => navigation.goBack()} right={<CartBadge onPress={() => navigation.navigate('Cart')} />} />
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ProductDetail {...product} />
        </ScrollView>
        <Button label="Thêm vào giỏ" onPress={() => dispatch(add(product.id))} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center' },
  frame: { flex: 1, width: '100%', maxWidth: 560, paddingHorizontal: 20, paddingBottom: 12 },
  scroll: { flex: 1 },
  content: { paddingBottom: 20 },
});
