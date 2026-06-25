import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const RoomsScreen = ({ navigation }: any) => {
  const { rooms = [], removeRoom } = usePresentation();
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Rooms" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>Rooms & Labs</Text>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('AddRoom')}>
          <Text style={styles.cardTitle}>+ Add room</Text>
        </TouchableOpacity>

        {rooms.map(r => (
          <View key={r.id} style={styles.card}>
            <TouchableOpacity onPress={() => navigation.navigate('AddRoom', { id: r.id })}>
              <Text style={styles.cardTitle}>{r.name} ({r.type || 'room'})</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeRoom && removeRoom(r.id)}>
              <Text style={{ color: theme.colors.danger }}>Remove</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.md },
  heading: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extraBold, color: theme.colors.text, marginBottom: theme.spacing.md },
  sub: { color: theme.colors.textMuted },
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg, padding: theme.spacing.md, marginBottom: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.border },
  cardTitle: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
});

export default RoomsScreen;
