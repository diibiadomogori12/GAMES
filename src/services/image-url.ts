import diibia from "../assets/diibia.png";

const getCroppedImageUrl = (url: string) => {
  if (!url) return diibia;

  const target = "media/";
  const index = url.indexOf(target) + target.length;
  return url.slice(0, index) + "crop/600/400/" + url.slice(index);
};

export default getCroppedImageUrl;
