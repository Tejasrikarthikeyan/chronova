import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import { Calendar, Agenda } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const ScheduleCalendarScreen = () => {
  const navigation = useNavigation<any>();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Convert tasks to marked dates for Calendar
  const markedDates: any = {
    [selectedDate]: { selected: true, selectedColor: appTheme.colors.primary },
  };

  tasks.forEach(task => {
    if (task.date) {
      if (!markedDates[task.date]) markedDates[task.date] = {};
      markedDates[task.date].marked = true;
      markedDates[task.date].dotColor = task.priority === 'High' ? '#EF4444' : '#F59E0B';
    }
  });

  const selectedTasks = tasks.filter(t => t.date === selectedDate);

  return (
    <View style={styles.container}>
      <Header title="Calendar" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Surface style={styles.calendarContainer} elevation={2}>
          <Calendar
            current={selectedDate}
            onDayPress={(day: any) => setSelectedDate(day.dateString)}
            markedDates={markedDates}
            theme={{
              backgroundColor: appTheme.colors.surface,
              calendarBackground: appTheme.colors.surface,
              textSectionTitleColor: appTheme.colors.textMuted,
              selectedDayBackgroundColor: appTheme.colors.primary,
              selectedDayTextColor: '#ffffff',
              todayTextColor: appTheme.colors.primary,
              dayTextColor: appTheme.colors.text,
              textDisabledColor: appTheme.colors.border,
              dotColor: appTheme.colors.primary,
              selectedDotColor: '#ffffff',
              arrowColor: appTheme.colors.primary,
              monthTextColor: appTheme.colors.text,
              indicatorColor: appTheme.colors.primary,
            }}
          />
        </Surface>

        <View style={styles.agendaSection}>
          <Text variant="titleLarge" style={styles.sectionTitle}>Agenda for {selectedDate}</Text>
          {selectedTasks.length === 0 ? (
             <Text style={styles.emptyText}>No tasks scheduled for this day.</Text>
          ) : (
            selectedTasks.map(task => (
              <Surface key={task.id} style={styles.taskCard} elevation={1}>
                <View style={[styles.priorityIndicator, { backgroundColor: task.priority === 'High' ? '#EF4444' : task.priority === 'Medium' ? '#F59E0B' : '#10B981' }]} />
                <View style={styles.taskContent}>
                  <Text variant="titleMedium" style={styles.taskTitle}>{task.title}</Text>
                  <Text variant="bodySmall" style={styles.taskTime}>{task.time}</Text>
                </View>
              </Surface>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  scroll: { padding: appTheme.spacing.md, paddingBottom: 100 },
  calendarContainer: { borderRadius: 16, overflow: 'hidden', marginBottom: appTheme.spacing.lg },
  agendaSection: { marginTop: appTheme.spacing.sm },
  sectionTitle: { color: appTheme.colors.text, fontWeight: 'bold', marginBottom: appTheme.spacing.md },
  taskCard: { flexDirection: 'row', backgroundColor: appTheme.colors.surface, borderRadius: 12, marginBottom: appTheme.spacing.sm, overflow: 'hidden' },
  priorityIndicator: { width: 6 },
  taskContent: { padding: appTheme.spacing.md, flex: 1 },
  taskTitle: { color: appTheme.colors.text, fontWeight: 'bold' },
  taskTime: { color: appTheme.colors.textMuted, marginTop: 4 },
  emptyText: { color: appTheme.colors.textMuted, fontStyle: 'italic' },
});

export default ScheduleCalendarScreen;
