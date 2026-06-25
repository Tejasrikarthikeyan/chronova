import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Image,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { usePresentation } from '../context/PresentationContext';
import { theme } from '../theme/theme';

const { width } = Dimensions.get('window');

// ─── Infinity Clock Component ────────────────────────────────────────────────
const InfinityClock = () => {
  const [time, setTime] = useState(new Date());
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => setTime(new Date()), 1000);

    // Spin animation for the ring
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        useNativeDriver: true,
      })
    ).start();

    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    return () => clearInterval(timer);
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const period = time.getHours() >= 12 ? 'PM' : 'AM';

  return (
    <View style={clockStyles.wrapper}>
      <Animated.View style={[clockStyles.outerRing, { transform: [{ rotate: spin }] }]}>
        {/* Removed non-existent gradientArc style */}
      </Animated.View>

      {/* Inner static ring */}
      <View style={clockStyles.innerRing} />

      {/* Pulse glow */}
      <Animated.View style={[clockStyles.glowCircle, { transform: [{ scale: pulseAnim }] }]} />

      {/* Time Display */}
      <View style={clockStyles.timeContainer}>
        <View style={clockStyles.timeRow}>
          <Text style={clockStyles.timeText}>{hours}:{minutes}</Text>
          <Text style={clockStyles.period}>{period}</Text>
        </View>
        <Text style={clockStyles.seconds}>{seconds}</Text>
        <Text style={clockStyles.dateText}>{dateStr}</Text>
      </View>

      {/* Infinity symbol decorators */}
      <View style={clockStyles.infinityLeft} />
      <View style={clockStyles.infinityRight} />
    </View>
  );
};

// ─── Menu Drawer Component ────────────────────────────────────────────────────
const MenuDrawer = ({ visible, onClose, navigation }: any) => {
  const slideAnim = useRef(new Animated.Value(-320)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 0 : -320,
      duration: 280,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  const menuItems = [
    { icon: '🌍', label: 'Language', action: () => navigation.navigate('Language') },
    { icon: '🕐', label: 'Clock Location', action: () => navigation.navigate('ClockLocation') },
    { icon: '🗓️', label: 'Time Zone', action: () => navigation.navigate('TimeZone') },
    { icon: '🔔', label: 'Notifications', action: () => navigation.navigate('Notifications') },
    { icon: '🌙', label: 'Theme', action: () => navigation.navigate('Theme') },
    { icon: '📤', label: 'Sign Out', action: () => navigation.replace('Auth') },
  ];

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      {/* Backdrop */}
      <TouchableOpacity style={menuStyles.backdrop} onPress={onClose} activeOpacity={1} />

      {/* Sliding Drawer */}
      <Animated.View style={[menuStyles.drawer, { transform: [{ translateX: slideAnim }] }]}>
        {/* Header */}
        <View style={menuStyles.drawerHeader}>
          <Image source={require('../assets/logo1.png')} style={menuStyles.drawerLogo} resizeMode="contain" />
          <View>
            <Text style={menuStyles.drawerTitle}>Chronova</Text>
            <Text style={menuStyles.drawerTagline}>schedule your time</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={menuStyles.closeBtn}>
            <Text style={menuStyles.closeBtnText}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={menuStyles.divider} />

        {/* Menu Items */}
        <ScrollView style={{ flex: 1 }}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={menuStyles.menuItem}
              onPress={() => { item.action(); onClose(); }}
              activeOpacity={0.7}
            >
              <Text style={menuStyles.menuIcon}>{item.icon}</Text>
              <Text style={menuStyles.menuLabel}>{item.label}</Text>
              <Text style={menuStyles.menuChevron}>›</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={menuStyles.drawerFooter}>
          <Text style={menuStyles.footerVersion}>Chronova v1.0.0</Text>
        </View>
      </Animated.View>
    </Modal>
  );
};

