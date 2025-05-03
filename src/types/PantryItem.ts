export interface PantryItem {
  id: string; // Or number, depending on your backend
  name: string;
  quantity: number;
  unit: string; // e.g., 'grams', 'ml', 'pcs'
}
