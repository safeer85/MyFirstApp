import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../../theme';

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { flexGrow: 1, padding: spacing.lg, paddingTop: 56 },
  header: { marginBottom: 32 },
  eyebrow: { color: '#5265E8', fontSize: 12, fontWeight: '700', letterSpacing: 1.4, marginBottom: 12 },
  title: { color: '#182230', fontSize: typography.title + 8, fontWeight: '700', marginBottom: 8 },
  subtitle: { color: '#667085', fontSize: 16, lineHeight: 24 },
  period: { color: '#475467', fontSize: 14, fontWeight: '600', marginBottom: 12 },
  cards: { gap: 16 },
  card: { backgroundColor: '#FFFFFF', borderColor: '#EAECF0', borderRadius: 16, borderWidth: 1, minHeight: 150, overflow: 'hidden', padding: 20 },
  accent: { borderRadius: 3, height: 4, marginBottom: 20, width: 36 },
  cardLabel: { color: '#667085', fontSize: 15, fontWeight: '600' },
  cardValue: { fontSize: 38, fontWeight: '700', marginTop: 8 },
  sampleNotice: { color: '#667085', fontSize: 13, lineHeight: 19, marginTop: 20 },
  error: { color: '#B42318', fontSize: 15 },
});