// ─── Main HomeScreen ──────────────────────────────────────────────────────────
const HomeScreen = ({ navigation }: any) => {
  const { courses, schedule } = usePresentation();
  const [menuVisible, setMenuVisible] = useState(false);
  const totalHours = courses.reduce((sum, course) => sum + course.hoursPerWeek, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.logoRow}>
          <Image source={require('../assets/logo1.png')} style={styles.logoImg} resizeMode="contain" />
          <Text style={styles.appName}>Chronova</Text>
        </View>
        <TouchableOpacity style={styles.menuBtn} onPress={() => setMenuVisible(true)} activeOpacity={0.7}>
          <View style={styles.menuLine} />
          <View style={[styles.menuLine, { width: 18 }]} />
          <View style={styles.menuLine} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* Hero subtitle */}
        <View style={styles.heroTextBlock}>
          <Text style={styles.heroTitle}>Your AI{'\n'}Scheduler</Text>
          <Text style={styles.heroSubtitle}>
            Save time and effort with a smart timetable built around your life.
          </Text>
        </View>

        {/* Infinity Clock */}
        <InfinityClock />

        {/* CTA / Status */}
        <View style={styles.ctaRow}>
          {courses.length > 0 ? (
            <View style={styles.statusPill}>
              <Text style={styles.statusDot}>●</Text>
              <Text style={styles.statusText}>{courses.length} course{courses.length === 1 ? '' : 's'} added</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.ctaBtn}
              onPress={() => navigation.navigate('Schedule')}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaText}>Start planning →</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Stats */}
        {courses.length > 0 && (
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{courses.length}</Text>
              <Text style={styles.statLabel}>Courses</Text>
            </View>
            <View style={[styles.statBox, styles.statBoxBorder]}>
              <Text style={styles.statNum}>{totalHours}</Text>
              <Text style={styles.statLabel}>Hrs / week</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{schedule.length}</Text>
              <Text style={styles.statLabel}>Slots</Text>
            </View>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Hamburger Menu Drawer */}
      <MenuDrawer visible={menuVisible} onClose={() => setMenuVisible(false)} navigation={navigation} />
    </SafeAreaView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const CLOCK_SIZE = 220;

const clockStyles = StyleSheet.create({
  wrapper: {
    width: CLOCK_SIZE,
    height: CLOCK_SIZE,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 24,
  },
  outerRing: {
    position: 'absolute',
    width: CLOCK_SIZE,
    height: CLOCK_SIZE,
    borderRadius: CLOCK_SIZE / 2,
    borderWidth: 3,
    borderColor: 'transparent',
    borderTopColor: '#4FC3F7',
    borderRightColor: '#6C63FF',
  },
  innerRing: {
    position: 'absolute',
    width: CLOCK_SIZE - 20,
    height: CLOCK_SIZE - 20,
    borderRadius: (CLOCK_SIZE - 20) / 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  glowCircle: {
    position: 'absolute',
    width: CLOCK_SIZE - 40,
    height: CLOCK_SIZE - 40,
    borderRadius: (CLOCK_SIZE - 40) / 2,
    backgroundColor: '#6C63FF08',
  },
  timeContainer: {
    alignItems: 'center',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  timeText: {
    fontSize: 42,
    fontWeight: '800',
    color: theme.colors.text,
    letterSpacing: 2,
  },
  period: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4FC3F7',
    marginTop: 8,
    marginLeft: 4,
  },
  seconds: {
    fontSize: 18,
    color: '#6C63FF',
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: -4,
  },
  dateText: {
    fontSize: 11,
    color: theme.colors.textMuted,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  infinityLeft: {
    position: 'absolute',
    bottom: 8,
    left: 16,
    width: 36,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6C63FF40',
    transform: [{ rotate: '-20deg' }],
  },
  infinityRight: {
    position: 'absolute',
    bottom: 8,
    right: 16,
    width: 36,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4FC3F740',
    transform: [{ rotate: '20deg' }],
  },
});

const menuStyles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 290,
    height: '100%',
    backgroundColor: theme.colors.surface,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
    paddingTop: 48,
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  drawerLogo: { width: 40, height: 40 },
  drawerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text,
    letterSpacing: 1,
  },
  drawerTagline: {
    fontSize: 11,
    color: '#4FC3F7',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  closeBtn: {
    marginLeft: 'auto',
    padding: 8,
  },
  closeBtnText: { fontSize: 18, color: theme.colors.textMuted },
  divider: { height: 1, backgroundColor: theme.colors.border, marginBottom: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 14,
  },
  menuIcon: { fontSize: 20, width: 28 },
  menuLabel: { flex: 1, fontSize: 15, color: theme.colors.text, fontWeight: '500' },
  menuChevron: { fontSize: 20, color: theme.colors.textMuted },
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    alignItems: 'center',
  },
  footerVersion: { fontSize: 12, color: theme.colors.textDim },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flex: 1 },

  // Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoImg: { width: 40, height: 40 },
  appName: {
    fontSize: 32,
    color: theme.colors.primary,
    fontWeight: theme.fontWeight.bold,
    letterSpacing: 1,
  },
  menuBtn: { gap: 5, padding: 4 },
  menuLine: {
    width: 24,
    height: 2,
    backgroundColor: theme.colors.text,
    borderRadius: 2,
  },

  // Hero
  heroTextBlock: { paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.lg, alignItems: 'center' },
  heroTitle: {
    fontSize: theme.fontSize.display,
    fontWeight: theme.fontWeight.extraBold,
    color: theme.colors.text,
    lineHeight: 44,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    lineHeight: 24,
    textAlign: 'center',
  },

  // CTA
  ctaRow: { alignItems: 'center', marginTop: 8 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.secondary + '22',
    borderWidth: 1,
    borderColor: theme.colors.secondary + '44',
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  statusDot: { color: theme.colors.secondary, fontSize: 10, marginRight: 6 },
  statusText: { color: theme.colors.secondary, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.medium },
  ctaBtn: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.full,
  },
  ctaText: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },

  // Stats
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginTop: theme.spacing.lg,
    overflow: 'hidden',
  },
  statBox: { flex: 1, alignItems: 'center', paddingVertical: theme.spacing.md },
  statBoxBorder: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: theme.colors.border },
  statNum: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text },
  statLabel: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, marginTop: 2 },
});

export default HomeScreen;
