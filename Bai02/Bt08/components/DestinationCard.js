import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { INK, SOFT } from '../theme';
import HeartButton from './HeartButton';

// Một địa điểm trên trang chủ
export default function DestinationCard({ id, name, place, image, season, onPress }) {
  return (
    <View testID="DestinationCard">
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Xem ${name}`} style={({ pressed }) => pressed && styles.pressed}>
        <Image source={image} style={styles.image} resizeMode="cover" />
        <View style={styles.row}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.place}>{place}</Text>
        </View>
        {season && <Text style={styles.season}>Đẹp nhất: {season}</Text>}
      </Pressable>
      <View style={styles.heart}>
        <HeartButton id={id} name={name} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
  image: { width: '100%', height: 220, borderRadius: 32 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 10, marginTop: 12 },
  name: { fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.4, color: INK },
  place: { fontSize: 16, color: INK },
  season: { marginTop: 2, fontSize: 15, color: SOFT },
  heart: { position: 'absolute', top: 14, right: 14 },
});
