import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const DepartmentsScreen = ({ navigation }: any) => {
  const { departments = [], removeDepartment } = usePresentation();
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Departments" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>Departments</Text>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('AddDepartment')}>
          <Text style={styles.cardTitle}>+ Add department</Text>
        </TouchableOpacity>

        {departments.map(d => (
          <View key={d.id} style={styles.card}>
            <TouchableOpacity onPress={() => navigation.navigate('AddDepartment', { id: d.id })}>
              <Text style={styles.cardTitle}>{d.name}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeDepartment && removeDepartment(d.id)}>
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

export default DepartmentsScreen;
