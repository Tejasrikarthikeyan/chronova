import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const AddTaskScreen = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Study');
  const { addTask } = usePresentation();

  const save = () => {
    if (!title.trim()) return;
    addTask && addTask({ id: `task-${Date.now()}`, title: title.trim(), category, duration: 60 });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Add Task" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.label}>Task</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Title" placeholderTextColor={theme.colors.textDim} />
        <Text style={[styles.label, { marginTop: theme.spacing.md }]}>Category</Text>
        <TextInput style={styles.input} value={category} onChangeText={setCategory} placeholder="Category" placeholderTextColor={theme.colors.textDim} />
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

export default AddTaskScreen;
