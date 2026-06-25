import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Text, Card, Avatar, ProgressBar, IconButton, useTheme, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const ScheduleDashboardScreen = () => {
  const navigation = useNavigation<any>();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  const blocks = useSelector((state: RootState) => state.schedule.blocks);
  const goals = useSelector((state: RootState) => state.goals.goals);
  
  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);
  
  const todayGoal = goals.find(g => g.type === 'Daily');
  const productivityScore = todayGoal ? todayGoal.progress / 100 : 0;

  // Animation for cards
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Header title="Schedule" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          
          <View style={styles.headerRow}>
            <View>
              <Text variant="headlineMedium" style={styles.greeting}>Good Morning!</Text>
              <Text variant="bodyMedium" style={styles.subGreeting}>Let's make today productive.</Text>
            </View>
            <Avatar.Icon size={56} icon="account-circle" style={styles.avatar} />
          </View>

          {/* Productivity Summary */}
          <Card style={styles.card} mode="elevated">
            <Card.Content>
              <Text variant="titleMedium" style={styles.cardTitle}>Daily Productivity</Text>
              <ProgressBar progress={productivityScore} color={appTheme.colors.primary} style={styles.progressBar} />
              <Text variant="bodySmall" style={styles.progressText}>{Math.round(productivityScore * 100)}% of daily goals achieved</Text>
            </Card.Content>
          </Card>

          {/* Quick Actions Grid */}
          <View style={styles.grid}>
            <QuickAction icon="calendar-month" label="Calendar" onPress={() => navigation.navigate('Calendar')} color="#3B82F6" />
            <QuickAction icon="format-list-checks" label="Tasks" onPress={() => navigation.navigate('Tasks')} color="#10B981" />
            <QuickAction icon="target" label="Goals" onPress={() => navigation.navigate('Goals')} color="#F59E0B" />
            <QuickAction icon="robot-outline" label="AI Planner" onPress={() => navigation.navigate('AIPlanner')} color="#8B5CF6" />
          </View>

          {/* Today's Schedule */}
          <View style={styles.sectionHeader}>
            <Text variant="titleLarge" style={styles.sectionTitle}>Today's Schedule</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MySchedule')}><Text style={styles.seeAll}>Manage</Text></TouchableOpacity>
          </View>
          {blocks.length === 0 ? (
             <Text style={styles.emptyText}>No events scheduled for today.</Text>
          ) : (
            blocks.map(block => (
              <Surface key={block.id} style={[styles.blockSurface, { borderLeftColor: block.color }]} elevation={1}>
                <View style={styles.blockInfo}>
                  <Text variant="titleMedium" style={styles.blockTitle}>{block.title}</Text>
                  <Text variant="bodySmall" style={styles.blockTime}>{block.startTime} - {block.endTime}</Text>
                </View>
                <IconButton icon="dots-vertical" size={20} onPress={() => {}} />
              </Surface>
            ))
          )}

          {/* Pending Tasks */}
          <View style={styles.sectionHeader}>
            <Text variant="titleLarge" style={styles.sectionTitle}>Pending Tasks ({pendingTasks.length})</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Tasks')}><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
          </View>
          {pendingTasks.slice(0, 3).map(task => (
            <Card key={task.id} style={styles.taskCard} mode="outlined">
              <Card.Title 
                title={task.title} 
                subtitle={`${task.time} • ${task.priority} Priority`} 
                left={(props) => <Avatar.Icon {...props} icon="circle-outline" style={{backgroundColor: 'transparent'}} color={task.priority === 'High' ? '#EF4444' : '#F59E0B'} />}
              />
            </Card>
          ))}
          
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const QuickAction = ({ icon, label, onPress, color }: any) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
    <Surface style={[styles.actionIconWrapper, { backgroundColor: color + '20' }]} elevation={0}>
      <IconButton icon={icon} iconColor={color} size={28} style={{margin: 0}} />
    </Surface>
    <Text variant="labelMedium" style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  scroll: { padding: appTheme.spacing.md, paddingBottom: 100 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: appTheme.spacing.xl, marginTop: appTheme.spacing.sm },
  greeting: { color: appTheme.colors.text, fontWeight: 'bold' },
  subGreeting: { color: appTheme.colors.textMuted },
  avatar: { backgroundColor: appTheme.colors.surface },
  card: { backgroundColor: appTheme.colors.surface, marginBottom: appTheme.spacing.xl, borderRadius: 16 },
  cardTitle: { color: appTheme.colors.text, marginBottom: appTheme.spacing.md },
  progressBar: { height: 8, borderRadius: 4, backgroundColor: appTheme.colors.border },
  progressText: { color: appTheme.colors.textMuted, marginTop: appTheme.spacing.sm, textAlign: 'right' },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: appTheme.spacing.xl },
  actionBtn: { alignItems: 'center', width: '22%' },
  actionIconWrapper: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  actionLabel: { color: appTheme.colors.text, textAlign: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: appTheme.spacing.md, marginTop: appTheme.spacing.sm },
  sectionTitle: { color: appTheme.colors.text, fontWeight: 'bold' },
  seeAll: { color: appTheme.colors.primary, fontWeight: 'bold' },
  blockSurface: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: appTheme.colors.surface, padding: appTheme.spacing.md, borderRadius: 12, marginBottom: appTheme.spacing.sm, borderLeftWidth: 4 },
  blockInfo: { flex: 1 },
  blockTitle: { color: appTheme.colors.text, fontWeight: 'bold' },
  blockTime: { color: appTheme.colors.textMuted, marginTop: 4 },
  taskCard: { backgroundColor: appTheme.colors.surface, marginBottom: appTheme.spacing.sm, borderColor: appTheme.colors.border },
  emptyText: { color: appTheme.colors.textMuted, fontStyle: 'italic', marginBottom: appTheme.spacing.md },
});

export default ScheduleDashboardScreen;
