import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { FOAM, INK, SOFT } from '../theme';
import HeartButton from './HeartButton';

// Một địa điểm trong danh sách yêu thích
export default function FavoriteCard({ id, name, place, image, onPress }) {
  return (
    <View style={styles.card} testID="FavoriteCard">
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Mở ${name}`} style={styles.main}>
        <Image source={image} style={styles.image} resizeMode="cover" />
        <View style={styles.texts}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.place}>{place}</Text>
        </View>
      </Pressable>
      <HeartButton id={id} name={name} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, paddingRight: 14, borderRadius: 28, backgroundColor: FOAM },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  image: { width: 98, height: 86, borderRadius: 20 },
  texts: { flex: 1 },
  name: { fontSize: 18, lineHeight: 24, fontWeight: '800', color: INK },
  place: { marginTop: 2, fontSize: 15, color: SOFT },
});
