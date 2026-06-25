import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, SafeAreaView,
} from 'react-native';
import { usePresentation } from '../context/PresentationContext';
import ScoreCard from '../components/ScoreCard';
import Header from '../components/Header';
import { theme } from '../theme/theme';

const ConfidenceScreen = ({ navigation }: any) => {
  const { courses, schedule } = usePresentation();
  const totalHours = courses.reduce((sum, course) => sum + course.hoursPerWeek, 0);
  const dayCounts = schedule.reduce<Record<string, number>>((acc, slot) => {
    acc[slot.day] = (acc[slot.day] || 0) + 1;
    return acc;
  }, {});
  const busiestDay = Object.keys(dayCounts).sort((a, b) => (dayCounts[b] || 0) - (dayCounts[a] || 0))[0] || 'None';
  const averageHours = totalHours ? Math.round(totalHours / 5) : 0;
  const balanceScore = schedule.length > 0 ? Math.max(50, 100 - Math.abs((dayCounts[busiestDay] || 0) - (schedule.length / 5)) * 8) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Insights" onBack={() => navigation.goBack()} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Schedule insights</Text>
        <Text style={styles.subheading}>Review your weekly workload and keep your days balanced.</Text>

        <View style={styles.cardsRow}>
          <ScoreCard label="Total hours" score={Math.min(totalHours, 100)} size="large" />
          <ScoreCard label="Balance" score={balanceScore} size="large" />
        </View>

        <View style={styles.detailRow}>
          <View style={styles.detailCard}>
            <Text style={styles.detailLabel}>Courses</Text>
            <Text style={styles.detailValue}>{courses.length}</Text>
          </View>
          <View style={[styles.detailCard, styles.detailCardAlt]}>
            <Text style={styles.detailLabel}>Avg / day</Text>
            <Text style={styles.detailValue}>{averageHours}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current pattern</Text>
          <Text style={styles.sectionText}>Busiest day: {busiestDay}</Text>
          <Text style={styles.sectionText}>Total weekly hours: {totalHours}</Text>
          <Text style={styles.sectionText}>Scheduled slots: {schedule.length}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommendations</Text>
          <View style={styles.recommendationItem}>
            <Text style={styles.recommendationBullet}>•</Text>
            <Text style={styles.recommendationText}>Spread sessions across the week when possible for better focus.</Text>
          </View>
          <View style={styles.recommendationItem}>
            <Text style={styles.recommendationBullet}>•</Text>
            <Text style={styles.recommendationText}>Use Planner to update course durations or preferred days.</Text>
          </View>
          <View style={styles.recommendationItem}>
            <Text style={styles.recommendationBullet}>•</Text>
            <Text style={styles.recommendationText}>Regenerate your timetable after course changes to keep balance fresh.</Text>
          </View>
        </View>

        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.ctaBtn} onPress={() => navigation.navigate('Planner')} activeOpacity={0.85}>
            <Text style={styles.ctaBtnText}>Edit courses</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ctaBtnSecondary} onPress={() => navigation.navigate('Schedule')} activeOpacity={0.85}>
            <Text style={styles.ctaBtnTextSecondary}>Generate schedule</Text>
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

  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.xl },
  emptyIcon: { fontSize: 56, marginBottom: theme.spacing.md },
  emptyTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  emptySub: { color: theme.colors.textMuted, textAlign: 'center', marginBottom: theme.spacing.xl, lineHeight: 22 },
  emptyBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.full, paddingHorizontal: 24, paddingVertical: 12 },
  emptyBtnText: { color: '#fff', fontWeight: theme.fontWeight.bold },

  hero: { alignItems: 'center', padding: theme.spacing.xl, paddingBottom: theme.spacing.lg },
  gradeCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  gradeText: { fontSize: 36, fontWeight: '800' },
  overallScore: { fontSize: 64, fontWeight: '800', color: theme.colors.text, lineHeight: 72 },
  gradeLabel: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, marginBottom: 4 },
  heroSub: { color: theme.colors.textMuted, fontSize: theme.fontSize.md },


  section: {
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: theme.spacing.md },
  sectionIcon: { fontSize: 18 },
  sectionTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },

  feedbackItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: theme.spacing.sm },
  feedbackDot: { width: 8, height: 8, borderRadius: 4, marginTop: 7 },
  feedbackText: { flex: 1, color: theme.colors.text, fontSize: theme.fontSize.md, lineHeight: 22 },

  suggestionItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: theme.spacing.sm },
  suggestionNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary + '22',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 1,
  },
  suggestionNumText: { color: theme.colors.primary, fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold },
  suggestionText: { flex: 1, color: theme.colors.text, fontSize: theme.fontSize.md, lineHeight: 22 },

  content: { padding: theme.spacing.md },
  heading: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  subheading: { fontSize: theme.fontSize.md, color: theme.colors.textMuted, lineHeight: 22, marginBottom: theme.spacing.lg },
  cardsRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  detailCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  detailCardAlt: { backgroundColor: theme.colors.surface, borderColor: theme.colors.primary + '22' },
  detailLabel: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginBottom: theme.spacing.xs },
  detailValue: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text },
  sectionText: { color: theme.colors.text, fontSize: theme.fontSize.md, lineHeight: 22, marginBottom: theme.spacing.sm },
  recommendationItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: theme.spacing.sm },
  recommendationBullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.primary, marginTop: 6 },
  recommendationText: { flex: 1, color: theme.colors.text, fontSize: theme.fontSize.md, lineHeight: 22 },
  ctaRow: { flexDirection: 'row', gap: theme.spacing.md, paddingHorizontal: theme.spacing.md },
  ctaBtn: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  ctaBtnText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  ctaBtnSecondary: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  ctaBtnTextSecondary: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.medium },
});

export default ConfidenceScreen;
