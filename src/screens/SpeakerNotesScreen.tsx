import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, SafeAreaView,
} from 'react-native';
import { usePresentation } from '../context/PresentationContext';
import Header from '../components/Header';
import { theme } from '../theme/theme';

const SpeakerNotesScreen = ({ navigation }: any) => {
  const { schedule } = usePresentation();

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Summary" onBack={() => navigation.goBack()} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Weekly timetable summary</Text>
        <Text style={styles.subheading}>Review your generated schedule and export planning details.</Text>

        {schedule.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🗓️</Text>
            <Text style={styles.emptyTitle}>No schedule available</Text>
            <Text style={styles.emptySub}>Generate a timetable in Schedule to view the weekly summary.</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={() => navigation.navigate('Schedule')} activeOpacity={0.85}>
              <Text style={styles.emptyBtnText}>Generate schedule</Text>
            </TouchableOpacity>
          </View>
        ) : (
          schedule.map(slot => (
            <View key={slot.id} style={styles.slotCard}>
              <View style={styles.slotHeader}>
                <Text style={styles.slotTitle}>{slot.title}</Text>
                <Text style={styles.slotMeta}>{slot.day} · {slot.start} - {slot.end}</Text>
              </View>
              <Text style={styles.slotLocation}>{slot.location}</Text>
            </View>
          ))
        )}

        <TouchableOpacity style={styles.ctaBtn} onPress={() => navigation.navigate('Planner')} activeOpacity={0.85}>
          <Text style={styles.ctaBtnText}>Edit courses</Text>
        </TouchableOpacity>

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
  emptySub: { color: theme.colors.textMuted, textAlign: 'center', marginBottom: theme.spacing.xl },
  emptyBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.full, paddingHorizontal: 24, paddingVertical: 12 },
  emptyBtnText: { color: '#fff', fontWeight: theme.fontWeight.bold },

  // Focus mode
  focusContainer: { flex: 1, padding: theme.spacing.md },
  slideCounter: { alignItems: 'center', marginBottom: theme.spacing.md },
  slideCountText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },

  slideCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  slideNumBadge: {
    backgroundColor: theme.colors.primary + '22',
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  slideNumText: { color: theme.colors.primary, fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, letterSpacing: 1 },
  slideTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  slideContent: { color: theme.colors.textMuted, fontSize: theme.fontSize.md, lineHeight: 22 },

  notesCard: {
    flex: 1,
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.secondary + '44',
  },
  notesHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: theme.spacing.sm },
  notesIcon: { fontSize: 16 },
  notesLabel: { color: theme.colors.secondary, fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, letterSpacing: 1 },
  notesText: { color: theme.colors.text, fontSize: theme.fontSize.md, lineHeight: 26 },

  slotCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  slotHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.xs },
  slotTitle: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text, flex: 1, marginRight: theme.spacing.sm },
  slotMeta: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  slotLocation: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: theme.spacing.xs },

  content: { padding: theme.spacing.md },
  heading: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  subheading: { fontSize: theme.fontSize.md, color: theme.colors.textMuted, lineHeight: 22, marginBottom: theme.spacing.lg },
  ctaBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginHorizontal: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  ctaBtnText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },

  navRow: { flexDirection: 'row', gap: 12 },
  navBtn: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  navBtnPrimary: { backgroundColor: theme.colors.primary, borderColor: 'transparent' },
  navBtnDisabled: { opacity: 0.4 },
  navBtnText: { color: theme.colors.text, fontWeight: theme.fontWeight.semiBold },

  // List mode
  listHeading: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    padding: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  slideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  slideRowActive: { borderColor: theme.colors.primary },
  slideRowNum: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: theme.colors.primary + '22',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slideRowNumText: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold },
  slideRowContent: { flex: 1 },
  slideRowTitle: { color: theme.colors.text, fontWeight: theme.fontWeight.semiBold, fontSize: theme.fontSize.md },
  slideRowNotes: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 2 },
  slideRowArrow: { color: theme.colors.textMuted, fontSize: 20 },
});

export default SpeakerNotesScreen;
