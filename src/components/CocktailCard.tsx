import React from "react";
import type { Cocktail } from "../types/cocktail";
import HeartIcon from "../icons/HeartIcon";

interface Props {
  cocktail: Cocktail;
  isFavourite: boolean;
  onFavourite: () => void;
  onClick: () => void;
}

const CocktailCard: React.FC<Props> = ({
  cocktail,
  isFavourite,
  onFavourite,
  onClick,
}) => (
  <div
    className="bg-white border rounded-lg shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-lg relative"
    onClick={onClick}
  >
    <img
      src={cocktail.strDrinkThumb}
      alt={cocktail.strDrink}
      className="w-full aspect-[4/3] object-cover"
    />

    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-semibold">{cocktail.strDrink}</h3>
      <p className="text-sm text-gray-500">{cocktail.strCategory}</p>
      <p className="text-sm text-gray-600 mt-1">
        {cocktail.strInstructions.slice(0, 70)}..
      </p>
      <a href="#" className="mt-auto text-gray-500 text-sm underline pt-2">
        Watch video instructions
      </a>
    </div>

    {/* Favourite button */}
    <button
      className="absolute bottom-3 right-3 bg-white p-1 rounded-full shadow hover:scale-110 transition"
      onClick={(e) => {
        e.stopPropagation();
        onFavourite();
      }}
    >
      <HeartIcon filled={isFavourite} size={20} />
    </button>
  </div>
);

export default CocktailCard;
