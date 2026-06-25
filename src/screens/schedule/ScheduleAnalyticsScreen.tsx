import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';
const screenWidth = Dimensions.get('window').width;

const ScheduleAnalyticsScreen = () => {
  const navigation = useNavigation<any>();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.filter(t => !t.completed).length;

  const pieData = [
    { x: 'Completed', y: completedCount || 1 },
    { x: 'Pending', y: pendingCount || 1 },
  ];

  const barData = [
    { day: 'Mon', hours: 4 },
    { day: 'Tue', hours: 6 },
    { day: 'Wed', hours: 5 },
    { day: 'Thu', hours: 8 },
    { day: 'Fri', hours: 3 },
  ];

  return (
    <View style={styles.container}>
      <Header title="Analytics" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        
        <Surface style={styles.card} elevation={1}>
          <Text variant="titleMedium" style={styles.cardTitle}>Task Completion Status</Text>
          <View style={styles.chartWrapper}>
            <View style={{ width: screenWidth - 64, height: 250, alignItems: 'center', justifyContent: 'center' }}>
              <Text>Chart placeholder (Pie)</Text>
            </View>
          </View>
        </Surface>

        <Surface style={styles.card} elevation={1}>
          <Text variant="titleMedium" style={styles.cardTitle}>Productive Hours (This Week)</Text>
          <View style={styles.chartWrapper}>
            <View style={{ width: screenWidth - 64, height: 250, alignItems: 'center', justifyContent: 'center' }}>
              <Text>Chart placeholder (Bar)</Text>
            </View>
          </View>
        </Surface>

        <View style={styles.statsGrid}>
          <Surface style={styles.statBox} elevation={1}>
            <Text style={styles.statLabel}>Most Productive Hour</Text>
            <Text style={styles.statValue}>10:00 AM</Text>
          </Surface>
          <Surface style={styles.statBox} elevation={1}>
            <Text style={styles.statLabel}>Avg. Focus Time</Text>
            <Text style={styles.statValue}>4h 30m</Text>
          </Surface>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  scroll: { padding: appTheme.spacing.md, paddingBottom: 100 },
  card: { backgroundColor: appTheme.colors.surface, borderRadius: 16, padding: appTheme.spacing.md, marginBottom: appTheme.spacing.md },
  cardTitle: { color: appTheme.colors.text, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  chartWrapper: { alignItems: 'center', justifyContent: 'center', marginLeft: -20 },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { backgroundColor: appTheme.colors.surface, borderRadius: 12, padding: appTheme.spacing.md, width: '48%', alignItems: 'center' },
  statLabel: { color: appTheme.colors.textMuted, fontSize: 12, marginBottom: 4, textAlign: 'center' },
  statValue: { color: appTheme.colors.primary, fontSize: 18, fontWeight: 'bold' }
});

export default ScheduleAnalyticsScreen;
