import { Badge } from "@chakra-ui/react";

interface Props {
  score: number;
}

const CriticScore = ({ score }: Props) => {
  let color = score === 92 ? "red" : score > 95 ? "green" : score < 95 ? "yellow" : "";

  return (
    <>
      <Badge fontSize={15} paddingX={3} borderRadius="4px" colorScheme={color}>
        {score}
      </Badge>
    </>
  );
};

export default CriticScore;
