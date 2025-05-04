import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import { usePantry } from '../context/PantryContext';

// Basic list of units - you might want to make this more comprehensive
const units = ['pcs', 'g', 'kg', 'ml', 'L', 'oz', 'cup', 'tbsp', 'tsp'];

const AddItemForm: React.FC = () => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState(units[0]); // Default to the first unit
  const { addItem } = usePantry();

  const handleAddItem = () => {
    const numQuantity = parseFloat(quantity);
    if (name && !isNaN(numQuantity) && numQuantity > 0) {
      addItem({ name, quantity: numQuantity, unit });
      // Clear form
      setName('');
      setQuantity('');
      setUnit(units[0]);
    } else {
      // Basic validation feedback
      alert('Please enter a valid name and quantity.');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Item Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
      />
      {/* Basic Unit Selection - Consider a Dropdown/Picker component for better UX */}
      <View style={styles.unitSelector}>
        <Text>Unit: </Text>
        {/* This is a very basic unit selector, replace with Picker later */}
        <TextInput
          style={styles.inputSmall}
          value={unit} // For now, just display/allow typing
          onChangeText={setUnit} // Allow changing unit by typing
          // Ideally, use a Picker component here
        />
      </View>
      <Button title="Add Item" onPress={handleAddItem} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  inputSmall: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    flex: 1, // Take remaining space
    marginLeft: 5,
  },
  unitSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
});

export default AddItemForm;
