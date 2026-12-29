import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookingSummary from '../components/BookingSummary';
import Button from '../components/Button';
import Screen from '../components/Screen';
import { findService } from '../data/services';
import { INK, SOFT } from '../theme';

export default function ConfirmationScreen({ navigation, route }) {
  const { serviceId, date, time, customer, confirmed } = route.params;
  const summary = <BookingSummary service={findService(serviceId)} date={date} time={time} customer={customer} />;

  // Xác nhận xong thì chỉ còn trang chủ ở phía sau, không quay lại sửa được nữa
  const confirm = () =>
    navigation.reset({
      index: 1,
      routes: [{ name: 'Home' }, { name: 'Confirmation', params: { ...route.params, confirmed: true } }],
    });

  if (confirmed) {
    return (
      <Screen footer={<Button label="Về trang chủ" onPress={() => navigation.goBack()} />}>
        <View style={styles.check}>
          <Ionicons name="checkmark" size={52} color={INK} />
        </View>
        <Text style={styles.title} accessibilityRole="header">Đã đặt lịch!</Text>
        <Text style={styles.text}>Hẹn gặp {customer} đúng giờ. Đây là lịch hẹn giả lập.</Text>
        {summary}
      </Screen>
    );
  }

  return (
    <Screen
      title="Xem lại lịch hẹn"
      onBack={() => navigation.goBack()}
      footer={
        <>
          <Button label="Thay đổi lịch hẹn" light onPress={() => navigation.goBack()} />
          <Button label="Xác nhận" onPress={confirm} />
        </>
      }
    >
      <Text style={styles.text}>Kiểm tra thông tin rồi bấm Xác nhận.</Text>
      {summary}
    </Screen>
  );
}

const styles = StyleSheet.create({
  check: { width: 96, height: 96, marginTop: 18, borderRadius: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: '#7FE0A7' },
  title: { fontSize: 42, lineHeight: 50, fontWeight: '800', letterSpacing: -1.3, color: INK },
  text: { fontSize: 17, lineHeight: 25, color: SOFT },
});
