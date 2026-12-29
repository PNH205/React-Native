// Bài 04 - Bt01: SettingsApp, cài đặt cá nhân lưu bằng AsyncStorage
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppDialog, { showDialog } from './components/AppDialog';
import Greeting from './components/Greeting';
import { AppText, LookProvider, useLook } from './components/Look';
import OptionPicker from './components/OptionPicker';
import SwitchRow from './components/SwitchRow';
import TextField from './components/TextField';
import ThemePicker from './components/ThemePicker';
import { validEmail } from './data/settings';
import useSettings from './hooks/useSettings';

const LANGUAGES = [
  { id: 'vi', name: 'Tiếng Việt' },
  { id: 'en', name: 'English' },
];

export default function App() {
  const { settings, failed, update, reset } = useSettings();

  // Chờ đọc xong mới hiện, tránh nháy giao diện sáng khi đang dùng giao diện tối
  if (!settings) return <ActivityIndicator style={styles.loading} accessibilityLabel="Đang đọc cài đặt" />;

  return (
    <SafeAreaProvider>
      <StatusBar style={settings.dark ? 'light' : 'dark'} />
      <LookProvider settings={settings}>
        <SettingsScreen settings={settings} failed={failed} update={update} reset={reset} />
      </LookProvider>
      <AppDialog />
    </SafeAreaProvider>
  );
}

function SettingsScreen({ settings, failed, update, reset }) {
  const { colors, t } = useLook();
  const card = [styles.card, { backgroundColor: colors.surface }];

  const askReset = () =>
    showDialog(t.resetTitle, t.resetMessage, [
      { text: t.cancel, style: 'cancel' },
      { text: t.confirm, style: 'destructive', onPress: reset },
    ]);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.page }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <Greeting name={settings.name} email={settings.email} />

        <View style={card}>
          <TextField label={t.name} value={settings.name} onChangeText={(name) => update({ name })} autoCapitalize="words" maxLength={60} />
          <TextField
            label={t.email}
            value={settings.email}
            onChangeText={(email) => update({ email })}
            error={validEmail(settings.email) ? undefined : t.emailError}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={80}
          />
        </View>

        <ThemePicker dark={settings.dark} onChange={(dark) => update({ dark })} />

        <View style={card}>
          <OptionPicker label={t.language} options={LANGUAGES} value={settings.language} onChange={(language) => update({ language })} />
          <OptionPicker
            label={t.fontSize}
            options={[
              { id: 'small', name: t.small, size: 14 },
              { id: 'medium', name: t.medium, size: 17 },
              { id: 'large', name: t.large, size: 20 },
            ]}
            value={settings.fontSize}
            onChange={(fontSize) => update({ fontSize })}
          />
          <SwitchRow label={t.notifications} value={settings.notifications} onChange={(notifications) => update({ notifications })} />
        </View>

        <AppText size={15} color={failed ? 'error' : 'soft'} style={styles.note}>{failed ? t.saveError : t.autoSave}</AppText>
        <Pressable onPress={askReset} accessibilityRole="button" accessibilityLabel={t.reset} style={[styles.reset, { borderColor: colors.text }]}>
          <AppText size={18} bold>{t.reset}</AppText>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1 },
  screen: { flex: 1, alignItems: 'center' },
  scroll: { width: '100%', maxWidth: 540 },
  content: { gap: 12, padding: 16, paddingBottom: 40 },
  card: { gap: 20, padding: 22, borderRadius: 34 },
  note: { marginTop: 6, textAlign: 'center' },
  reset: { minHeight: 60, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderRadius: 30 },
});
