import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Surface, Switch, List, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const ScheduleRemindersScreen = () => {
  const navigation = useNavigation<any>();
  
  const [reminders, setReminders] = useState({
    pushNotifications: true,
    taskDeadlines: true,
    dailyGoals: true,
    eventStart: false,
    aiSuggestions: true,
  });

  const toggleSwitch = (key: keyof typeof reminders) => {
    setReminders(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      <Header title="Reminders" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Surface style={styles.card} elevation={1}>
          <List.Item
            title="Push Notifications"
            description="Allow Chronova to send push notifications"
            titleStyle={styles.title}
            descriptionStyle={styles.desc}
            right={() => <Switch value={reminders.pushNotifications} onValueChange={() => toggleSwitch('pushNotifications')} color={appTheme.colors.primary} />}
          />
          <Divider style={styles.divider} />
          <List.Item
            title="Task Deadlines"
            description="Remind me 1 hour before a task is due"
            titleStyle={styles.title}
            descriptionStyle={styles.desc}
            right={() => <Switch value={reminders.taskDeadlines} onValueChange={() => toggleSwitch('taskDeadlines')} color={appTheme.colors.primary} disabled={!reminders.pushNotifications} />}
          />
          <Divider style={styles.divider} />
          <List.Item
            title="Daily Goals"
            description="Morning reminder for daily goals"
            titleStyle={styles.title}
            descriptionStyle={styles.desc}
            right={() => <Switch value={reminders.dailyGoals} onValueChange={() => toggleSwitch('dailyGoals')} color={appTheme.colors.primary} disabled={!reminders.pushNotifications} />}
          />
          <Divider style={styles.divider} />
          <List.Item
            title="Event Start"
            description="Notify me 15 mins before a schedule block starts"
            titleStyle={styles.title}
            descriptionStyle={styles.desc}
            right={() => <Switch value={reminders.eventStart} onValueChange={() => toggleSwitch('eventStart')} color={appTheme.colors.primary} disabled={!reminders.pushNotifications} />}
          />
          <Divider style={styles.divider} />
          <List.Item
            title="AI Planner Suggestions"
            description="Get notifications when AI optimizes your schedule"
            titleStyle={styles.title}
            descriptionStyle={styles.desc}
            right={() => <Switch value={reminders.aiSuggestions} onValueChange={() => toggleSwitch('aiSuggestions')} color={appTheme.colors.primary} disabled={!reminders.pushNotifications} />}
          />
        </Surface>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  scroll: { padding: appTheme.spacing.md },
  card: { backgroundColor: appTheme.colors.surface, borderRadius: 16, overflow: 'hidden' },
  title: { color: appTheme.colors.text, fontWeight: 'bold' },
  desc: { color: appTheme.colors.textMuted },
  divider: { backgroundColor: appTheme.colors.border }
});

export default ScheduleRemindersScreen;
