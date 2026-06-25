import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Switch } from 'react-native';
import { theme } from '../theme/theme';

const NotificationsScreen = ({ navigation }: any) => {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [vibrationEnabled, setVibrationEnabled] = React.useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 60 }} />
      </View>
      <View style={styles.container}>
        <View style={styles.settingItem}>
          <View>
            <Text style={styles.settingLabel}>Allow Notifications</Text>
            <Text style={styles.settingDesc}>Enable or disable all notifications</Text>
          </View>
          <Switch 
            value={notificationsEnabled} 
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            thumbColor={'#fff'}
          />
        </View>

        {notificationsEnabled && (
          <>
            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Sound</Text>
                <Text style={styles.settingDesc}>Play sounds for new alerts</Text>
              </View>
              <Switch 
                value={soundEnabled} 
                onValueChange={setSoundEnabled}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={'#fff'}
              />
            </View>

            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Vibration</Text>
                <Text style={styles.settingDesc}>Vibrate device on alert</Text>
              </View>
              <Switch 
                value={vibrationEnabled} 
                onValueChange={setVibrationEnabled}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={'#fff'}
              />
            </View>
          </>
        )}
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
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  settingLabel: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.medium },
  settingDesc: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: 4 },
});

export default NotificationsScreen;
