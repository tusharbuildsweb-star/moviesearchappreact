
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query, page = 1, type = '') => {
    try {
        if (!query || query.trim() === '') {
            throw new Error('Search query cannot be empty');
        }

        if (!API_KEY) {
            throw new Error('API key is missing. Please add VITE_OMDB_API_KEY to your .env file');
        }

        let url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;

        if (type && type !== 'all') {
            url += `&type=${type}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === 'False') {
            if (data.Error === 'Movie not found!') {
                return {
                    Search: [],
                    totalResults: '0',
                    Response: 'True',
                    message: 'No movies found matching your search criteria.'
                };
            }
            throw new Error(data.Error || 'An error occurred while searching');
        }

        return {
            Search: data.Search || [],
            totalResults: data.totalResults || '0',
            Response: data.Response
        };

    } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
    }
};

export const getMovieDetails = async (imdbID) => {
    try {
        if (!imdbID) {
            throw new Error('IMDb ID is required');
        }

        if (!API_KEY) {
            throw new Error('API key is missing. Please add VITE_OMDB_API_KEY to your .env file');
        }

        const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === 'False') {
            throw new Error(data.Error || 'Movie not found');
        }

        return data;

    } catch (error) {
        console.error('Error fetching movie details:', error);
        throw error;
    }
};

export const getPosterUrl = (posterUrl) => {
    if (posterUrl && posterUrl !== 'N/A') {
        return posterUrl;
    }
    return 'https://via.placeholder.com/300x450/1e293b/38bdf8?text=No+Poster+Available';
};
