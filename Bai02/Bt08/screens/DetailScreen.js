import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HeartButton from '../components/HeartButton';
import { findDestination } from '../data/destinations';
import { INK, PAGE, SOFT, SUN } from '../theme';

export default function DetailScreen({ navigation, route }) {
  const item = findDestination(route.params.id);
  const { top, bottom } = useSafeAreaInsets();
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottom + 36 }]} showsVerticalScrollIndicator={false}>
        <Image source={item.image} style={styles.image} resizeMode="cover" />
        <View style={styles.body}>
          <Text style={styles.name} accessibilityRole="header">{item.name}</Text>
          <Text style={styles.place}>{item.place}</Text>
          <Text style={styles.about}>{item.about}</Text>
          <Text style={styles.heading}>Thời điểm đẹp</Text>
          <Text style={styles.about}>{item.season}</Text>
          <Text style={styles.heading}>Nên thử</Text>
          {item.todo.map((text) => (
            <View key={text} style={styles.row}>
              <View style={styles.tick}>
                <Ionicons name="checkmark" size={20} color={INK} />
              </View>
              <Text style={styles.todo}>{text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={[styles.bar, { top: top + 12 }]}>
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Quay lại" style={styles.back}>
          <Ionicons name="arrow-back" size={25} color={INK} />
        </Pressable>
        <HeartButton id={item.id} name={item.name} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: PAGE },
  content: { width: '100%', maxWidth: 600, alignSelf: 'center' },
  image: { width: '100%', height: 390, borderBottomLeftRadius: 44, borderBottomRightRadius: 44 },
  body: { gap: 8, padding: 24 },
  name: { fontSize: 39, lineHeight: 46, fontWeight: '800', letterSpacing: -1.3, color: INK },
  place: { fontSize: 18, color: SOFT },
  about: { fontSize: 17.5, lineHeight: 27, color: INK },
  heading: { marginTop: 14, fontSize: 21, fontWeight: '800', color: INK },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  tick: { width: 36, height: 36, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: SUN },
  todo: { flex: 1, fontSize: 17, color: INK },
  bar: { position: 'absolute', width: '100%', maxWidth: 600, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 18 },
  back: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
});
