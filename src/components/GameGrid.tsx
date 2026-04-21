import GameCard from "./GameCard";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GameCardSkeleton from "./GameCardSkeleton";
import useGames, { Platform } from "../hooks/useGames";
import { Genre } from "../hooks/useGenres";
// import useGames from "../hooks/useGames";
// import { GameQuery } from "../App";

interface Props {
  selectedGenre: Genre | null;
  selectedPlatform: Platform | null;
  sortOrder: string;
  searchText : string
  // gameQuery : GameQuery
}

const GameGrid = ({ selectedGenre, selectedPlatform, sortOrder,searchText }: Props) => {
  const { data, error, isLoading } = useGames(selectedGenre,selectedPlatform, sortOrder,searchText);
  // const GameGrid = ({gameQuery}: Props) => {
  // const {data, error, isLoading } = useGames(gameQuery);

  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];
  if(error) return <Text>{error}</Text>

  return (
    <>
      
      <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} spacing={10}>
        {isLoading &&
          skeletons.map((skeleton) => <GameCardSkeleton key={skeleton} />)}
        {data.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </SimpleGrid>
    </>
  );
};
export default GameGrid;
