import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const PantryScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Pantry</Text>
      {/* AddItemForm Component will go here */}
      {/* PantryList Component will go here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center', // Align items to top
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default PantryScreen;
