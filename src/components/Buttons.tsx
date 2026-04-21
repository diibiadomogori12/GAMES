import { Button,} from "@chakra-ui/react";

interface Props{
  children : string;
  color? : 'red'|'blue'| 'green'| 'yellow';
  onClick : () => void;
}

const Buttons = ({children, onClick, color='yellow'}:Props) => {
  return (
    <>
    <Button className= {color} onClick={onClick} variant={"solid"}  marginTop={5} marginLeft={'300px'} width={'300px'} borderRadius={15} backgroundColor={'green.900'}>{children}</Button>
      
    </>
  );
}

export default Buttons;
