import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';

const CalendarScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Calendar" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>Calendar</Text>
        <Text style={styles.sub}>Weekly/monthly view and sync options (Google/Outlook).</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.md },
  heading: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text, marginBottom: theme.spacing.md },
  sub: { color: theme.colors.textMuted },
});

export default CalendarScreen;
