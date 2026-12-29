import { useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import { EMPTY, clean, validate } from '../data/validate';
import Button from './Button';
import FormField from './FormField';

const FIELDS = [
  { key: 'studentId', label: 'Mã sinh viên', placeholder: 'Ví dụ: CDCNTT18B12', autoCapitalize: 'characters', autoCorrect: false, maxLength: 20 },
  { key: 'name', label: 'Họ tên', autoCapitalize: 'words', maxLength: 60 },
  { key: 'className', label: 'Lớp', placeholder: 'Ví dụ: CDCNTT18B', autoCapitalize: 'characters', autoCorrect: false, maxLength: 20 },
  { key: 'email', label: 'Email', placeholder: 'ten@example.com', keyboardType: 'email-address', autoCapitalize: 'none', autoCorrect: false, maxLength: 80 },
  { key: 'hobby', label: 'Sở thích (không bắt buộc)', multiline: true, maxLength: 200 },
];

// Form dùng cho cả tạo mới và cập nhật
export default function ProfileForm({ profile, onSave, onCancel }) {
  const [form, setForm] = useState(profile ?? EMPTY);
  const [errors, setErrors] = useState({});

  const change = (key, value) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: undefined });
  };

  const submit = () => {
    const data = clean(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    Keyboard.dismiss();
    onSave(data);
  };

  return (
    <View style={styles.form} testID="ProfileForm">
      <Text style={styles.title} accessibilityRole="header">{profile ? 'Cập nhật hồ sơ' : 'Tạo hồ sơ cá nhân'}</Text>
      {FIELDS.map(({ key, ...field }) => (
        <FormField key={key} {...field} value={form[key]} error={errors[key]} onChangeText={(value) => change(key, value)} />
      ))}
      <View style={styles.buttons}>
        {onCancel && <Button label="Hủy" light onPress={onCancel} />}
        <Button label="Lưu hồ sơ" onPress={submit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 16 },
  title: { marginTop: 8, fontSize: 34, lineHeight: 41, fontWeight: '800', letterSpacing: -1, color: '#3B0F1E' },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 6 },
});
