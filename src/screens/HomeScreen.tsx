import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { usePantry } from '../context/PantryContext';
import { RecipeResponse } from '../types/Recipe';

const GENERATE_RECIPE_URL = 'https://us-central1-pantry-wise.cloudfunctions.net/pantry-wise-api-dev-generateRecipe';
const TEMP_AUTH_TOKEN = 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjA3YjgwYTM2NTQyODUyNWY4YmY3Y2QwODQ2ZDc0YThlZTRlZjM2MjUiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhenAiOiIzMjU1NTk0MDU1OS5hcHBzLmdvb2dsZXVzZXJjb250ZW50LmNvbSIsImF1ZCI6IjMyNTU1OTQwNTU5LmFwcHMuZ29vZ2xldXNlcmNvbnRlbnQuY29tIiwic3ViIjoiMTEwODkyOTYwNDUyNjI4MDY0OTAzIiwiZW1haWwiOiJkZXZoaXZleEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiYXRfaGFzaCI6IlJjc2h3SUhiSkNqQl9yRk05Szh1WkEiLCJpYXQiOjE3NDYzNDk5MzksImV4cCI6MTc0NjM1MzUzOX0.z5OjxYnPKb4NPxbbUMwJ-j5FsIJbspccpAIg7tXUxR944muM453qwf_rSYWawAhIUeHZoBHFnyZMbf5VW9BSR5dPyAUXPh_3RZ6w5piU10BjqTZSrzIw18yFNII1nNLVqwA8MdaiI039luRlb5a7kiP9H4F9_7hA-6XdKtdN4KTIIg9riAWy5qeUoVg_7cYJUSnqe9RttyUYBvBdxepl7ZMpFYJXIJNaT6io-ECK98uz1v7KwrZOC-K9baTpXdV0rALP2oZievtAvxcF-YaGxjnXqvsu2Yu9omvIgUFKpppd8vhrsTfvhyGArYUAYhUDDcKuc9R6NML0GcdTJSbDLA';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { pantryItems } = usePantry();
  const [recipeResponse, setRecipeResponse] = useState<RecipeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = async () => {
    if (pantryItems.length === 0) {
      setError('Your pantry is empty! Add some items first.');
      setRecipeResponse(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipeResponse(null);

    try {
      const ingredients = pantryItems.map(item => item.name);

      const alterations: { [key: string]: any } = {};
      alterations.cuisine = "Mediterranean";
      alterations.lowCarb = true;

      const requestBody = {
        ingredients: ingredients,
        alterations: alterations
      };

      console.log('Sending request to:', GENERATE_RECIPE_URL);
      console.log('Request Body:', JSON.stringify(requestBody, null, 2));
      console.log('Authorization Token (first 10 chars):', TEMP_AUTH_TOKEN.substring(0, 10));

      const response = await fetch(GENERATE_RECIPE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${TEMP_AUTH_TOKEN}`
        },
        body: JSON.stringify(requestBody),
      });

      console.log('Response Status:', response.status);

      if (!response.ok) {
        let errorMsg = `HTTP error! status: ${response.status}`;
        try {
          const errorData = await response.json();
          console.error('Error Response Body:', errorData);
          errorMsg = errorData.error || errorData.message || errorMsg;
        } catch (e) {
          console.error('Failed to parse error response body');
        }
        throw new Error(errorMsg);
      }

      const data: RecipeResponse = await response.json();
      console.log('Received Recipe Response:', data);

      if (!data || typeof data.recipe !== 'string') {
        throw new Error('Invalid response format received from API.');
      }

      setRecipeResponse(data);

    } catch (err: any) {
      console.error("Error generating recipe:", err);
      if (err instanceof TypeError && err.message === 'Network request failed') {
        setError('Network request failed. Please check your internet connection and ensure the server is reachable (check CORS configuration on the server). ');
      } else {
        setError(err.message || 'Failed to generate recipe. Check function URL, logs, and request details.');
      }
      setRecipeResponse(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Recipe Generator</Text>
      <Text style={styles.filterPlaceholder}>Filters will go here (Cuisine, Diet, etc.)</Text>
      <View style={styles.buttonContainer}>
        <Button title="Generate New Recipe" onPress={handleGenerateRecipe} disabled={isLoading} />
        <Button title="View Pantry" onPress={() => navigation.navigate('Pantry')} />
      </View>
      {isLoading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}
      {error && <Text style={styles.errorText}>{error}</Text>}
      {recipeResponse && (
        <View style={styles.recipeContainer}>
          <Text style={styles.recipeText}>{recipeResponse.recipe}</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  filterPlaceholder: {
    fontStyle: 'italic',
    color: '#888',
    marginBottom: 15,
  },
  buttonContainer: {
    width: '80%',
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  },
  errorText: {
    color: 'red',
    marginTop: 15,
    textAlign: 'center',
  },
  recipeContainer: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    width: '100%',
    backgroundColor: '#f9f9f9',
  },
  recipeText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default HomeScreen;
