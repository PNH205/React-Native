import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import CartBadge from '../components/CartBadge';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { add } from '../store/cartSlice';
import { INK, PAGE } from '../theme';

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">Cây xanh cho phòng bạn</Text>
        <CartBadge onPress={() => navigation.navigate('Cart')} />
      </View>
      <FlatList
        style={styles.list}
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard {...item} onPress={() => navigation.navigate('Detail', { id: item.id })} onAdd={() => dispatch(add(item.id))} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: PAGE },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, width: '100%', maxWidth: 600, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 16 },
  title: { flex: 1, maxWidth: 260, fontSize: 31, lineHeight: 37, fontWeight: '800', letterSpacing: -1, color: INK },
  list: { flex: 1, width: '100%', maxWidth: 600 },
  content: { gap: 26, paddingHorizontal: 12, paddingTop: 6, paddingBottom: 40 },
  cell: { flex: 1, maxWidth: '50%', paddingHorizontal: 8 },
});
