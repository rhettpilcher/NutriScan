import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { FoodItem } from '../data/foodDatabase';

interface AppContextType {
  shoppingList: FoodItem[];
  addToShoppingList: (item: FoodItem) => void;
  removeFromShoppingList: (itemId: string) => void;
  markAsPurchased: (itemId: string) => void;
  clearShoppingList: () => void;
  recentlyViewed: FoodItem[];
  addToRecentlyViewed: (item: FoodItem) => void;
  dietaryPreferences: Record<string, boolean>;
  togglePreference: (preference: string) => void;
  userProfile: {
    name: string;
    email: string;
    avatar: string;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [shoppingList, setShoppingList] = useState<FoodItem[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<FoodItem[]>([]);
  const [dietaryPreferences, setDietaryPreferences] = useState<Record<string, boolean>>({
    'vegan': false,
    'gluten-free': true,
    'dairy-free': false,
    'low-sugar': true,
    'low-sodium': false,
    'high-protein': true,
    'keto-friendly': false,
    'paleo': false,
    'organic': true,
    'whole-grain': false,
  });

  const userProfile = {
    name: 'Person',
    email: 'person@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
  };

  const addToShoppingList = useCallback((item: FoodItem) => {
    setShoppingList(prev => {
      if (prev.some(i => i.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFromShoppingList = useCallback((itemId: string) => {
    setShoppingList(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const markAsPurchased = useCallback((itemId: string) => {
    setShoppingList(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const clearShoppingList = useCallback(() => {
    setShoppingList([]);
  }, []);

  const addToRecentlyViewed = useCallback((item: FoodItem) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(i => i.id !== item.id);
      return [item, ...filtered].slice(0, 20);
    });
  }, []);

  const togglePreference = useCallback((preference: string) => {
    setDietaryPreferences(prev => ({
      ...prev,
      [preference]: !prev[preference]
    }));
  }, []);

  return (
    <AppContext.Provider value={{
      shoppingList,
      addToShoppingList,
      removeFromShoppingList,
      markAsPurchased,
      clearShoppingList,
      recentlyViewed,
      addToRecentlyViewed,
      dietaryPreferences,
      togglePreference,
      userProfile
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
