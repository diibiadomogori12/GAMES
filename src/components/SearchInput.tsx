import { Input, InputGroup, InputLeftElement } from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";
import { useRef } from "react";

interface Props {
  onSearch: (searchText: string) => void;
  searchText: string;
}

const SearchInput = ({ onSearch }: Props) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (ref.current) onSearch(ref.current.value);
        }}
      >
        <InputGroup>
          <InputLeftElement
            children={<BsSearch />}
            color={"lime"}
            backgroundColor={"white"}
            width={10}
            borderRadius="80px"
          />
          <Input
            ref={ref}
            borderRadius={20}
            placeholder="search games... "
            variant="filled"
            backgroundColor={"purple.100"}
            width={'1000px'}
          />
        </InputGroup>
      </form>
    </>
  );
};

export default SearchInput;
