import { Image, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import { INK, ORANGE } from '../theme';

export default function HomeScreen({ navigation }) {
  return (
    <Screen>
      <View style={styles.banner}>
        <Text style={styles.title} accessibilityRole="header">Đặt lịch chăm sóc thú cưng</Text>
        <View style={styles.row}>
          <Text style={styles.text}>Chọn dịch vụ, ngày và giờ chỉ trong một phút.</Text>
          <Image source={services[1].image} style={styles.image} resizeMode="contain" />
        </View>
      </View>
      <Text style={styles.heading}>Dịch vụ</Text>
      {services.map((service) => (
        <ServiceCard key={service.id} {...service} onPress={() => navigation.navigate('ServiceDetail', { serviceId: service.id })} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { padding: 26, paddingBottom: 0, borderRadius: 40, overflow: 'hidden', backgroundColor: ORANGE },
  title: { maxWidth: 300, fontSize: 37, lineHeight: 43, fontWeight: '800', letterSpacing: -1.2, color: INK },
  row: { flexDirection: 'row', gap: 8 },
  text: { flex: 1, marginTop: 12, fontSize: 16, lineHeight: 23, color: INK },
  image: { width: 168, height: 168, marginRight: -18, marginBottom: -22 },
  heading: { marginTop: 10, fontSize: 26, fontWeight: '800', letterSpacing: -0.5, color: INK },
});
