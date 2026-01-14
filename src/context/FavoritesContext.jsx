import { createContext, useContext, useState, useEffect } from 'react';



const FavoritesContext = createContext();

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
};

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);


    useEffect(() => {
        try {
            const storedFavorites = localStorage.getItem('movieFavorites');
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error('Error loading favorites from localStorage:', error);
        }
    }, []);


    useEffect(() => {
        try {
            localStorage.setItem('movieFavorites', JSON.stringify(favorites));
        } catch (error) {
            console.error('Error saving favorites to localStorage:', error);
        }
    }, [favorites]);


    const addFavorite = (movie) => {
        setFavorites((prev) => {

            if (prev.some((fav) => fav.imdbID === movie.imdbID)) {
                return prev;
            }
            return [...prev, movie];
        });
    };


    const removeFavorite = (imdbID) => {
        setFavorites((prev) => prev.filter((fav) => fav.imdbID !== imdbID));
    };


    const toggleFavorite = (movie) => {
        if (isFavorite(movie.imdbID)) {
            removeFavorite(movie.imdbID);
        } else {
            addFavorite(movie);
        }
    };


    const isFavorite = (imdbID) => {
        return favorites.some((fav) => fav.imdbID === imdbID);
    };

    const value = {
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
};
