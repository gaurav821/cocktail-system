import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export function useCocktailFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialLetter = searchParams.get("letter") || "A";
  const initialSearch = searchParams.get("search") || "";

  const [selectedLetter, setSelectedLetter] = useState(initialLetter);
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    const params: Record<string, string> = {};
    if (selectedLetter) params.letter = selectedLetter;
    if (search) params.search = search;
    setSearchParams(params, { replace: true });
  }, [selectedLetter, search, setSearchParams]);

  return {
    selectedLetter,
    setSelectedLetter,
    search,
    setSearch
  };
}
