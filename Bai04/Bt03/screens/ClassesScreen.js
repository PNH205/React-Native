import { useState } from 'react';
import { FlatList, Keyboard, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import ClassCard from '../components/ClassCard';
import FormField from '../components/FormField';
import ScreenTitle from '../components/ScreenTitle';
import { classNameExists } from '../db/classes';

export default function ClassesScreen({ classes, onOpen, onSave, onDelete, onError }) {
  const [editing, setEditing] = useState(null); // null, hoặc { id, name } với id là null khi thêm
  const [error, setError] = useState('');

  const edit = (value) => {
    setEditing(value);
    setError('');
  };

  const submit = async () => {
    const name = editing.name.trim().replace(/\s+/g, ' ');
    try {
      if (!name) setError('Vui lòng nhập tên lớp');
      else if (await classNameExists(name, editing.id ?? 0)) setError('Tên lớp đã có');
      else {
        Keyboard.dismiss();
        await onSave(editing.id, name);
        edit(null);
      }
    } catch (e) {
      onError(e);
    }
  };

  return (
    <View style={styles.screen}>
      <ScreenTitle title="Lớp học" onAdd={() => edit({ id: null, name: '' })} addLabel="Thêm lớp" />
      {editing && (
        <View style={styles.form} testID="ClassForm">
          <FormField label={editing.id ? 'Tên mới của lớp' : 'Tên lớp mới'} value={editing.name} error={error} autoFocus maxLength={50} onChangeText={(name) => edit({ ...editing, name })} onSubmitEditing={submit} />
          <View style={styles.buttons}>
            <View style={styles.half}><Button label="Đóng" danger onPress={() => edit(null)} /></View>
            <View style={styles.half}><Button label="Lưu lớp" onPress={submit} /></View>
          </View>
        </View>
      )}
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={classes}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Chưa có lớp nào. Bấm dấu cộng để thêm.</Text>}
        renderItem={({ item }) => <ClassCard item={item} onOpen={() => onOpen(item.id)} onEdit={() => edit({ id: item.id, name: item.name })} onDelete={() => onDelete(item)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, gap: 10, paddingTop: 10 },
  form: { gap: 12, marginHorizontal: 20 },
  buttons: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  list: { flex: 1 },
  content: { gap: 10, paddingHorizontal: 20, paddingBottom: 20 },
  empty: { paddingTop: 10, fontSize: 18, lineHeight: 27, color: '#5A5070' },
});
