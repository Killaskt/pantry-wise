import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { PantryItem } from '../types/PantryItem';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage

const PANTRY_STORAGE_KEY = '@PantryWise:pantryItems';

interface PantryContextType {
  pantryItems: PantryItem[];
  addItem: (item: Omit<PantryItem, 'id'>) => void;
  removeItem: (id: string) => void; // Add removeItem function type
  isLoading: boolean; // Add loading state
}

const PantryContext = createContext<PantryContextType | undefined>(undefined);

export const PantryProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Start loading

  // Load items from storage on mount
  useEffect(() => {
    const loadPantryItems = async () => {
      try {
        const storedItems = await AsyncStorage.getItem(PANTRY_STORAGE_KEY);
        if (storedItems !== null) {
          setPantryItems(JSON.parse(storedItems));
        }
      } catch (e) {
        console.error("Failed to load pantry items.", e);
        // Handle error appropriately
      } finally {
        setIsLoading(false);
      }
    };
    loadPantryItems();
  }, []);

  // Save items to storage whenever they change
  useEffect(() => {
    const savePantryItems = async () => {
      // Don't save during initial load
      if (!isLoading) {
        try {
          await AsyncStorage.setItem(PANTRY_STORAGE_KEY, JSON.stringify(pantryItems));
        } catch (e) {
          console.error("Failed to save pantry items.", e);
          // Handle error appropriately
        }
      }
    };
    savePantryItems();
  }, [pantryItems, isLoading]);

  const addItem = (item: Omit<PantryItem, 'id'>) => {
    const newItem: PantryItem = {
      ...item,
      id: Date.now().toString(), // Simple unique ID generation
    };
    setPantryItems(prevItems => [...prevItems, newItem]);
  };

  // Function to remove an item by ID
  const removeItem = (id: string) => {
    setPantryItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <PantryContext.Provider value={{ pantryItems, addItem, removeItem, isLoading }}>
      {children}
    </PantryContext.Provider>
  );
};

export const usePantry = () => {
  const context = useContext(PantryContext);
  if (context === undefined) {
    throw new Error('usePantry must be used within a PantryProvider');
  }
  return context;
};
