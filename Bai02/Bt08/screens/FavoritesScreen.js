import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import FavoriteCard from '../components/FavoriteCard';
import TravelHeader from '../components/TravelHeader';
import { useAppState } from '../data/AppState';
import { findDestination } from '../data/destinations';
import { FOAM, INK, PAGE, SOFT, TEAL } from '../theme';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useAppState();
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <TravelHeader title="Yêu thích" />
      <FlatList
        data={favorites.map(findDestination)}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.icon}>
              <Ionicons name="heart" size={48} color={TEAL} />
            </View>
            <Text style={styles.title}>Chưa có địa điểm nào</Text>
            <Text style={styles.text}>Bấm hình trái tim ở trang chủ để lưu nơi bạn muốn đến.</Text>
          </View>
        }
        renderItem={({ item }) => <FavoriteCard {...item} onPress={() => navigation.navigate('Detail', { id: item.id })} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: 12, padding: 20, paddingTop: 10 },
  empty: { alignItems: 'center', paddingTop: 90 },
  icon: { width: 112, height: 112, borderRadius: 56, alignItems: 'center', justifyContent: 'center', backgroundColor: FOAM },
  title: { marginTop: 22, fontSize: 24, fontWeight: '800', color: INK },
  text: { marginTop: 8, maxWidth: 280, fontSize: 16, lineHeight: 24, textAlign: 'center', color: SOFT },
});
