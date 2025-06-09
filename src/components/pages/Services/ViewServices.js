import React, { useState, useEffect} from 'react';
import View from './View';
import { moviesPred } from '../../../data/movies';

const ViewServices = () =>{
  const [movies, setMovies] = useState(moviesPred);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('movies_data'));
    if (data !== null && Object.keys(data).length !== 0) setMovies(data);
  }, []);

    const moviesdata = new FormData();
    moviesdata.append( "json", JSON.stringify( movies) );
return (
  
  <View movies={movies}/>
  
);
}

export default ViewServices;