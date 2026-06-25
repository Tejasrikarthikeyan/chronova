import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Surface, Button, ActivityIndicator, List } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { addScheduleBlock } from '../../store/scheduleSlice';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const ScheduleAIPlannerScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const pendingTasks = tasks.filter(t => !t.completed);

  const handleGenerate = () => {
    setLoading(true);
    // Simulate AI generation logic
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 2000);
  };

  const handleApply = () => {
    // Generate some blocks based on tasks (Simulated)
    pendingTasks.forEach((task, index) => {
      const startHour = 9 + index * 2;
      dispatch(addScheduleBlock({
        id: `ai-${Date.now()}-${index}`,
        title: `Work on: ${task.title}`,
        startTime: `${startHour < 10 ? '0' : ''}${startHour}:00`,
        endTime: `${startHour + 1 < 10 ? '0' : ''}${startHour + 1}:00`,
        category: task.category || 'AI Planned',
        color: '#8B5CF6',
      }));
    });
    navigation.navigate('MySchedule');
  };

  return (
    <View style={styles.container}>
      <Header title="AI Planner" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        
        <Surface style={styles.card} elevation={2}>
          <Text variant="titleLarge" style={styles.cardTitle}>Optimize Your Day</Text>
          <Text variant="bodyMedium" style={styles.cardDesc}>
            Our AI Planner analyzes your {pendingTasks.length} pending tasks, priorities, and deadlines to generate the optimal daily schedule. It automatically inserts breaks to maximize your productivity.
          </Text>

          {!loading && !generated && (
            <Button mode="contained" onPress={handleGenerate} style={styles.btn} icon="robot-outline">
              Generate Schedule
            </Button>
          )}

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator animating={true} color={appTheme.colors.primary} size="large" />
              <Text style={styles.loadingText}>Analyzing tasks and calculating optimal times...</Text>
            </View>
          )}

          {generated && (
            <View style={styles.resultContainer}>
              <Text style={styles.successText}>✨ Schedule Generated Successfully!</Text>
              <List.Section>
                <List.Subheader style={{color: appTheme.colors.textMuted}}>Suggested Blocks</List.Subheader>
                {pendingTasks.map((task, idx) => (
                  <List.Item
                    key={task.id}
                    title={`Work on: ${task.title}`}
                    description={`${9 + idx * 2}:00 - ${10 + idx * 2}:00`}
                    titleStyle={{color: appTheme.colors.text}}
                    descriptionStyle={{color: appTheme.colors.primary}}
                    left={props => <List.Icon {...props} icon="clock-outline" color={appTheme.colors.textMuted} />}
                  />
                ))}
              </List.Section>
              <Button mode="contained" onPress={handleApply} style={styles.btn}>
                Apply to My Schedule
              </Button>
            </View>
          )}
        </Surface>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  scroll: { padding: appTheme.spacing.md },
  card: { backgroundColor: appTheme.colors.surface, padding: appTheme.spacing.lg, borderRadius: 16 },
  cardTitle: { color: appTheme.colors.text, fontWeight: 'bold', marginBottom: 8 },
  cardDesc: { color: appTheme.colors.textMuted, marginBottom: 24, lineHeight: 22 },
  btn: { backgroundColor: appTheme.colors.primary, paddingVertical: 8 },
  loadingContainer: { alignItems: 'center', marginVertical: 32 },
  loadingText: { color: appTheme.colors.textMuted, marginTop: 16, fontStyle: 'italic' },
  resultContainer: { marginTop: 16 },
  successText: { color: '#10B981', fontWeight: 'bold', fontSize: 16, textAlign: 'center', marginBottom: 16 }
});

export default ScheduleAIPlannerScreen;
