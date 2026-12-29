import { StyleSheet, View } from 'react-native';
import { AppText, useLook } from './Look';

// Lời chào, đổi ngay theo họ tên, ngôn ngữ, cỡ chữ và màu
export default function Greeting({ name, email }) {
  const { colors, t } = useLook();
  return (
    <View style={[styles.box, { backgroundColor: colors.accent }]} testID="Greeting">
      <AppText size={18} color="onAccent">{t.hello}</AppText>
      <AppText size={38} bold color="onAccent" accessibilityRole="header">{name.trim() || t.title}</AppText>
      {email.trim() !== '' && <AppText size={16} color="onAccent" style={styles.email}>{email.trim()}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { minHeight: 190, justifyContent: 'flex-end', padding: 26, borderRadius: 40 },
  email: { marginTop: 4 },
});
