import { Heading } from "@chakra-ui/react";
import { Genre } from "../hooks/useGenres";
import { Platform } from "../hooks/useGames";

interface Props {
  selectedGenre: Genre | null;
  selectedPlatform: Platform | null;
  sortOrder: string;
  //interface Props{
  // gameQuery : GameQuery
//}
}
// const GameHeading =({gameQuery})
// const heading = `${gameQuery.genre?.name || ""} ${gameQuery.platform?.name || ""} Games`;

const GameHeading = ({ selectedGenre, selectedPlatform, sortOrder }: Props) => {
  const heading = `${selectedGenre?.name || ""} ${selectedPlatform?.name || ""} ${sortOrder} Games`;
  return (
    <>
      <Heading as="h1" fontSize='6xl'marginY='5'>{heading}</Heading>
    </>
  );
};

export default GameHeading;
