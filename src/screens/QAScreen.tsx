import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, SafeAreaView,
} from 'react-native';
import { usePresentation } from '../context/PresentationContext';
import Header from '../components/Header';
import { theme } from '../theme/theme';

const QAScreen = ({ navigation }: any) => {
  const { courses, removeCourse } = usePresentation();

  if (courses.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header title="Courses" onBack={() => navigation.goBack()} />
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📚</Text>
          <Text style={styles.emptyTitle}>No courses added</Text>
          <Text style={styles.emptySub}>Use Planner to add your first course and preferred days.</Text>
          <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('Planner')} activeOpacity={0.85}>
            <Text style={styles.emptyBtnText}>Add course</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Courses" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {courses.map(course => (
          <View key={course.id} style={styles.courseCard}>
            <View style={styles.courseHeader}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <TouchableOpacity onPress={() => removeCourse(course.id)}>
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.courseDetail}>{course.hoursPerWeek} hrs / week · {course.category}</Text>
            <Text style={styles.courseDetail}>Days: {course.preferredDays.join(', ')}</Text>
            <Text style={styles.courseDetail}>Location: {course.location}</Text>
          </View>
        ))}
        <View style={styles.actionFooter}>
          <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('Planner')} activeOpacity={0.85}>
            <Text style={styles.addBtnText}>Add another course</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1 },
  content: { padding: theme.spacing.md },

  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.xl },
  emptyIcon: { fontSize: 56, marginBottom: theme.spacing.md },
  emptyTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  emptySub: { color: theme.colors.textMuted, textAlign: 'center', marginBottom: theme.spacing.xl },
  emptyBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.full, paddingHorizontal: 24, paddingVertical: 12 },
  emptyBtnText: { color: '#fff', fontWeight: theme.fontWeight.bold },

  searchRow: { paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm },
  searchInput: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
  },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterTabActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  filterTabText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  filterTabTextActive: { color: '#fff', fontWeight: theme.fontWeight.semiBold },

  courseCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  courseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.sm },
  courseTitle: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, flex: 1, marginRight: theme.spacing.sm },
  courseDetail: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginBottom: theme.spacing.xs },
  removeText: { color: theme.colors.danger, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.bold },
  actionFooter: { padding: theme.spacing.md },
  addBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  addBtnText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },

  noResults: { paddingVertical: theme.spacing.xxl, alignItems: 'center' },
  noResultsText: { color: theme.colors.textMuted, fontSize: theme.fontSize.md },
});

export default QAScreen;
