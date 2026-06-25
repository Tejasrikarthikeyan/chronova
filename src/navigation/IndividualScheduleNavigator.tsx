import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ScheduleDashboardScreen from '../screens/schedule/ScheduleDashboardScreen';
import MyScheduleScreen from '../screens/schedule/MyScheduleScreen';
import ScheduleCalendarScreen from '../screens/schedule/ScheduleCalendarScreen';
import ScheduleTasksScreen from '../screens/schedule/ScheduleTasksScreen';
import ScheduleGoalsScreen from '../screens/schedule/ScheduleGoalsScreen';
import ScheduleRemindersScreen from '../screens/schedule/ScheduleRemindersScreen';
import ScheduleAnalyticsScreen from '../screens/schedule/ScheduleAnalyticsScreen';
import ScheduleAIPlannerScreen from '../screens/schedule/ScheduleAIPlannerScreen';

const Stack = createNativeStackNavigator();

const IndividualScheduleNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ScheduleDashboard" component={ScheduleDashboardScreen} />
      <Stack.Screen name="MySchedule" component={MyScheduleScreen} />
      <Stack.Screen name="Calendar" component={ScheduleCalendarScreen} />
      <Stack.Screen name="Tasks" component={ScheduleTasksScreen} />
      <Stack.Screen name="Goals" component={ScheduleGoalsScreen} />
      <Stack.Screen name="Reminders" component={ScheduleRemindersScreen} />
      <Stack.Screen name="Analytics" component={ScheduleAnalyticsScreen} />
      <Stack.Screen name="AIPlanner" component={ScheduleAIPlannerScreen} />
    </Stack.Navigator>
  );
};

export default IndividualScheduleNavigator;
