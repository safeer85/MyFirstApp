import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useDashboardSummary } from '../hooks/useDashboardSummary';
import { styles } from './DashboardScreen.styles';

export function DashboardScreen() {
  const { summary, isLoading, error } = useDashboardSummary();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>ACCIDENT MANAGEMENT</Text>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>A summary of reported road accidents.</Text>
      </View>

      {isLoading && <ActivityIndicator size="large" color="#5265E8" />}
      {error && <Text style={styles.error}>{error}</Text>}
      {summary && (
        <>
          <Text style={styles.period}>{summary.periodLabel}</Text>
          <View style={styles.cards}>
            <SummaryCard label="Total accidents" value={summary.totalAccidents} accent="#5265E8" />
            <SummaryCard label="Deaths" value={summary.totalDeaths} accent="#D04444" />
          </View>
          {summary.isSample && (
            <Text style={styles.sampleNotice}>
              Sample figures for layout preview. Connect the accident reporting API to show live data.
            </Text>
          )}
        </>
      )}
    </ScrollView>
  );
}

function SummaryCard({ label, value, accent }) {
  return (
    <View style={styles.card}>
      <View style={[styles.accent, { backgroundColor: accent }]} />
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={[styles.cardValue, { color: accent }]}>{value.toLocaleString()}</Text>
    </View>
  );
}
