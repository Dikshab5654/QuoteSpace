export interface Quote {
    quote: string;
    author: string;
    category?: string;
}

export interface QuoteState {
    quote: Quote | null;
    favorites: Quote[];
    loading: boolean;
    error: string | null;
}
