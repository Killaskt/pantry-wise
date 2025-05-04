import 'react-native-gesture-handler'; // Must be at the top
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { PantryProvider } from './src/context/PantryContext'; // Import the provider

export default function App() {
  return (
    <PantryProvider> {/* Wrap the navigator with the provider */}
      <AppNavigator />
    </PantryProvider>
  );
}
