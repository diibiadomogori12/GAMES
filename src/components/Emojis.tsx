import flower from "../assets/flower.jpg";
import fruit from "../assets/fruit.jpg";
import rose from "../assets/rose.jpeg";
import head from "../assets/head.jpg";
import heart from "../assets/heart.jpg";
import thumbs from "../assets/thumbs.jpg";
import { HStack, Image, ImageProps } from "@chakra-ui/react";

interface Props {
  rating: number;
}

const Emojis = ({ rating }: Props) => {
  if (rating < 1) return null;

  const emojiMap: { [key: number]: ImageProps } = {
    2: { src: flower, alt: "flower" },
    3: { src: fruit, alt: "fruit" },
    4: { src: head, alt: "head" },
    5: { src: heart, alt: "heart" },
    6: { src: rose, alt: "rose" },
    7: { src: thumbs, alt: "thumbs" },
  };

  return (
    <HStack spacing={3}>
      {Object.entries(emojiMap).map(([key , props]) => (
        <Image key={key} {...props} boxSize="20px" marginTop={2} />
      ))}
    </HStack>
    // <Image {...emojiMap[rating]} boxSize="20px" />
  );
};

export default Emojis;
