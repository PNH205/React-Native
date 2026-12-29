import { createContext, useContext } from 'react';
import { StyleSheet, Text } from 'react-native';
import { DARK, LIGHT, SCALES } from '../data/settings';
import { TEXTS } from '../data/texts';

const LookContext = createContext(null);

// Chia sẻ màu, cỡ chữ và ngôn ngữ cho mọi component bên trong
export function LookProvider({ settings, children }) {
  const value = { colors: settings.dark ? DARK : LIGHT, scale: SCALES[settings.fontSize], t: TEXTS[settings.language] };
  return <LookContext.Provider value={value}>{children}</LookContext.Provider>;
}

export const useLook = () => useContext(LookContext);

// Chữ tự đổi theo cỡ chữ và màu của giao diện
export function AppText({ size = 17, bold, color = 'text', style, ...props }) {
  const { colors, scale } = useLook();
  const fontSize = size * scale;
  return <Text style={[{ fontSize, lineHeight: fontSize * 1.35, color: colors[color] }, bold && styles.bold, style]} {...props} />;
}

const styles = StyleSheet.create({
  bold: { fontWeight: '800', letterSpacing: -0.4 },
});
