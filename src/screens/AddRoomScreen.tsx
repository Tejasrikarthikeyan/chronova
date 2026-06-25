import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import Header from '../components/Header';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const AddRoomScreen = ({ navigation, route }: any) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<'classroom' | 'lab'>('classroom');
  const { addRoom, updateRoom, rooms = [] } = usePresentation();
  const editingId = route?.params?.id;

  React.useEffect(() => {
    if (editingId) {
      const existing = rooms.find(r => r.id === editingId);
      if (existing) {
        setName(existing.name);
        setType(existing.type || 'classroom');
      }
    }
  }, [editingId]);

  const save = () => {
    if (!name.trim()) return;
    if (editingId) {
      updateRoom && updateRoom({ id: editingId, name: name.trim(), type });
    } else {
      addRoom && addRoom({ id: `room-${Date.now()}`, name: name.trim(), type });
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Add Room" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.label}>Room name / number</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. R-201" placeholderTextColor={theme.colors.textDim} />
        <Text style={[styles.label, { marginTop: theme.spacing.md }]}>Type</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: theme.spacing.md }}>
          <TouchableOpacity style={[styles.typeBtn, type === 'classroom' && styles.typeBtnActive]} onPress={() => setType('classroom')}>
            <Text style={type === 'classroom' ? styles.typeTextActive : styles.typeText}>Classroom</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.typeBtn, type === 'lab' && styles.typeBtnActive]} onPress={() => setType('lab')}>
            <Text style={type === 'lab' ? styles.typeTextActive : styles.typeText}>Lab</Text>
          </TouchableOpacity>
        </View>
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
  typeBtn: { paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.xs, borderRadius: theme.borderRadius.full, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
  typeBtnActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  typeText: { color: theme.colors.textMuted },
  typeTextActive: { color: '#fff' },
  btn: { backgroundColor: theme.colors.primary, padding: theme.spacing.md, borderRadius: theme.borderRadius.full, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: theme.fontWeight.bold },
});

export default AddRoomScreen;
