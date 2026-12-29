import { StyleSheet, Switch, View } from 'react-native';
import { AppText, useLook } from './Look';

// Một tùy chọn bật tắt
export default function SwitchRow({ label, value, onChange }) {
  const { colors, t } = useLook();
  return (
    <View style={styles.row} testID="SwitchRow">
      <View style={styles.texts}>
        <AppText size={19} bold>{label}</AppText>
        <AppText size={15} color="soft">{value ? t.on : t.off}</AppText>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={label}
        trackColor={{ false: colors.track, true: colors.accent }}
        thumbColor="#FFFFFF"
        activeThumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  texts: { flex: 1 },
});
