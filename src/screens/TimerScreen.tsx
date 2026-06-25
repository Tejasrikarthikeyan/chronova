import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert
} from 'react-native';
import { usePresentation, Course, ScheduledSlot } from '../context/PresentationContext';
import Header from '../components/Header';
import { theme } from '../theme/theme';

const DAY_ORDER = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TIME_SLOTS = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
const COLORS = ['#4F46E5', '#0EA5E9', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6'];

const parseTime = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours + (minutes / 60);
};

const formatTime = (value: number) => {
  const hours = Math.floor(value);
  const minutes = Math.round((value - hours) * 60);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

const buildSchedule = (courses: Course[]): ScheduledSlot[] => {
  const generated: ScheduledSlot[] = [];
  const dayCounts: Record<string, number> = {};

  courses.forEach((course, index) => {
    const preferred = course.preferredDays.length ? course.preferredDays : DAY_ORDER;
    let remainingHours = course.hoursPerWeek;
    let assignmentIndex = 0;
    while (remainingHours > 0) {
      const sessionHours = remainingHours >= 2 ? 2 : remainingHours;
      const day = preferred[assignmentIndex % preferred.length] || DAY_ORDER[assignmentIndex % DAY_ORDER.length];
      const offset = dayCounts[day] || 0;
      const timeIndex = offset % TIME_SLOTS.length;
      const start = TIME_SLOTS[timeIndex];
      const startValue = parseTime(start);
      const endValue = startValue + sessionHours;
      const end = formatTime(endValue);
      const color = COLORS[index % COLORS.length];

      generated.push({
        id: `${course.id}-${day}-${assignmentIndex}`,
        courseId: course.id,
        title: course.title,
        day,
        start,
        end,
        location: course.location,
        color,
      });

      dayCounts[day] = offset + 1;
      remainingHours -= sessionHours;
      assignmentIndex += 1;
    }
  });

  return generated.sort((a, b) => {
    if (a.day !== b.day) return DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day);
    return parseTime(a.start) - parseTime(b.start);
  });
};

