import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F7F8FA' },
  centered: { justifyContent: 'center', padding: spacing.lg },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg, paddingVertical: 40 },
  header: { marginBottom: 32 },
  eyebrow: { color: '#5265E8', fontSize: 12, fontWeight: '700', letterSpacing: 1.4, marginBottom: 12 },
  title: { color: '#182230', fontSize: typography.title, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: '#667085', fontSize: 16, lineHeight: 24 },
  field: { marginBottom: 18 },
  label: { color: '#344054', fontSize: 14, fontWeight: '600', marginBottom: 8 },
  input: { backgroundColor: '#FFFFFF', borderColor: '#D0D5DD', borderRadius: 10, borderWidth: 1, color: '#182230', fontSize: 16, minHeight: 52, paddingHorizontal: 14 },
  primaryButton: { alignItems: 'center', backgroundColor: '#5265E8', borderRadius: 10, justifyContent: 'center', marginTop: 8, minHeight: 52 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondaryButton: { alignItems: 'center', backgroundColor: '#5265E8', borderRadius: 10, justifyContent: 'center', marginTop: 24, minHeight: 52 },
  secondaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.65 },
  switchRow: { alignItems: 'center', flexDirection: 'row', gap: 6, justifyContent: 'center', marginTop: 24 },
  switchText: { color: '#667085', fontSize: 14 },
  link: { color: '#5265E8', fontSize: 14, fontWeight: '700' },
});
