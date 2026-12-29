import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../components/Button';
import DateSelector from '../components/DateSelector';
import Screen from '../components/Screen';
import TimeSlot from '../components/TimeSlot';
import { isTaken, nextDays } from '../data/dates';
import { TIMES, findService } from '../data/services';
import { INK, LINE, SOFT } from '../theme';

const dates = nextDays();

export default function BookingScreen({ navigation, route }) {
  const { serviceId } = route.params;
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState('');
  const [customer, setCustomer] = useState('');
  const [errors, setErrors] = useState({});

  const chooseDate = (next) => {
    setDate(next);
    // Giờ đang chọn có thể đã kín ở ngày mới
    if (time && isTaken(next, TIMES.indexOf(time))) setTime('');
  };

  const next = () => {
    const found = {};
    if (!time) found.time = 'Vui lòng chọn giờ hẹn';
    if (!customer.trim()) found.customer = 'Vui lòng nhập tên khách hàng';
    setErrors(found);
    if (Object.keys(found).length === 0) navigation.navigate('Confirmation', { serviceId, date, time, customer: customer.trim() });
  };

  return (
    <Screen title={findService(serviceId).name} onBack={() => navigation.goBack()} footer={<Button label="Xem lại lịch hẹn" onPress={next} />}>
      <Text style={styles.heading}>Ngày nào?</Text>
      <DateSelector dates={dates} value={date} onChange={chooseDate} />

      <Text style={styles.heading}>Mấy giờ?</Text>
      <View style={styles.times}>
        {TIMES.map((item, i) => (
          <TimeSlot
            key={item}
            time={item}
            selected={item === time}
            taken={isTaken(date, i)}
            onPress={() => {
              setTime(item);
              setErrors({ ...errors, time: undefined });
            }}
          />
        ))}
      </View>
      {errors.time && <Text style={styles.error}>{errors.time}</Text>}

      <Text style={styles.heading}>Tên khách hàng</Text>
      <TextInput
        value={customer}
        onChangeText={(text) => {
          setCustomer(text);
          setErrors({ ...errors, customer: undefined });
        }}
        placeholder="Ví dụ: Ngọc Hiếu"
        placeholderTextColor={SOFT}
        maxLength={50}
        accessibilityLabel="Tên khách hàng"
        style={[styles.input, errors.customer && styles.inputError]}
      />
      {errors.customer && <Text style={styles.error}>{errors.customer}</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { marginTop: 8, fontSize: 25, fontWeight: '800', letterSpacing: -0.5, color: INK },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  input: { height: 60, paddingHorizontal: 22, borderRadius: 30, borderWidth: 2, borderColor: LINE, outlineWidth: 0, outlineStyle: 'solid', fontSize: 17, color: INK },
  inputError: { borderColor: '#C2210F' },
  error: { marginTop: -8, fontSize: 15, fontWeight: '600', color: '#C2210F' },
});
