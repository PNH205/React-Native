// Bài 03 - Bt03: ScreenApp, giao diện thay đổi theo kích thước màn hình
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from './components/ProductCard';
import ScreenInfo from './components/ScreenInfo';
import { products } from './data/products';

// Hẹp: 1 cột, rộng từ 600: 2 cột, rộng từ 900: 3 cột
const columnsFor = (width) => {
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
};

export default function App() {
  // Hook này tự chạy lại khi xoay máy hoặc đổi kích thước cửa sổ
  const { width, height } = useWindowDimensions();
  const columns = columnsFor(width);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.screen}>
        {/* FlatList không đổi được numColumns khi đang chạy nên cần key mới */}
        <FlatList
          key={columns}
          style={styles.list}
          data={products}
          numColumns={columns}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.cell}>
              <ScreenInfo width={width} height={height} landscape={width > height} columns={columns} />
            </View>
          }
          renderItem={({ item }) => (
            <View style={[styles.cell, { flex: 1, maxWidth: `${100 / columns}%` }]}>
              <ProductCard {...item} horizontal={columns === 1} />
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  list: { width: '100%', maxWidth: 1200 },
  content: { paddingHorizontal: 11, paddingVertical: 14 },
  cell: { padding: 7 },
});
