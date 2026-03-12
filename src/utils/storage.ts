import AsyncStorage from '@react-native-async-storage/async-storage';
import { Quote } from '../types/Quote';

const FAVORITES_KEY = '@QuoteSpace:favorites';

export const storage = {
    saveFavorites: async (favorites: Quote[]) => {
        try {
            await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        } catch (e) {
            console.error('Failed to save favorites', e);
        }
    },
    loadFavorites: async (): Promise<Quote[]> => {
        try {
            const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Failed to load favorites', e);
            return [];
        }
    },
};
