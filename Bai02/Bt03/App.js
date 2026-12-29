// Bài 02 - Bt03: ProductApp, danh sách đồ uống với component ProductCard dùng lại được
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import CategoryBar from './components/CategoryBar';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import { CATEGORIES, products } from './data/products';

export default function App() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [quantities, setQuantities] = useState({}); // mã sản phẩm: số lượng

  const visible = products.filter((p) => category === CATEGORIES[0] || p.category === category);
  const count = Object.values(quantities).reduce((sum, n) => sum + n, 0);
  const add = (id) => setQuantities((old) => ({ ...old, [id]: (old[id] ?? 0) + 1 }));

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        <FlatList
          style={styles.list}
          data={visible}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <Header count={count} />
              <CategoryBar categories={CATEGORIES} value={category} onChange={setCategory} />
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.cell}>
              <ProductCard
                name={item.name}
                image={item.image}
                price={item.price}
                description={item.description}
                color={item.color}
                quantity={quantities[item.id]}
                onAdd={() => add(item.id)}
              />
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  list: { width: '100%', maxWidth: 600 },
  content: { gap: 24, paddingHorizontal: 12, paddingBottom: 36 },
  header: { paddingHorizontal: 8 },
  // Hàng cuối lẻ một món vẫn giữ đúng bề rộng của cột
  cell: { flex: 1, maxWidth: '50%', paddingHorizontal: 8 },
});
