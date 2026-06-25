import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Text, Surface, IconButton, FAB, Modal, Portal, TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { addScheduleBlock, deleteScheduleBlock } from '../../store/scheduleSlice';
import Header from '../../components/Header';
import { theme as appTheme } from '../../theme/theme';

const MyScheduleScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const blocks = useSelector((state: RootState) => state.schedule.blocks);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newStartTime, setNewStartTime] = useState('');
  const [newEndTime, setNewEndTime] = useState('');
  const [newCategory, setNewCategory] = useState('');

  const handleDelete = (id: string) => {
    Alert.alert('Delete Block', 'Are you sure you want to delete this schedule block?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch(deleteScheduleBlock(id)) }
    ]);
  };

  const handleAdd = () => {
    if (!newTitle || !newStartTime || !newEndTime) return;
    dispatch(addScheduleBlock({
      id: Date.now().toString(),
      title: newTitle,
      startTime: newStartTime,
      endTime: newEndTime,
      category: newCategory || 'General',
      color: '#' + Math.floor(Math.random()*16777215).toString(16), // Random color for now
    }));
    setModalVisible(false);
    setNewTitle('');
    setNewStartTime('');
    setNewEndTime('');
    setNewCategory('');
  };

  const renderItem = ({ item }: any) => (
    <Surface style={[styles.blockCard, { borderLeftColor: item.color }]} elevation={2}>
      <View style={styles.blockContent}>
        <Text variant="titleMedium" style={styles.blockTitle}>{item.title}</Text>
        <Text variant="bodyMedium" style={styles.blockTime}>{item.startTime} - {item.endTime}</Text>
        <Text variant="labelSmall" style={[styles.blockCategory, { color: item.color }]}>{item.category}</Text>
      </View>
      <View style={styles.actions}>
        <IconButton icon="content-copy" size={20} onPress={() => {}} />
        <IconButton icon="pencil" size={20} onPress={() => {}} />
        <IconButton icon="delete" size={20} iconColor="#EF4444" onPress={() => handleDelete(item.id)} />
        <IconButton icon="drag" size={20} onPress={() => {}} />
      </View>
    </Surface>
  );

  return (
    <View style={styles.container}>
      <Header title="My Schedule" onBack={() => navigation.goBack()} />
      <FlatList
        data={blocks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No blocks scheduled.</Text>}
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      />
      
      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text variant="titleLarge" style={styles.modalTitle}>New Time Block</Text>
          <TextInput label="Title" value={newTitle} onChangeText={setNewTitle} style={styles.input} mode="outlined" />
          <View style={styles.row}>
            <TextInput label="Start Time (e.g. 09:00)" value={newStartTime} onChangeText={setNewStartTime} style={[styles.input, { flex: 1, marginRight: 8 }]} mode="outlined" />
            <TextInput label="End Time (e.g. 10:00)" value={newEndTime} onChangeText={setNewEndTime} style={[styles.input, { flex: 1 }]} mode="outlined" />
          </View>
          <TextInput label="Category (e.g. Study, Work)" value={newCategory} onChangeText={setNewCategory} style={styles.input} mode="outlined" />
          <Button mode="contained" onPress={handleAdd} style={styles.modalBtn}>Add Block</Button>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: appTheme.colors.background },
  list: { padding: appTheme.spacing.md, paddingBottom: 100 },
  blockCard: { flexDirection: 'row', backgroundColor: appTheme.colors.surface, borderRadius: 12, marginBottom: appTheme.spacing.md, padding: appTheme.spacing.md, borderLeftWidth: 6 },
  blockContent: { flex: 1, justifyContent: 'center' },
  blockTitle: { color: appTheme.colors.text, fontWeight: 'bold' },
  blockTime: { color: appTheme.colors.textMuted, marginVertical: 4 },
  blockCategory: { fontWeight: 'bold', textTransform: 'uppercase' },
  actions: { justifyContent: 'space-between' },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 20, backgroundColor: appTheme.colors.primary },
  modal: { backgroundColor: appTheme.colors.surface, padding: 20, margin: 20, borderRadius: 12 },
  modalTitle: { color: appTheme.colors.text, fontWeight: 'bold', marginBottom: 16 },
  input: { marginBottom: 12, backgroundColor: appTheme.colors.background },
  row: { flexDirection: 'row' },
  modalBtn: { marginTop: 8, backgroundColor: appTheme.colors.primary },
  emptyText: { color: appTheme.colors.textMuted, textAlign: 'center', marginTop: 40 }
});

export default MyScheduleScreen;
