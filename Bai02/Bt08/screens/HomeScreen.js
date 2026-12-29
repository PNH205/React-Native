import { useState } from 'react';
import { FlatList, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';
import TravelHeader from '../components/TravelHeader';
import { useAppState } from '../data/AppState';
import { CATEGORIES, destinations, findDestination, picture } from '../data/destinations';
import { INK, PAGE, SUN } from '../theme';

const featured = findDestination('phu-quoc');
const banner = picture('banner');

export default function HomeScreen({ navigation }) {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const { showSeason } = useAppState();
  const list = destinations.filter((item) => category === CATEGORIES[0] || item.categories.includes(category));
  const open = (id) => navigation.navigate('Detail', { id });

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <TravelHeader title="Khám phá" />
      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.top}>
            <ImageBackground source={banner} style={styles.banner} imageStyle={styles.bannerImage}>
              <Text style={styles.bannerTitle}>Đón hoàng hôn ở {featured.name}</Text>
              <Pressable onPress={() => open(featured.id)} accessibilityRole="button" accessibilityLabel="Xem điểm nổi bật" style={styles.button}>
                <Text style={styles.buttonText}>Xem điểm đến</Text>
              </Pressable>
            </ImageBackground>
            <CategoryList categories={CATEGORIES} value={category} onChange={setCategory} />
          </View>
        }
        renderItem={({ item }) => <DestinationCard {...item} season={showSeason ? item.season : null} onPress={() => open(item.id)} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: 28, paddingHorizontal: 20, paddingTop: 6, paddingBottom: 36 },
  top: { gap: 18 },
  banner: { height: 330, justifyContent: 'space-between', padding: 24, borderRadius: 40, overflow: 'hidden' },
  bannerImage: { borderRadius: 40 },
  bannerTitle: { maxWidth: 270, fontSize: 38, lineHeight: 44, fontWeight: '800', letterSpacing: -1.2, color: INK },
  button: { alignSelf: 'flex-start', height: 52, justifyContent: 'center', paddingHorizontal: 24, borderRadius: 18, backgroundColor: SUN },
  buttonText: { fontSize: 17, fontWeight: '800', color: INK },
});
