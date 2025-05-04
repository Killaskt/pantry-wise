import React from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { PantryItem } from '../types/PantryItem';

// Interface for the props of the Item component
interface PantryListItemProps {
  item: PantryItem;
  onDelete: (id: string, name: string) => void; // Pass the delete handler
}

// Export the Item component directly as a named export
export const PantryListItem: React.FC<PantryListItemProps> = ({ item, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to remove ${item.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => onDelete(item.id, item.name), style: 'destructive' },
      ]
    );
  };

  return (
    <View style={styles.itemContainer}>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text>{item.quantity} {item.unit}</Text>
      </View>
      <Button title="Delete" onPress={handleDelete} color="red" />
    </View>
  );
};

// The main PantryList component might not be needed anymore if
// PantryScreen handles the FlatList directly.
// We keep it here for structure and potentially reusability,
// but it no longer renders the FlatList itself.
// It now primarily exports the Item component.
const PantryList = () => {
  // This component might render nothing or be removed entirely
  // depending on whether you need a wrapper around the concept of the list.
  // For now, let it return null or an empty fragment.
  return null;
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5, // Padding is now handled by FlatList container in screen
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemDetails: {
    flex: 1,
    marginRight: 10,
  },
  itemName: {
    fontWeight: 'bold',
  },
  // Remove container and listTitle styles as they are no longer used here
});

export default PantryList;
