import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const AddDepartmentScreen = ({ navigation, route }: any) => {
  const [name, setName] = useState('');
  const { addDepartment, updateDepartment, departments = [] } = usePresentation();
  const editingId = route?.params?.id;

  React.useEffect(() => {
    if (editingId) {
      const existing = departments.find(d => d.id === editingId);
      if (existing) setName(existing.name);
    }
  }, [editingId]);

  const save = () => {
    if (!name.trim()) return;
    if (editingId) {
      updateDepartment && updateDepartment({ id: editingId, name: name.trim() });
    } else {
      addDepartment && addDepartment({ id: `dept-${Date.now()}`, name: name.trim() });
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Add Department" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.label}>Department name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Computer Science" placeholderTextColor={theme.colors.textDim} />
        <TouchableOpacity style={styles.btn} onPress={save}>
          <Text style={styles.btnText}>Save</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { padding: theme.spacing.md },
  label: { color: theme.colors.textMuted, marginBottom: theme.spacing.xs },
  input: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, color: theme.colors.text, borderWidth: 1, borderColor: theme.colors.border, marginBottom: theme.spacing.md },
  btn: { backgroundColor: theme.colors.primary, padding: theme.spacing.md, borderRadius: theme.borderRadius.full, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: theme.fontWeight.bold },
});

export default AddDepartmentScreen;
