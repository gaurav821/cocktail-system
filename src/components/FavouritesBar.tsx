import React from "react";
import type { Cocktail } from "../types/cocktail";
import CocktailCard from "./CocktailCard";

interface Props {
  favourites: Cocktail[];
  onCardClick: (cocktail: Cocktail) => void;
  onUnfavourite: (idDrink: string) => void;
}

const FavouritesBar: React.FC<Props> = ({
  favourites,
  onCardClick,
  onUnfavourite,
}) => {
  if (favourites.length === 0) return null;

  return (
    <div className="mb-5">
      <h2 className="font-bold mb-2">Favourites</h2>
      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {favourites.map((cocktail) => (
          <CocktailCard
            key={cocktail.idDrink}
            cocktail={cocktail}
            isFavourite={true}
            onFavourite={() => onUnfavourite(cocktail.idDrink)}
            onClick={() => onCardClick(cocktail)}
          />
        ))}
      </div>
    </div>
  );
};

export default FavouritesBar;
