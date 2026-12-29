import { useEffect, useState } from 'react';
import { Alert, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

let openOnWeb = null;

// Trên điện thoại dùng Alert của hệ thống. Trình duyệt không hỗ trợ Alert.alert nên dùng hộp thoại bên dưới
export function showDialog(title, message, buttons = [{ text: 'Đóng' }]) {
  if (Platform.OS === 'web') openOnWeb?.({ title, message, buttons });
  else Alert.alert(title, message, buttons);
}

export default function AppDialog() {
  const [dialog, setDialog] = useState(null);

  useEffect(() => {
    openOnWeb = setDialog;
    return () => {
      openOnWeb = null;
    };
  }, []);

  if (!dialog) return null;

  const press = (button) => {
    setDialog(null);
    button?.onPress?.();
  };

  return (
    <Modal transparent animationType="fade" onRequestClose={() => press(dialog.buttons.find((b) => b.style === 'cancel'))}>
      <View style={styles.backdrop}>
        <View style={styles.box} testID="AppDialog">
          <Text style={styles.title} accessibilityRole="header">{dialog.title}</Text>
          <Text style={styles.message}>{dialog.message}</Text>
          <View style={styles.row}>
            {dialog.buttons.map((button) => (
              <Pressable
                key={button.text}
                onPress={() => press(button)}
                accessibilityRole="button"
                accessibilityLabel={button.text}
                style={[styles.button, button.style === 'cancel' && styles.cancel, button.style === 'destructive' && styles.danger]}
              >
                <Text style={[styles.label, button.style === 'cancel' && styles.dark]}>{button.text}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  box: { width: '100%', maxWidth: 380, padding: 24, borderRadius: 30, backgroundColor: '#FFFFFF' },
  title: { fontSize: 23, lineHeight: 30, fontWeight: '800', color: '#161616' },
  message: { marginTop: 8, fontSize: 16.5, lineHeight: 25, color: '#484848' },
  row: { flexDirection: 'row', gap: 10, marginTop: 22 },
  button: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, borderRadius: 26, backgroundColor: '#161616' },
  cancel: { backgroundColor: '#ECECEC' },
  danger: { backgroundColor: '#C62828' },
  label: { fontSize: 16.5, fontWeight: '700', color: '#FFFFFF' },
  dark: { color: '#161616' },
});
