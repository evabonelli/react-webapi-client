import { createContext, useContext, useState } from "react";

const FavoriteContext = createContext({});

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState([]); //array di id dei post preferiti
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);


  const toggleFavorite = (postId) => {
    if (favorites.includes(postId)) {
      setFavorites(favorites.filter(id => id !== postId));
    } else {
      setFavorites([...favorites, postId]);
    }
  };

  return (
    <FavoriteContext.Provider value={{
      favorites,
      toggleFavorite,
      showOnlyFavorites,
      setShowOnlyFavorites
    }}>
      {children}
    </FavoriteContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoriteContext);
}