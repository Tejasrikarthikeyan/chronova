import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';
import SchedulerService from '../services/SchedulerService';

const TasksScreen = ({ navigation }: any) => {
  const { tasks = [], profile, setSchedule } = usePresentation();
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Tasks" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>Tasks</Text>
        <Text style={styles.sub}>Create and manage personal tasks and priorities.</Text>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('AddTask')}>
          <Text style={styles.cardTitle}>+ Add Task</Text>
        </TouchableOpacity>

        {tasks.length === 0 ? (
          <Text style={{ color: theme.colors.textMuted, marginTop: 12 }}>No tasks yet.</Text>
        ) : (
          tasks.map((t: any) => (
            <View key={t.id} style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
              <Text style={styles.cardTitle}>{t.title}</Text>
              <Text style={{ color: theme.colors.textMuted }}>{t.category}</Text>
            </View>
          ))
        )}

        <TouchableOpacity
          style={[styles.card, { marginTop: 20 }]}
          onPress={() => {
            const slots = SchedulerService.generatePersonalSchedule(tasks, profile);
            setSchedule(slots);
            navigation.navigate('Schedule');
          }}
        >
          <Text style={styles.cardTitle}>Generate Personal Schedule</Text>
          <Text style={styles.sub}>Create a quick schedule from your tasks (stub)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.md },
  heading: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text, marginBottom: theme.spacing.md },
  sub: { color: theme.colors.textMuted },
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg, padding: theme.spacing.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  cardTitle: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
});

export default TasksScreen;
