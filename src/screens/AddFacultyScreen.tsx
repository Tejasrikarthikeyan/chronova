import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const AddFacultyScreen = ({ navigation, route }: any) => {
  const [name, setName] = useState('');
  const { addFacultyMember, updateFacultyMember, faculty = [] } = usePresentation();
  const editingId = route?.params?.id;

  React.useEffect(() => {
    if (editingId) {
      const existing = faculty.find(f => f.id === editingId);
      if (existing) setName(existing.name);
    }
  }, [editingId]);

  const save = () => {
    if (!name.trim()) return;
    if (editingId) {
      updateFacultyMember && updateFacultyMember({ id: editingId, name: name.trim() });
    } else {
      addFacultyMember && addFacultyMember({ id: `fac-${Date.now()}`, name: name.trim() });
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Add Faculty" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.label}>Faculty name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Dr. Smith" placeholderTextColor={theme.colors.textDim} />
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

export default AddFacultyScreen;
