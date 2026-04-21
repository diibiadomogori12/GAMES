import {HStack,List,ListItem,Image,Button, Spinner, Heading,} from "@chakra-ui/react";
import useGenres, { Genre } from "../hooks/useGenres";
import getCroppedImageUrl from "../services/image-url";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null ;
}

const GenreList = ({ onSelectGenre}: Props) => {
  const { data, isLoading, error } = useGenres();

  if (error) return null;

  if (isLoading) return <Spinner />;

  return (
    <>
    <Heading>Genres</Heading>
    
      <List>
        {data.map((genre) => (
          <ListItem key={genre.id} paddingY="30px" >
            <HStack>
              <Image
              objectFit='cover'
                boxSize="50px"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
              />
              <Button
              whiteSpace='normal'
              textAlign='left'
                fontSize="lg"
                variant={"link"}
                onClick={() => onSelectGenre(genre)}
              >
                {genre.name}
              </Button>
            </HStack>
          </ListItem>
        ))}
      </List>
    </>
  );
};

export default GenreList;
