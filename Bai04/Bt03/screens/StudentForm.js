import { useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import ChipBar from '../components/ChipBar';
import FormField from '../components/FormField';
import ScreenTitle from '../components/ScreenTitle';
import { EMPTY, formatScore, toStudent, validateStudent } from '../db/validate';
import useBack from '../hooks/useBack';

const FIELDS = [
  { key: 'code', label: 'Mã sinh viên', autoCapitalize: 'characters', autoCorrect: false, maxLength: 20 },
  { key: 'fullname', label: 'Họ tên', autoCapitalize: 'words', maxLength: 60 },
  { key: 'score', label: 'Điểm (0 đến 10)', keyboardType: 'decimal-pad', maxLength: 5 },
  { key: 'email', label: 'Email (không bắt buộc)', keyboardType: 'email-address', autoCapitalize: 'none', autoCorrect: false, maxLength: 80 },
  { key: 'phone', label: 'Điện thoại (không bắt buộc)', keyboardType: 'phone-pad', maxLength: 15 },
];

const toForm = (s) => ({ classId: s.class_id, code: s.code, fullname: s.fullname, email: s.email, phone: s.phone, score: String(s.score).replace('.', ',') });

// student là null khi thêm mới
export default function StudentForm({ student, classes, defaultClassId, onSave, onDelete, onClose, onError }) {
  const [form, setForm] = useState(student ? toForm(student) : { ...EMPTY, classId: defaultClassId });
  const [errors, setErrors] = useState({});
  useBack(onClose);

  const change = (key, value) => {
    setForm((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: undefined }));
  };

  const submit = async () => {
    try {
      const data = toStudent(form);
      const found = await validateStudent(data, student?.id);
      setErrors(found);
      if (Object.keys(found).length > 0) return;
      Keyboard.dismiss();
      await onSave(data);
    } catch (error) {
      onError(error);
    }
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <ScreenTitle title={student ? 'Sửa sinh viên' : 'Thêm sinh viên'} onBack={onClose} />
      <View>
        <Text style={styles.label}>Lớp</Text>
        <ChipBar label="Lớp" items={classes} value={form.classId} onChange={(value) => change('classId', value)} />
        {errors.classId && <Text style={styles.error}>{errors.classId}</Text>}
      </View>
      <View style={styles.fields}>
        {FIELDS.map(({ key, ...field }) => (
          <FormField key={key} {...field} value={form[key]} error={errors[key]} onChangeText={(value) => change(key, value)} />
        ))}
        <Button label="Lưu sinh viên" onPress={submit} />
        {student && <Button label="Xóa sinh viên" danger onPress={() => onDelete(student)} />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  page: { gap: 14, paddingTop: 10, paddingBottom: 40 },
  label: { marginBottom: 6, paddingHorizontal: 20, fontSize: 16, fontWeight: '700', color: '#1C1230' },
  error: { marginTop: 5, paddingHorizontal: 20, fontSize: 15, fontWeight: '600', color: '#B3261E' },
  fields: { gap: 14, paddingHorizontal: 20 },
});
