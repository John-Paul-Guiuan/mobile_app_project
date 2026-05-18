import React, {
    createContext,
    useState,
} from 'react';

export const FavoritesContext = createContext<any>(null);

export const FavoritesProvider = ({ children }: any) => {
  const [favorites, setFavorites] = useState<any[]>([]);

  const addToFavorites = (recipe: any) => {
    const exists = favorites.find(
      (item) => item.id === recipe.id
    );

    if (!exists) {
      setFavorites([...favorites, recipe]);
    }
  };

  const removeFromFavorites = (id: string) => {
    setFavorites(
      favorites.filter((item) => item.id !== id)
    );
  };

  const isFavorite = (id: string) => {
    return favorites.some(
      (item) => item.id === id
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};