import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import PantryScreen from '../screens/PantryScreen';

// Define the parameter list for the stack navigator
export type RootStackParamList = {
  Home: undefined; // No parameters expected for Home screen
  Pantry: undefined; // No parameters expected for Pantry screen
  // Add other screens and their parameters here
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Recipe Generator' }} />
        <Stack.Screen name="Pantry" component={PantryScreen} options={{ title: 'My Pantry' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
