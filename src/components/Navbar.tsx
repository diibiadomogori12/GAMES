import { HStack, Image} from "@chakra-ui/react";
import diibia from '../assets/diibia.png'
import ColorModeSwitch from "./ColorModeSwitch";
import SearchInput from "./SearchInput";

interface Props{
  onSearch : (searchText:string) => void;
  searchText : string;
}

const Navbar = ({onSearch,searchText}:Props) => {
  return (
    <>
      <HStack justifyContent={"space-between"} padding={'5'}>
        <Image src={diibia} boxSize={8} borderRadius={60}/>
        <SearchInput
        searchText={searchText}
        onSearch={onSearch}/>
        <ColorModeSwitch/>
        
      </HStack>
      
    </>
  );
}

export default Navbar;
