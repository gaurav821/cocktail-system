import React, { useMemo } from "react";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useCocktailFilters } from "./hooks/useCocktailFilters";
import {
  useGetCocktailsByFirstLetterQuery,
  useSearchCocktailsQuery,
} from "./features/cocktails/cocktailsApi";
import { useSelector, useDispatch } from "react-redux";
import SearchInput from "./components/SearchInput";
import CocktailCard from "./components/CocktailCard";
import CocktailModal from "./components/CocktailModal";
import {
  addFavourite,
  removeFavourite,
  setModalCocktail,
} from "./features/cocktails/cocktailsSlice";
import FavouritesBar from "./components/FavouritesBar";
import Loader from "./components/Loader";
import MetricsCharts from "./components/MetricsCharts";
import AlphabetTabs from "./components/AlphabetTabs";

const App: React.FC = () => {
  const { selectedLetter, setSelectedLetter, search, setSearch } =
    useCocktailFilters();
  const debouncedSearch = useDebouncedValue(search, 400);

  const dispatch = useDispatch();
  const { favourites, modalCocktail } = useSelector(
    (state: any) => state.cocktails
  );

  const byLetterEnabled = debouncedSearch.length < 3;
  const { data: letterData, isLoading: loadingLetter, isFetching: isFetchingLetter } =
  useGetCocktailsByFirstLetterQuery(selectedLetter, { skip: !byLetterEnabled });

const { data: searchData, isLoading: loadingSearch, isFetching: isFetchingSearch } =
  useSearchCocktailsQuery(debouncedSearch, {
    skip: byLetterEnabled || debouncedSearch.length < 3
  });


  const cocktails = useMemo(() => {
    let arr: any[] = [];

    if (search && search.length >= 3) {
      arr = searchData?.drinks ?? [];

      if (selectedLetter) {
        arr = arr.filter((c) =>
          c.strDrink?.toLowerCase().startsWith(selectedLetter.toLowerCase())
        );
      }
    } else {
      arr = letterData?.drinks ?? [];
    }

    return arr ?? [];
  }, [letterData, searchData, search, selectedLetter]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <nav className="text-sm text-gray-500 mb-6">
        Home / <span className="font-semibold text-black">Cocktails List</span>
      </nav>

      <FavouritesBar
        favourites={favourites}
        onCardClick={(cocktail) => dispatch(setModalCocktail(cocktail))}
        onUnfavourite={(id) => dispatch(removeFavourite(id))}
      />

      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <AlphabetTabs
          selected={selectedLetter}
          onSelect={(letter) => {
            setSelectedLetter(letter);
            setSearch(""); // optional: clear search when letter changes
          }}
          searchSlot={<SearchInput value={search} onChange={setSearch} />}
        >
          {cocktails.length === 0 ? (
            <p>No cocktails found.</p>
          ) : (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {cocktails.map((cocktail: any) => (
                <CocktailCard
                  key={cocktail.idDrink}
                  cocktail={cocktail}
                  isFavourite={
                    !!favourites.find(
                      (f: any) => f.idDrink === cocktail.idDrink
                    )
                  }
                  onFavourite={() =>
                    favourites.find((f: any) => f.idDrink === cocktail.idDrink)
                      ? dispatch(removeFavourite(cocktail.idDrink))
                      : dispatch(addFavourite(cocktail))
                  }
                  onClick={() => dispatch(setModalCocktail(cocktail))}
                />
              ))}
            </div>
          )}
        </AlphabetTabs>
      </div>

      {(loadingLetter || loadingSearch || isFetchingLetter || isFetchingSearch) && <Loader />}


      {!loadingLetter && !loadingSearch && (
        <MetricsCharts cocktails={cocktails} />
      )}

      <CocktailModal
        cocktail={modalCocktail}
        onClose={() => dispatch(setModalCocktail(null))}
      />
    </div>
  );
};

export default App;
