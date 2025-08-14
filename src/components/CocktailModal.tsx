import React from "react";
import type { Cocktail } from "../types/cocktail";
import { X } from "lucide-react";

interface Props {
  cocktail: Cocktail | null;
  onClose: () => void;
}

const CocktailModal: React.FC<Props> = ({ cocktail, onClose }) => {
  if (!cocktail) return null;

  const ingredients = [];
  for (let i = 1; i <= 15; i++) {
    const ing = cocktail[`strIngredient${i}` as keyof Cocktail] as
      | string
      | null;
    const meas = cocktail[`strMeasure${i}` as keyof Cocktail] as string | null;
    if (ing) {
      ingredients.push(`${meas ? meas : ""} ${ing}`.trim());
    }
  }

  return (
    <div
    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <div
      className="bg-white rounded-lg max-w-md w-full relative shadow-lg max-h-[90vh] flex flex-col"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b px-4 py-3 sticky top-0 bg-white z-10">
        <h2 className="text-lg font-bold">{cocktail.strDrink}</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl leading-none"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
  
      <div className="overflow-y-auto p-4 space-y-3">
        <img
          src={cocktail.strDrinkThumb}
          alt={cocktail.strDrink}
          className="w-full border border-gray-200 rounded-lg object-cover"
        />
  
        <p className="text-sm text-gray-500">
          <strong>Category:</strong> {cocktail.strCategory}
        </p>
        <p className="text-sm text-gray-500">
          <strong>Type:</strong> {cocktail.strAlcoholic}
        </p>
        <p className="text-sm text-gray-500">
          <strong>Glass:</strong> {cocktail.strGlass}
        </p>
  
        {ingredients.length > 0 && (
          <div>
            <h3 className="font-semibold mb-1">Ingredients:</h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {ingredients.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
  
        <div>
          <h3 className="font-semibold mb-1">Instructions:</h3>
          <p className="text-gray-700 text-sm">{cocktail.strInstructions}</p>
        </div>
  
        {cocktail.strVideo && (
          <a
            href={cocktail.strVideo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline text-sm"
          >
            Watch tutorial video
          </a>
        )}
      </div>
    </div>
  </div>
  
  );
};

export default CocktailModal;
