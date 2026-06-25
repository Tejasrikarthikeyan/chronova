import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { theme } from '../theme/theme';

const ThemeScreen = ({ navigation }: any) => {
  const themes = [
    { id: 'default', name: 'Default (System)', icon: '⚙️' },
    { id: 'light', name: 'Light Theme', icon: '☀️' },
    { id: 'dark', name: 'Dark Theme', icon: '🌙' },
  ];

  const [selectedTheme, setSelectedTheme] = React.useState('default');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Theme</Text>
        <View style={{ width: 60 }} />
      </View>
      <View style={styles.container}>
        {themes.map((t) => (
          <TouchableOpacity 
            key={t.id} 
            style={styles.themeItem}
            onPress={() => setSelectedTheme(t.id)}
          >
            <View style={styles.themeInfo}>
              <Text style={styles.themeIcon}>{t.icon}</Text>
              <Text style={styles.themeName}>{t.name}</Text>
            </View>
            <View style={styles.radioOuter}>
              {selectedTheme === t.id && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backBtn: { width: 60 },
  backButtonText: { color: theme.colors.primary, fontSize: theme.fontSize.md },
  title: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold },
  container: { flex: 1, padding: theme.spacing.md },
  themeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  themeInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  themeIcon: { fontSize: 20 },
  themeName: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.medium },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
  },
});

export default ThemeScreen;
