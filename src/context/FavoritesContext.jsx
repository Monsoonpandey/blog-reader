import React, { createContext, useState, useEffect, useContext } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);

    // Load favorites from localStorage on initial render
    useEffect(() => {
        const savedFavorites = localStorage.getItem('blogFavorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
    }, []);

    // Save favorites to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('blogFavorites', JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (blog) => {
        setFavorites((prevFavorites) => [...prevFavorites, blog]);
    };

    const removeFavorite = (blogId) => {
        setFavorites((prevFavorites) =>
            prevFavorites.filter((blog) => blog.id !== blogId)
        );
    };

    const isFavorite = (blogId) => {
        return favorites.some((blog) => blog.id === blogId);
    };

    const toggleFavorite = (blog) => {
        if (isFavorite(blog.id)) {
            removeFavorite(blog.id);
        } else {
            addFavorite(blog);
        }
    };

    return (
        <FavoritesContext.Provider value={{
            favorites,
            addFavorite,
            removeFavorite,
            isFavorite,
            toggleFavorite
        }}>
            {children}
        </FavoritesContext.Provider>
    );
};