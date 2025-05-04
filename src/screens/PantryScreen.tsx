import React from 'react';
import { View, Text, StyleSheet, FlatList, Button, Alert } from 'react-native'; // Added Button, Alert
import AddItemForm from '../components/AddItemForm';
// Import the named export PantryListItem
import { PantryListItem } from '../components/PantryList';
import { usePantry } from '../context/PantryContext';
import { PantryItem } from '../types/PantryItem';

const PantryScreen: React.FC = () => {
  const { pantryItems, removeItem, isLoading } = usePantry();

  const ListHeader = () => (
    <View>
      <Text style={styles.title}>Your Pantry</Text>
      <AddItemForm />
      <Text style={styles.listTitle}>Current Items:</Text>
    </View>
  );

  // Handle delete confirmation (moved logic here from PantryList.Item)
  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to remove ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => removeItem(id), style: 'destructive' },
      ]
    );
  };

  // Use the imported PantryListItem in renderItem
  const renderItem = ({ item }: { item: PantryItem }) => (
    <PantryListItem item={item} onDelete={handleDelete} /> // Pass handleDelete
  );

  if (isLoading) {
    return (
      <View style={styles.centered}><Text>Loading Pantry...</Text></View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={pantryItems}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={ListHeader}
      ListEmptyComponent={<Text style={styles.emptyText}>Your pantry is empty. Add items above!</Text>}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
});

export default PantryScreen;
