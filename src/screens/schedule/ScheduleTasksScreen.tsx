import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Surface, IconButton, FAB, Modal, Portal, TextInput, Button, SegmentedButtons, Checkbox, Searchbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { addTask, toggleTaskCompletion, deleteTask } from '../../store/taskSlice';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const ScheduleTasksScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All'); // All, Pending, Completed
  
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');

  const filteredTasks = tasks.filter(t => {
    if (filter === 'Pending' && t.completed) return false;
    if (filter === 'Completed' && !t.completed) return false;
    if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleAdd = () => {
    if (!newTitle) return;
    dispatch(addTask({
      id: Date.now().toString(),
      title: newTitle,
      description: newDesc,
      date: new Date().toISOString().split('T')[0],
      time: '12:00', // default for now
      priority: newPriority as any,
      completed: false,
    }));
    setModalVisible(false);
    setNewTitle('');
    setNewDesc('');
    setNewPriority('Medium');
  };

  const renderItem = ({ item }: any) => (
    <Surface style={styles.taskCard} elevation={1}>
      <Checkbox.Android 
        status={item.completed ? 'checked' : 'unchecked'} 
        onPress={() => dispatch(toggleTaskCompletion(item.id))} 
        color={appTheme.colors.primary}
      />
      <View style={styles.taskContent}>
        <Text style={[styles.taskTitle, item.completed && styles.taskCompleted]}>{item.title}</Text>
        <Text style={styles.taskDesc}>{item.description}</Text>
        <View style={styles.taskFooter}>
          <Text style={[styles.priorityBadge, { backgroundColor: item.priority === 'High' ? '#EF4444' : item.priority === 'Medium' ? '#F59E0B' : '#10B981' }]}>
            {item.priority}
          </Text>
          <Text style={styles.taskTime}>{item.date} • {item.time}</Text>
        </View>
      </View>
      <IconButton icon="delete" size={20} iconColor={appTheme.colors.textMuted} onPress={() => dispatch(deleteTask(item.id))} />
    </Surface>
  );

  return (
    <View style={styles.container}>
      <Header title="Tasks" onBack={() => navigation.goBack()} />
      <View style={styles.header}>
        <Searchbar
          placeholder="Search tasks"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={{ color: appTheme.colors.text }}
          iconColor={appTheme.colors.textMuted}
        />
        <SegmentedButtons
          value={filter}
          onValueChange={setFilter}
          buttons={[
            { value: 'All', label: 'All' },
            { value: 'Pending', label: 'Pending' },
            { value: 'Completed', label: 'Done' },
          ]}
          style={styles.filters}
        />
      </View>
      
      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No tasks found.</Text>}
      />
      
      <FAB icon="plus" style={styles.fab} onPress={() => setModalVisible(true)} />
      
      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text variant="titleLarge" style={styles.modalTitle}>New Task</Text>
          <TextInput label="Task Title" value={newTitle} onChangeText={setNewTitle} style={styles.input} mode="outlined" />
          <TextInput label="Description" value={newDesc} onChangeText={setNewDesc} style={styles.input} mode="outlined" multiline numberOfLines={3} />
          <Text style={styles.label}>Priority</Text>
          <SegmentedButtons
            value={newPriority}
            onValueChange={setNewPriority}
            buttons={[
              { value: 'Low', label: 'Low' },
              { value: 'Medium', label: 'Medium' },
              { value: 'High', label: 'High' },
            ]}
            style={{ marginBottom: 16 }}
          />
          <Button mode="contained" onPress={handleAdd} style={styles.modalBtn}>Create Task</Button>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  header: { padding: appTheme.spacing.md },
  searchBar: { backgroundColor: appTheme.colors.surface, marginBottom: appTheme.spacing.md },
  filters: { backgroundColor: appTheme.colors.background },
  list: { padding: appTheme.spacing.md, paddingBottom: 100 },
  taskCard: { flexDirection: 'row', backgroundColor: appTheme.colors.surface, borderRadius: 12, marginBottom: appTheme.spacing.sm, padding: appTheme.spacing.sm, alignItems: 'center' },
  taskContent: { flex: 1, marginLeft: 8 },
  taskTitle: { color: appTheme.colors.text, fontWeight: 'bold', fontSize: 16 },
  taskCompleted: { textDecorationLine: 'line-through', color: appTheme.colors.textMuted },
  taskDesc: { color: appTheme.colors.textMuted, fontSize: 14, marginTop: 4 },
  taskFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  priorityBadge: { color: '#fff', fontSize: 10, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, overflow: 'hidden', marginRight: 8 },
  taskTime: { color: appTheme.colors.textMuted, fontSize: 12 },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 20, backgroundColor: appTheme.colors.primary },
  modal: { backgroundColor: appTheme.colors.surface, padding: 20, margin: 20, borderRadius: 12 },
  modalTitle: { color: appTheme.colors.text, fontWeight: 'bold', marginBottom: 16 },
  input: { marginBottom: 12, backgroundColor: appTheme.colors.background },
  label: { color: appTheme.colors.text, marginBottom: 8, marginTop: 8 },
  modalBtn: { marginTop: 16, backgroundColor: appTheme.colors.primary },
  emptyText: { color: appTheme.colors.textMuted, textAlign: 'center', marginTop: 40 }
});

export default ScheduleTasksScreen;
