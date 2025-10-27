import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addNowPlayingMovies } from "../utils/moviesSlice";
import { useEffect } from "react";


const useNowPlayingMovies = () => {

    const dipatch = useDispatch();

    const getNowPlayingMovies = async () => {
    const data = await fetch('https://netflix-movies-and-tv-shows-api-by-apirobots.p.rapidapi.com/v1/netflix?name=robot&page=1',
      API_OPTIONS
    );
    const json = await data.json();
    console.log(json.items);
    dipatch(addNowPlayingMovies(json.results));
  };

  useEffect(() => {
    getNowPlayingMovies();
  },[])
}

export default useNowPlayingMovies;