import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import AuthScreen from '../screens/AuthScreen';
import SpeakerNotesScreen from '../screens/SpeakerNotesScreen';
import TimerScreen from '../screens/TimerScreen';
import QAScreen from '../screens/QAScreen';
import AdminDashboard from '../screens/AdminDashboard';
import IndividualScheduleNavigator from './IndividualScheduleNavigator';
import TasksScreen from '../screens/TasksScreen';
import AddTaskScreen from '../screens/AddTaskScreen';
import CalendarScreen from '../screens/CalendarScreen';
import UploadScreen from '../screens/UploadScreen';
import ConfidenceScreen from '../screens/ConfidenceScreen';
import LanguageScreen from '../screens/LanguageScreen';
import ClockLocationScreen from '../screens/ClockLocationScreen';
import TimeZoneScreen from '../screens/TimeZoneScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ThemeScreen from '../screens/ThemeScreen';
import { theme } from '../theme/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabIcons: Record<string, string> = {
  Home: '🏠',
  Schedule: '📅',
  Admin: '🏫',
  Personal: '👤',
};

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.textDim,
      tabBarLabelStyle: styles.tabLabel,
      tabBarIcon: ({ focused }) => (
        <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>
          {tabIcons[route.name] || '●'}
        </Text>
      ),
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
    <Tab.Screen name="Admin" component={AdminDashboard} options={{ tabBarLabel: 'Admin' }} />
    <Tab.Screen name="Schedule" component={TimerScreen} options={{ tabBarLabel: 'Schedule' }} />
    <Tab.Screen name="Personal" component={IndividualScheduleNavigator} options={{ tabBarLabel: 'My Schedule' }} />
  </Tab.Navigator>
);

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Courses" component={QAScreen} />
      <Stack.Screen name="Departments" component={require('../screens/DepartmentsScreen').default} />
      <Stack.Screen name="AddDepartment" component={require('../screens/AddDepartmentScreen').default} />
      <Stack.Screen name="Faculty" component={require('../screens/FacultyScreen').default} />
      <Stack.Screen name="AddFaculty" component={require('../screens/AddFacultyScreen').default} />
      <Stack.Screen name="Rooms" component={require('../screens/RoomsScreen').default} />
      <Stack.Screen name="AddRoom" component={require('../screens/AddRoomScreen').default} />
      <Stack.Screen name="Tasks" component={TasksScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="Calendar" component={CalendarScreen} />
      <Stack.Screen name="Summary" component={SpeakerNotesScreen} />
      <Stack.Screen name="Planner" component={UploadScreen} />
      <Stack.Screen name="Confidence" component={ConfidenceScreen} />
      <Stack.Screen name="Language" component={LanguageScreen} />
      <Stack.Screen name="ClockLocation" component={ClockLocationScreen} />
      <Stack.Screen name="TimeZone" component={TimeZoneScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Theme" component={ThemeScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: theme.colors.surface,
    borderTopColor: theme.colors.border,
    borderTopWidth: 1,
    paddingBottom: 4,
    paddingTop: 4,
    height: 60,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
});

export default AppNavigator;
