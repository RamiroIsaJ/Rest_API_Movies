import React, { useState, useEffect} from 'react';
import View from './View';

const ViewServices = () =>{
  const [movies, setMovies] = useState([]);

  useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch('http://localhost:5000/movies');
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const result = await response.json();
          setMovies(result);
        } catch (err) {
          console.error(err)
        }
      };

      fetchData();
    }, []);

return (
  
  <View movies={movies}/>
  
);
}

export default ViewServices;