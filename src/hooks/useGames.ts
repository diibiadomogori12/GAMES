// import { GameQuery } from "../App";
import useData from "./useData";
import { Genre } from "./useGenres";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number;
  rating_top: number;
}

const useGames = (selectedGenre: Genre | null,selectedPlatform: Platform | null, sortOrder: string, searchText:string) =>useData<Game>( "/games",
    // const useGames =(gameQuery:GameQuery) => useData<Game>('/games',
    {
      params: {
        genres: selectedGenre?.id,
        platforms: selectedPlatform?.id,
        ordering: sortOrder,
        search  : searchText
        //    genres   : gameQuery.genre?.id,
        //    platforms: gameQuery.platform?.id,
        //    ordering : gameQuery.sortOrder
      },
    },
    [selectedGenre?.id, selectedPlatform?.id, sortOrder,searchText]
    // [gameQuery]
  );

export default useGames;
