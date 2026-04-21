import { useState } from "react";
import { Box, Grid, GridItem, HStack, Show, Button} from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import GenreList from "./components/GenreList";
import GameGrid from "./components/GameGrid";
import { Genre } from "./hooks/useGenres";
import { Platform } from "./hooks/useGames";
import PlatformSelector from "./components/PlatformSelector";
import SortSelector from "./components/SortSelector";
import GameHeading from "./components/GameHeading";
import Alert from "./components/Alert";
import Buttons from "./components/Buttons";

// export interface GameQuery {
//   genre : Genre | null;
//   platform : Platform| null;
//   sortOrder : string;
//  searchText : string;
// }

function App() {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>( null);
  const [sortOrder, setSortOrder] = useState("");
  const [searchText, setSearchText] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  // const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery)

  return (
    <>
      <Grid
        templateAreas={{
          base: `"nav"  "main"`,
          sm: `"nav nav"  "main"`,
          md: `"nav nav" "aside"`,
          lg: `"nav nav"  "aside main"`,
        }}
        templateColumns={{
          base: "1fr",
          lg: "200px  1fr",
        }}
      >
        <GridItem area="nav">
          <Navbar
            searchText={searchText}
            onSearch={(searchText) => setSearchText(searchText)}
          />
        </GridItem>
        <Show above="lg">
          <GridItem area="aside" paddingX={4} marginTop="16px">
            <GenreList
              selectedGenre={selectedGenre}
              onSelectGenre={(genre) => setSelectedGenre(genre)}
            />
            {/* <GenreList selectedGenre={gameQuery.genre} onSelectGenre={(genre) => setGameQuery({...gameQuery, genre})} /> */}
          </GridItem>
        </Show>
        <GridItem area="main">
          <Box paddingX={5} width="100%" marginTop="-20px">
            <GameHeading
              selectedPlatform={selectedPlatform}
              selectedGenre={selectedGenre}
              sortOrder={sortOrder}
            />
            {/* <GameHead gameQuery={gameQuery}/> */}
            <HStack spacing={5} marginBottom="40px">
              <PlatformSelector
                selectedPlatform={selectedPlatform}
                onSelectPlatform={(platform) => setSelectedPlatform(platform)}
              />
              {/* <PlatformSelector selectedPlatform={gameQuery.platform} onSelectPlatform={(platform) => setGameQuery({...gameQuery, platform})}/> */}

              <SortSelector
                sortOrder={sortOrder}
                onSelectSortOrder={(sortOrder) => setSortOrder(sortOrder)}
              />
              {/* <SortSelector sortOrder={gameQuery.sortOrder} onSelectSortOrder={(sortOrder) =>setGameQuery({...gameQuery, sortOrder})} /> */}
            </HStack>
            <GameGrid
              selectedPlatform={selectedPlatform}
              selectedGenre={selectedGenre}
              sortOrder={sortOrder}
              searchText={searchText}
            />
            {/* <GameGrid gameQuery={gameQuery} /> */}
            {showAlert && <Alert children="Alert Message" onClose={() => setShowAlert(false)} />}
            <Button backgroundColor={'green.900'}  borderRadius={15} onClick={() => setShowAlert(true)} marginTop={5} width={"300px"}>Click Me</Button>

            <Buttons color="green"children="My Button" onClick={() => console.log("Jah is GOD")}/>
          </Box>
        </GridItem>
      </Grid>
    </>
  );
}
export default App;
