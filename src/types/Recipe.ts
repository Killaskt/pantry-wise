export interface Recipe {
  id: string; // Or number
  name: string;
  ingredients: { name: string; quantity: number; unit: string }[];
  instructions: string[];
  cuisine?: string;
  dietaryRestrictions?: string[]; // e.g., ['vegan', 'gluten-free']
  // Add other relevant fields like prep time, cook time, image URL, etc.
}
