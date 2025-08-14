import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Cocktail } from '../../types/cocktail';
import { API_BASE_URL } from '../../Utills/utills';

export const cocktailsApi = createApi({
  reducerPath: 'cocktailsApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    getCocktailsByFirstLetter: builder.query<{ drinks: Cocktail[] }, string>({
      query: (letter) => `search.php?f=${letter}`,
    }),
    searchCocktails: builder.query<{ drinks: Cocktail[] }, string>({
      query: (term) => `search.php?s=${term}`,
    }),
    getCocktailDetails: builder.query<{ drinks: Cocktail[] }, string>({
      query: (id) => `lookup.php?i=${id}`,
    }),
  }),
});

export const {
  useGetCocktailsByFirstLetterQuery,
  useSearchCocktailsQuery,
  useGetCocktailDetailsQuery,
} = cocktailsApi;
