import axios from 'axios';

// Zero-configuration public API
const api = axios.create({
    baseURL: 'https://zenquotes.io/api',
});

export const fetchRandomQuote = async () => {
    // Use a proxy or direct fetch if allowed, ZenQuotes works well for demos
    const response = await api.get('/random');
    const data = response.data[0];

    return {
        quote: data.q,
        author: data.a,
        category: 'Inspiration', // ZenQuotes doesn't provide category, so we default it
    };
};

export default api;
