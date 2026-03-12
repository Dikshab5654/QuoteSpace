import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Quote, QuoteState } from '../types/Quote';
import { fetchRandomQuote } from '../services/api';
import { storage } from '../utils/storage';

export const getRandomQuote = createAsyncThunk(
    'quotes/getRandomQuote',
    async (_, { rejectWithValue }) => {
        try {
            const quote = await fetchRandomQuote();
            return quote;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch quote');
        }
    }
);

export const loadSavedFavorites = createAsyncThunk(
    'quotes/loadFavorites',
    async () => {
        const favorites = await storage.loadFavorites();
        return favorites;
    }
);

const initialState: QuoteState = {
    quote: null,
    favorites: [],
    loading: false,
    error: null,
};

const quotesSlice = createSlice({
    name: 'quotes',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<Quote>) => {
            const quote = action.payload;
            const index = state.favorites.findIndex(
                (f) => f.quote === quote.quote && f.author === quote.author
            );

            if (index >= 0) {
                state.favorites.splice(index, 1);
            } else {
                state.favorites.push(quote);
            }
            storage.saveFavorites(state.favorites);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getRandomQuote.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getRandomQuote.fulfilled, (state, action: PayloadAction<Quote>) => {
                state.loading = false;
                state.quote = action.payload;
            })
            .addCase(getRandomQuote.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(loadSavedFavorites.fulfilled, (state, action: PayloadAction<Quote[]>) => {
                state.favorites = action.payload;
            });
    },
});

export const { toggleFavorite } = quotesSlice.actions;
export default quotesSlice.reducer;
