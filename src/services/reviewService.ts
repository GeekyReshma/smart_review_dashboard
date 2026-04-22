import { reviewItems } from '../data/review-items.json'; // Assuming the data is imported, but since it's in public, need to adjust

// Wait, the data is in public/data, so for Vite, it's accessible as /data/review-items.json

// But to import, perhaps copy to src/data

// First, let's copy the data to src/data/review-items.json

// But to proceed, let's assume we import from public

// Actually, for the service, we'll load from localStorage or seed from the file.

const STORAGE_KEY = 'review_items_v1';

const DELAY = 500;

const FAILURE_RATE = 0.1; // 10%

const simulateDelay = () => new Promise(resolve => setTimeout(resolve, DELAY));

const simulateFailure = () => Math.random() < FAILURE_RATE;

const getStoredItems = (): any[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const setStoredItems = (items: any[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const seedData = () => {
  // Seed from the dataset
  // Since the dataset is in public, we can fetch it or import
  // For simplicity, since it's static, we'll hardcode or fetch
  // But to make it work, let's assume we have the data
  // For now, I'll use a placeholder, but actually, we need to import the data

  // Since the data is JSON, we can fetch it
  return fetch('/data/review-items.json').then(res => res.json());
};

export const getItems = async () => {
  await simulateDelay();
  if (simulateFailure()) throw new Error('API Error');

  let items = getStoredItems();
  if (items.length === 0) {
    // Seed
    items = await seedData();
    setStoredItems(items);
  }
  return items;
};

export const createItem = async (item: any) => {
  await simulateDelay();
  if (simulateFailure()) throw new Error('API Error');

  const items = getStoredItems();
  const newItem = { ...item, id: `sig-${Date.now()}` }; // Generate id
  items.push(newItem);
  setStoredItems(items);
  return newItem;
};

export const updateItem = async (id: string, updates: any) => {
  await simulateDelay();
  if (simulateFailure()) throw new Error('API Error');

  const items = getStoredItems();
  const index = items.findIndex(item => item.id === id);
  if (index === -1) throw new Error('Item not found');
  items[index] = { ...items[index], ...updates };
  setStoredItems(items);
  return items[index];
};

export const deleteItem = async (id: string) => {
  await simulateDelay();
  if (simulateFailure()) throw new Error('API Error');

  const items = getStoredItems();
  const filtered = items.filter(item => item.id !== id);
  if (filtered.length === items.length) throw new Error('Item not found');
  setStoredItems(filtered);
};