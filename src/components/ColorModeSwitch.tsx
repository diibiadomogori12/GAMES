import { HStack,Switch,Text,useColorMode } from "@chakra-ui/react";

const ColorModeSwitch = () => {
    const{ colorMode ,toggleColorMode } = useColorMode();
  return (
    <>
      <HStack>
    <Switch colorScheme={'cyan'} isChecked={colorMode==='dark'} onChange={toggleColorMode} size={'lg'}></Switch>
        <Text whiteSpace='nowrap' fontWeight={'medium'} fontSize={'2xl'}> Dark Mode</Text>
      </HStack>
    </>
  );
}

export default ColorModeSwitch;


