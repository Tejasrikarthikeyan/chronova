import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { theme } from '../theme/theme';

const ClockLocationScreen = ({ navigation }: any) => {
  const locations = [
    { id: '1', city: 'London', timezone: 'GMT', difference: '0 hours' },
    { id: '2', city: 'New York', timezone: 'EST', difference: '-5 hours' },
    { id: '3', city: 'Tokyo', timezone: 'JST', difference: '+9 hours' },
    { id: '4', city: 'Sydney', timezone: 'AEST', difference: '+10 hours' },
    { id: '5', city: 'Dubai', timezone: 'GST', difference: '+4 hours' },
    { id: '6', city: 'Paris', timezone: 'CET', difference: '+1 hour' },
    { id: '7', city: 'Mumbai', timezone: 'IST', difference: '+5.5 hours' },
  ];

  const [selectedLocation, setSelectedLocation] = React.useState('1');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Clock Location</Text>
        <View style={{ width: 60 }} />
      </View>
      <ScrollView style={styles.container}>
        {locations.map((loc) => (
          <TouchableOpacity 
            key={loc.id} 
            style={styles.locationItem}
            onPress={() => setSelectedLocation(loc.id)}
          >
            <View>
              <Text style={styles.cityName}>{loc.city}</Text>
              <Text style={styles.timezoneText}>{loc.timezone} ({loc.difference})</Text>
            </View>
            {selectedLocation === loc.id && (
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
  locationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  cityName: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.medium },
  timezoneText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 4 },
  checkIcon: { color: theme.colors.primary, fontSize: theme.fontSize.lg, fontWeight: 'bold' },
});

export default ClockLocationScreen;