const TimerScreen = ({ navigation }: any) => {
  const { courses, schedule, setSchedule, departments = [], faculty = [] } = usePresentation();
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string | null>(null);
  const [selectedFacultyId, setSelectedFacultyId] = useState<string | null>(null);

  const selectedDepartment = departments.find(d => d.id === selectedDepartmentId);
  const selectedFaculty = faculty.find(f => f.id === selectedFacultyId);

  const pickDepartment = () => {
    if (!departments || departments.length === 0) {
      Alert.alert('No departments', 'There are no departments available. Add one in Admin.');
      return;
    }
    const buttons: any[] = departments.map(d => ({ text: d.name, onPress: () => setSelectedDepartmentId(d.id) }));
    buttons.push({ text: 'None', onPress: () => setSelectedDepartmentId(null) });
    buttons.push({ text: 'Cancel', style: 'cancel' });
    Alert.alert('Select department', undefined, buttons as any);
  };

  const pickFaculty = () => {
    if (!faculty || faculty.length === 0) {
      Alert.alert('No faculty', 'There are no faculty members available. Add one in Admin.');
      return;
    }
    const buttons: any[] = faculty.map(f => ({ text: f.name, onPress: () => setSelectedFacultyId(f.id) }));
    buttons.push({ text: 'None', onPress: () => setSelectedFacultyId(null) });
    buttons.push({ text: 'Cancel', style: 'cancel' });
    Alert.alert('Select faculty', undefined, buttons as any);
  };

  const handleGenerate = () => {
    if (courses.length === 0) return;
    let filteredCourses = courses;
    
    if (selectedDepartmentId) {
      filteredCourses = filteredCourses.filter((c: any) => c.departmentId === selectedDepartmentId);
    }
    if (selectedFacultyId) {
      filteredCourses = filteredCourses.filter((c: any) => c.facultyId === selectedFacultyId);
    }
    
    if (filteredCourses.length === 0) {
      Alert.alert('No courses', 'No courses found for the selected filters.');
      return;
    }

    const generated = buildSchedule(filteredCourses);
    setSchedule(generated);
  };

  const handleClear = () => {
    setSchedule([]);
  };

  const dailySchedule = schedule.reduce<Record<string, ScheduledSlot[]>>((acc, slot) => {
    acc[slot.day] = acc[slot.day] ? [...acc[slot.day], slot] : [slot];
    return acc;
  }, {});

  const totalHours = courses.reduce((sum, course) => sum + course.hoursPerWeek, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Schedule Generator" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Weekly timetable</Text>
        <Text style={styles.subtitle}>
          Generate a balanced schedule from your course list and preferred days.
        </Text>

        <View style={styles.selectorRow}>
          <TouchableOpacity style={styles.selectorBtn} onPress={pickDepartment} activeOpacity={0.85}>
            <Text style={styles.selectorLabel}>Department</Text>
            <Text style={styles.selectorValue}>{selectedDepartment ? selectedDepartment.name : 'Any'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.selectorBtn} onPress={pickFaculty} activeOpacity={0.85}>
            <Text style={styles.selectorLabel}>Faculty</Text>
            <Text style={styles.selectorValue}>{selectedFaculty ? selectedFaculty.name : 'Any'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Courses</Text>
            <Text style={styles.summaryValue}>{courses.length}</Text>
          </View>
          <View style={[styles.summaryCard, styles.summaryCardAlt]}>
            <Text style={styles.summaryLabel}>Weekly hours</Text>
            <Text style={styles.summaryValue}>{totalHours}</Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, courses.length === 0 && styles.actionBtnDisabled]}
            onPress={handleGenerate}
            disabled={courses.length === 0}
            activeOpacity={0.85}
          >
            <Text style={styles.actionBtnText}>Generate schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            onPress={handleClear}
            activeOpacity={0.85}
          >
            <Text style={[styles.actionBtnText, styles.actionBtnTextSecondary]}>Clear schedule</Text>
          </TouchableOpacity>
        </View>

        {courses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyTitle}>No courses yet</Text>
            <Text style={styles.emptySub}>Add courses in Planner to generate your timetable.</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('Planner')} activeOpacity={0.85}>
              <Text style={styles.emptyBtnText}>Add courses</Text>
            </TouchableOpacity>
          </View>
        ) : schedule.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🗓️</Text>
            <Text style={styles.emptyTitle}>Ready to generate</Text>
            <Text style={styles.emptySub}>Tap Generate schedule to create your weekly plan.</Text>
          </View>
        ) : (
          <View style={styles.scheduleGrid}>
            <View style={styles.gridHeader}>
              <View style={styles.timeColumn}>
                <Text style={styles.timeHeaderCell}>Time</Text>
              </View>
              {DAY_ORDER.map(day => (
                <View key={day} style={styles.dayColumn}>
                  <Text style={styles.dayHeaderCell}>{day}</Text>
                </View>
              ))}
            </View>
            {TIME_SLOTS.map(time => (
              <View key={time} style={styles.gridRow}>
                <View style={styles.timeCell}>
                  <Text style={styles.timeText}>{time}</Text>
                </View>
                {DAY_ORDER.map(day => {
                  const slot = dailySchedule[day]?.find(s => s.start === time);
                  return (
                    <View key={`${day}-${time}`} style={[styles.courseCell, slot && { backgroundColor: slot.color + '33' }]} >
                      {slot && (
                        <View>
                          <Text style={styles.cellCourseTitle}>{slot.title}</Text>
                          <Text style={styles.cellTime}>{slot.start}-{slot.end}</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            ))}
            <TouchableOpacity style={styles.summaryButton} onPress={() => navigation.navigate('Summary')} activeOpacity={0.85}>
              <Text style={styles.summaryButtonText}>View summary</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg, alignItems: 'center' },

  title: {
    fontSize: theme.fontSize.display,
    fontWeight: theme.fontWeight.extraBold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
    maxWidth: '90%',
  },

  selectorRow: {
    width: '100%',
    flexDirection: 'column',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  selectorBtn: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectorLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
  },
  selectorValue: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.xs,
  },

  summaryRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.sm,
  },
  summaryCardAlt: { backgroundColor: theme.colors.surface, borderColor: theme.colors.primary + '22' },
  summaryLabel: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginBottom: theme.spacing.xs },
  summaryValue: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text },

  actionRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.xl,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  actionBtnDisabled: { opacity: 0.5 },
  actionBtnSecondary: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
  },
  actionBtnText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  actionBtnTextSecondary: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },

  emptyState: { width: '100%', alignItems: 'center', padding: theme.spacing.xl },
  emptyIcon: { fontSize: 54, marginBottom: theme.spacing.md },
  emptyTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  emptySub: { color: theme.colors.textMuted, textAlign: 'center', marginBottom: theme.spacing.lg, lineHeight: 22 },
  emptyBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.full, paddingHorizontal: 24, paddingVertical: 12 },
  emptyBtnText: { color: '#fff', fontWeight: theme.fontWeight.bold },

  scheduleGrid: { width: '100%' },
  gridHeader: { flexDirection: 'row', marginBottom: theme.spacing.md, borderBottomWidth: 2, borderBottomColor: theme.colors.border, paddingBottom: theme.spacing.sm },
  timeColumn: { width: 60 },
  dayColumn: { flex: 1 },
  timeHeaderCell: { fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.bold, color: theme.colors.text, paddingHorizontal: theme.spacing.xs },
  dayHeaderCell: { fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.bold, color: theme.colors.primary, textAlign: 'center' },
  gridRow: { flexDirection: 'row', marginBottom: theme.spacing.sm, borderBottomWidth: 1, borderBottomColor: theme.colors.border, paddingBottom: theme.spacing.sm },
  timeCell: { width: 60, justifyContent: 'center' },
  timeText: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, paddingHorizontal: theme.spacing.xs },
  courseCell: { flex: 1, minHeight: 60, backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, borderWidth: 1, borderColor: theme.colors.border, padding: theme.spacing.xs, justifyContent: 'center', alignItems: 'center', marginHorizontal: 2 },
  cellCourseTitle: { fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, color: theme.colors.text, textAlign: 'center' },
  cellTime: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, textAlign: 'center', marginTop: 2 },
  summaryButton: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  summaryButtonText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
});

export default TimerScreen;
