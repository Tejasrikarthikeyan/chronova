import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { theme } from '../theme/theme';

const LanguageScreen = ({ navigation }: any) => {
  const languages = [
    { id: 'en', name: 'English', nativeName: 'English' },
    { id: 'es', name: 'Spanish', nativeName: 'Español' },
    { id: 'fr', name: 'French', nativeName: 'Français' },
    { id: 'de', name: 'German', nativeName: 'Deutsch' },
    { id: 'zh', name: 'Mandarin Chinese', nativeName: '中文' },
    { id: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { id: 'ar', name: 'Arabic', nativeName: 'العربية' },
    { id: 'ru', name: 'Russian', nativeName: 'Русский' },
    { id: 'ja', name: 'Japanese', nativeName: '日本語' },
    { id: 'ko', name: 'Korean', nativeName: '한국어' },
  ];

  const [selectedLanguage, setSelectedLanguage] = React.useState('en');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Language</Text>
        <View style={{ width: 60 }} />
      </View>
      <ScrollView style={styles.container}>
        {languages.map((lang) => (
          <TouchableOpacity 
            key={lang.id} 
            style={styles.languageItem}
            onPress={() => setSelectedLanguage(lang.id)}
          >
            <View>
              <Text style={styles.languageName}>{lang.name}</Text>
              <Text style={styles.nativeName}>{lang.nativeName}</Text>
            </View>
            {selectedLanguage === lang.id && (
              <Text style={styles.checkIcon}>✓</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  languageItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  languageName: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.medium },
  nativeName: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 4 },
  checkIcon: { color: theme.colors.primary, fontSize: theme.fontSize.lg, fontWeight: 'bold' },
});

export default LanguageScreen;
