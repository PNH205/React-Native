import { Image, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import Screen from '../components/Screen';
import { findService, formatPrice } from '../data/services';
import { INK } from '../theme';

export default function ServiceDetailScreen({ navigation, route }) {
  const service = findService(route.params.serviceId);
  return (
    <Screen
      title="Chi tiết dịch vụ"
      color={service.color}
      onBack={() => navigation.goBack()}
      footer={<Button label="Đặt lịch" onPress={() => navigation.navigate('Booking', { serviceId: service.id })} />}
    >
      <Image source={service.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.name} accessibilityRole="header">{service.name}</Text>
      <Text style={styles.price}>{formatPrice(service.price)}, {service.minutes} phút</Text>
      <Text style={styles.text}>{service.description}</Text>
      <View style={styles.steps}>
        {service.steps.map((step, i) => (
          <View key={step} style={styles.step}>
            <Text style={styles.number}>{i + 1}</Text>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 230 },
  name: { fontSize: 42, lineHeight: 50, fontWeight: '800', letterSpacing: -1.4, color: INK },
  price: { marginTop: -10, fontSize: 19, fontWeight: '700', color: INK },
  text: { fontSize: 18, lineHeight: 27, color: INK },
  steps: { gap: 10 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  number: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden', lineHeight: 40, fontSize: 17, fontWeight: '800', textAlign: 'center', color: INK, backgroundColor: '#FFFFFF' },
  stepText: { flex: 1, fontSize: 17, color: INK },
});
