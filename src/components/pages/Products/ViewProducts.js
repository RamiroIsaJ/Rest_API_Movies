import React, { useState, useEffect} from 'react';
import View from './View';
import { actorsPred } from '../../../data/actors';

const ViewProducts = () =>{
  const [actors, setActors] = useState(actorsPred);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('actors_data'));
    if (data !== null && Object.keys(data).length !== 0) setActors(data);
  }, []);

return (
  
  <View actors={actors}/>
  
);
}

export default ViewProducts;