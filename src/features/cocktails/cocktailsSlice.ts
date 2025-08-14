import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type{ Cocktail } from '../../types/cocktail';

interface CocktailsState {
  favourites: Cocktail[];
  modalCocktail: Cocktail | null;
}

function loadFavourites() {
  try {
    const favs = localStorage.getItem('favourites');
    return favs ? JSON.parse(favs) : [];
  } catch { return []; }
}

const initialState: CocktailsState = {
  favourites: loadFavourites(),
  modalCocktail: null,
};

const cocktailsSlice = createSlice({
  name: 'cocktails',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<Cocktail>) {
      if (!state.favourites.find(f => f.idDrink === action.payload.idDrink)) {
        state.favourites.push(action.payload);
        localStorage.setItem('favourites', JSON.stringify(state.favourites));
      }
    },
    removeFavourite(state, action: PayloadAction<string>) {
      state.favourites = state.favourites.filter(f => f.idDrink !== action.payload);
      localStorage.setItem('favourites', JSON.stringify(state.favourites));
    },
    setModalCocktail(state, action: PayloadAction<Cocktail | null>) {
      state.modalCocktail = action.payload;
    },
  },
});

export const { addFavourite, removeFavourite, setModalCocktail } = cocktailsSlice.actions;
export default cocktailsSlice.reducer;
