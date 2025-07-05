import React, { useState, useEffect} from 'react';
import View from './View';

const ViewProducts = () =>{
  const [actors, setActors] = useState([]);

  useEffect(() => {
      const fetchData = async () => {
        try {
          const response = await fetch('http://localhost:5000/actors');
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const result = await response.json();
          setActors(result);
        } catch (err) {
          console.error(err)
        }
      };

      fetchData();
    }, []);

return (
  
  <View actors={actors}/>
  
);
}

export default ViewProducts;