// import useData from "./useData";
import genres from "../data/genres";

export interface Genre {
  id: number;
  name: string;
  image_background : string;
}

// const useGenres = () => useData<Genre>('/genres'); //this line uses the server to fetch data dynamically

const useGenres = () => ({data:genres, isLoading:false, error:null}); //uses the local static data from the genres.ts file to fetch data statically. 
  
export default useGenres;
