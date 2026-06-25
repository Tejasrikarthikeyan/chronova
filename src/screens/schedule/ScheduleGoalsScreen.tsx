import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Surface, IconButton, ProgressBar, FAB, Modal, Portal, TextInput, Button, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { addGoal, updateGoalProgress, deleteGoal } from '../../store/goalSlice';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const ScheduleGoalsScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const goals = useSelector((state: RootState) => state.goals.goals);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('Daily');
  const [newTarget, setNewTarget] = useState('10');

  const handleAdd = () => {
    if (!newTitle || !newTarget || isNaN(Number(newTarget))) return;
    dispatch(addGoal({
      id: Date.now().toString(),
      title: newTitle,
      type: newType as any,
      target: Number(newTarget),
      current: 0,
      progress: 0,
    }));
    setModalVisible(false);
    setNewTitle('');
    setNewTarget('10');
  };

  const handleIncrement = (id: string, current: number, target: number) => {
    if (current < target) {
      dispatch(updateGoalProgress({ id, current: current + 1 }));
    }
  };

  const renderItem = ({ item }: any) => (
    <Surface style={styles.goalCard} elevation={2}>
      <View style={styles.goalHeader}>
        <View>
          <Text style={styles.goalType}>{item.type} Goal</Text>
          <Text style={styles.goalTitle}>{item.title}</Text>
        </View>
        <IconButton icon="delete" size={20} iconColor={appTheme.colors.textMuted} onPress={() => dispatch(deleteGoal(item.id))} />
      </View>
      
      <View style={styles.progressRow}>
        <View style={{ flex: 1, marginRight: 16 }}>
          <ProgressBar progress={item.progress / 100} color={item.progress === 100 ? '#10B981' : appTheme.colors.primary} style={styles.progressBar} />
          <Text style={styles.progressText}>{item.current} / {item.target} • {item.progress}%</Text>
        </View>
        <IconButton 
          icon="plus-circle" 
          size={32} 
          iconColor={item.progress === 100 ? '#10B981' : appTheme.colors.primary} 
          onPress={() => handleIncrement(item.id, item.current, item.target)} 
          disabled={item.progress === 100}
        />
      </View>
      {item.progress === 100 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🏆 Goal Achieved!</Text>
        </View>
      )}
    </Surface>
  );

  return (
    <View style={styles.container}>
      <Header title="Goals" onBack={() => navigation.goBack()} />
      <FlatList
        data={goals}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No goals set yet.</Text>}
      />
      <FAB icon="plus" style={styles.fab} onPress={() => setModalVisible(true)} />
      
      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text variant="titleLarge" style={styles.modalTitle}>New Goal</Text>
          <TextInput label="Goal Title" value={newTitle} onChangeText={setNewTitle} style={styles.input} mode="outlined" />
          <Text style={styles.label}>Frequency</Text>
          <SegmentedButtons
            value={newType}
            onValueChange={setNewType}
            buttons={[
              { value: 'Daily', label: 'Daily' },
              { value: 'Weekly', label: 'Weekly' },
              { value: 'Monthly', label: 'Monthly' },
            ]}
            style={{ marginBottom: 16 }}
          />
          <TextInput label="Target Number (e.g. 5 times)" value={newTarget} onChangeText={setNewTarget} keyboardType="numeric" style={styles.input} mode="outlined" />
          <Button mode="contained" onPress={handleAdd} style={styles.modalBtn}>Set Goal</Button>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  list: { padding: appTheme.spacing.md, paddingBottom: 100 },
  goalCard: { backgroundColor: appTheme.colors.surface, borderRadius: 16, marginBottom: appTheme.spacing.md, padding: appTheme.spacing.md },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  goalType: { color: appTheme.colors.primary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  goalTitle: { color: appTheme.colors.text, fontSize: 18, fontWeight: 'bold' },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  progressBar: { height: 8, borderRadius: 4, backgroundColor: appTheme.colors.border },
  progressText: { color: appTheme.colors.textMuted, fontSize: 12, marginTop: 8, textAlign: 'right' },
  badge: { backgroundColor: '#10B98120', padding: 8, borderRadius: 8, marginTop: 12, alignItems: 'center' },
  badgeText: { color: '#10B981', fontWeight: 'bold' },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 20, backgroundColor: appTheme.colors.primary },
  modal: { backgroundColor: appTheme.colors.surface, padding: 20, margin: 20, borderRadius: 12 },
  modalTitle: { color: appTheme.colors.text, fontWeight: 'bold', marginBottom: 16 },
  input: { marginBottom: 12, backgroundColor: appTheme.colors.background },
  label: { color: appTheme.colors.text, marginBottom: 8 },
  modalBtn: { marginTop: 16, backgroundColor: appTheme.colors.primary },
  emptyText: { color: appTheme.colors.textMuted, textAlign: 'center', marginTop: 40 }
});

export default ScheduleGoalsScreen;
