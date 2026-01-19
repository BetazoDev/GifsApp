import { Header } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { PreviousSeaches } from "./gif/components/PreviousSeaches";
import { GifCard } from "./gif/components/GifCard";

import { useGif } from "./gif/Hooks/useGif";

export const GifsApp = () => {
  const { gifs, handleSearch, previousTerms, handleTermClicked } = useGif();

  return (
    <>
      {/* HEADER */}
      <Header
        title="Buscador de Gifs"
        description="Pequeña aplicación para buscar gifs desde la API giphy"
      />

      {/* SEARCH */}
      <SearchBar
        placeholder="Buscar Gif"
        buttonText="Buscar"
        onQuery={handleSearch}
      />

      {/* BÚSQUEDAS PREVIAS */}
      <PreviousSeaches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* GIFS */}
      <GifCard gifS={gifs} />
    </>
  );
};
