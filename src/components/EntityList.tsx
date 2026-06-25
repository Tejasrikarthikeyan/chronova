import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

const EntityList = ({ data, renderItem, onAdd }: any) => (
  <View style={styles.wrap}>
    <FlatList data={data} keyExtractor={(i: any) => i.id || String(i)} renderItem={renderItem} />
    {onAdd && (
      <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
        <Text style={styles.addText}>Add</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  addBtn: { backgroundColor: theme.colors.primary, padding: 12, borderRadius: theme.borderRadius.full, alignItems: 'center', margin: theme.spacing.md },
  addText: { color: '#fff', fontWeight: theme.fontWeight.bold },
});

export default EntityList;
