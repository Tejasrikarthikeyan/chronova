import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';
import SchedulerService from '../services/SchedulerService';

const AdminDashboard = ({ navigation }: any) => {
  const { courses, setSchedule } = usePresentation();
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Admin" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>Institution Admin</Text>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Departments')}>
          <Text style={styles.cardTitle}>Departments</Text>
          <Text style={styles.cardSub}>Create and manage departments</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Faculty')}>
          <Text style={styles.cardTitle}>Faculty</Text>
          <Text style={styles.cardSub}>Manage faculty profiles and availability</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Rooms')}>
          <Text style={styles.cardTitle}>Rooms & Labs</Text>
          <Text style={styles.cardSub}>Add classrooms and labs</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: theme.colors.primary }]}
          onPress={() => {
            // generate timetable from existing courses
            const slots = SchedulerService.generateInstitutionTimetable(courses, [], []);
            setSchedule(slots);
            navigation.navigate('Schedule');
          }}
        >
          <Text style={[styles.cardTitle, { color: '#fff' }]}>Generate Timetable</Text>
          <Text style={[styles.cardSub, { color: '#fff' }]}>Create a conflict-free timetable (simple generator)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.md },
  heading: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text, marginBottom: theme.spacing.md },
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg, padding: theme.spacing.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  cardTitle: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  cardSub: { color: theme.colors.textMuted, marginTop: theme.spacing.xs },
});

export default AdminDashboard;
