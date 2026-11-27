// Small shared UI pieces. Every interactive element gets a testID.
// On web, react-native-web turns testID into data-testid (used by Playwright).
// On Android/iOS, testID becomes the element id (used by Maestro).
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

export const colors = {
  bg: '#F4F6FB',
  card: '#FFFFFF',
  primary: '#1B3A8C',
  accent: '#F2B705',
  text: '#1A1A1A',
  muted: '#5A6275',
  error: '#B3261E',
  success: '#1E7B34',
  border: '#D5DAE5',
};

export function Screen({ title, testID, children }: { title: string; testID: string; children: React.ReactNode }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} testID={testID}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {children}
    </ScrollView>
  );
}

export function Card({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

type ButtonProps = {
  label: string;
  testID: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
};

export function Button({ label, testID, onPress, variant = 'primary', disabled }: ButtonProps) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      aria-disabled={!!disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'secondary' && styles.buttonSecondary,
        variant === 'danger' && styles.buttonDanger,
        disabled && styles.buttonDisabled,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[styles.buttonText, variant === 'secondary' && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, testID, ...rest }: { label: string; testID: string } & TextInputProps) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput testID={testID} accessibilityLabel={label} style={styles.input} autoCapitalize="none" {...rest} />
    </View>
  );
}

export function Message({ kind, testID, text }: { kind: 'error' | 'success' | 'info'; testID: string; text: string }) {
  const color = kind === 'error' ? colors.error : kind === 'success' ? colors.success : colors.primary;
  return (
    <Text testID={testID} accessibilityRole={kind === 'error' ? 'alert' : 'text'} style={[styles.message, { color, borderColor: color }]}>
      {text}
    </Text>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingTop: 56, maxWidth: 520, width: '100%', alignSelf: 'center' },
  title: { fontSize: 26, fontWeight: '700', color: colors.primary, marginBottom: 16 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  label: { fontSize: 14, color: colors.muted, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: '#fff' },
  button: { backgroundColor: colors.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  buttonSecondary: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.primary },
  buttonDanger: { backgroundColor: colors.error },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  buttonTextSecondary: { color: colors.primary },
  message: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 12, fontSize: 15 },
  body: { fontSize: 16, color: colors.text, marginBottom: 8 },
  muted: { fontSize: 14, color: colors.muted, marginBottom: 8 },
});
