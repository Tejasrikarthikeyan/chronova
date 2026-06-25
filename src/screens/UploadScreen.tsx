import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, TextInput, Alert, SafeAreaView,
} from 'react-native';
import { usePresentation } from '../context/PresentationContext';
import Header from '../components/Header';
import { theme } from '../theme/theme';

const DAY_OPTIONS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CATEGORY_OPTIONS = ['Core', 'Elective', 'Lab', 'Tutorial'];

const UploadScreen = ({ navigation }: any) => {
  const { addCourse, removeCourse, courses, setSchedule } = usePresentation();
  const [title, setTitle] = useState('');
  const [hours, setHours] = useState('');
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [preferredDays, setPreferredDays] = useState<string[]>(['Mon', 'Wed', 'Fri']);

  const toggleDay = (day: string) => {
    setPreferredDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const handleAddCourse = () => {
    const parsedHours = Number(hours);
    if (!title.trim() || !hours.trim() || Number.isNaN(parsedHours) || parsedHours <= 0) {
      Alert.alert('Missing info', 'Enter a course title and valid hours per week.');
      return;
    }

    addCourse({
      id: `course-${Date.now()}`,
      title: title.trim(),
      hoursPerWeek: parsedHours,
      category,
      preferredDays,
      location: 'Room',
    });
    setTitle('');
    setHours('');
    setPreferredDays(['Mon', 'Wed', 'Fri']);
    setSchedule([]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Course Planner" onBack={() => navigation.goBack()} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Add a new course</Text>
        <Text style={styles.subheading}>Create course entries with hours, category, and preferred days.</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Course title</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Data Structures"
            placeholderTextColor={theme.colors.textDim}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.inlineRow}>
          <View style={[styles.field, { flex: 1, marginRight: 8 }]}> 
            <Text style={styles.label}>Hours / week</Text>
            <TextInput
              style={styles.input}
              placeholder="4"
              placeholderTextColor={theme.colors.textDim}
              keyboardType="numeric"
              value={hours}
              onChangeText={setHours}
            />
          </View>
          <View style={[styles.field, { flex: 1 }]}> 
            <Text style={styles.label}>Category</Text>
            <View style={styles.pillsRow}>
              {CATEGORY_OPTIONS.map(option => (
                <TouchableOpacity
                  key={option}
                  style={[styles.pill, category === option && styles.pillActive]}
                  onPress={() => setCategory(option)}
                >
                  <Text style={[styles.pillText, category === option && styles.pillTextActive]}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Preferred days</Text>
          <View style={styles.daysRow}>
            {DAY_OPTIONS.map(day => (
              <TouchableOpacity
                key={day}
                style={[styles.dayBtn, preferredDays.includes(day) && styles.dayBtnActive]}
                onPress={() => toggleDay(day)}
              >
                <Text style={[styles.dayText, preferredDays.includes(day) && styles.dayTextActive]}>{day}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.addBtn} onPress={handleAddCourse} activeOpacity={0.85}>
          <Text style={styles.addBtnText}>Add course</Text>
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, { marginTop: theme.spacing.lg }]}>Current courses</Text>
        {courses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No courses yet. Add a course to build your schedule.</Text>
          </View>
        ) : (
          courses.map(course => (
            <View key={course.id} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <TouchableOpacity onPress={() => removeCourse(course.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.courseDetail}>{course.hoursPerWeek} hours / week · {course.category}</Text>
              <Text style={styles.courseDetail}>Days: {course.preferredDays.join(', ')}</Text>
            </View>
          ))
        )}

        <View style={{ height: 48 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1 },
  content: { padding: theme.spacing.xl, paddingBottom: 48 },

  heading: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.extraBold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  subheading: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    lineHeight: 24,
    marginBottom: theme.spacing.xl,
  },

  field: { marginBottom: theme.spacing.lg },
  label: { color: theme.colors.textMuted, marginBottom: theme.spacing.xs, fontSize: theme.fontSize.sm },
  input: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.md,
  },
  inlineRow: { flexDirection: 'row', justifyContent: 'space-between', gap: theme.spacing.sm, marginBottom: theme.spacing.lg },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: theme.spacing.sm },
  pill: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  pillActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  pillText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  pillTextActive: { color: '#fff' },
  daysRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: theme.spacing.sm },
  dayBtn: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  dayBtnActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  dayText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  dayTextActive: { color: '#fff' },

  addBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  addBtnText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },

  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  emptyState: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  emptyText: { color: theme.colors.textMuted, textAlign: 'center', fontSize: theme.fontSize.md },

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
});

export default UploadScreen;
