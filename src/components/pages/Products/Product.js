import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import Table from './Table';
import AddP from './AddP';
import EditP from './EditP';

import { actorsPred } from '../../../data/actors';

const Product = () => {
  const [actors, setActors] = useState(actorsPred);
  const [selectedActor, setSelectedActor] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('actors_data'));
    if (data !== null && Object.keys(data).length !== 0) setActors(data);
  }, []);

  const handleEdit = id => {
    const [actor] = actors.filter(actor => actor.id === id);

    setSelectedActor(actor);
    setIsEditing(true);
  };

  const handleDelete = async(id) => {
    try {
      const response = await fetch(`http://localhost:5000/actors/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json', // Optional, depending on your API
          },
        });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // const data = await response.json();
    }catch (err) {
       console.error(err)
    }
    Swal.fire({
      icon: 'warning',
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel!',
    }).then(result => {
      if (result.value) {
        const [actor] = actors.filter(actor => actor.id === id);
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: `${actor.actorName}'s data has been deleted.`,
          showConfirmButton: false,
          timer: 1500,
        });

        const actorsCopy = actors.filter(actor => actor.id !== id);
        localStorage.setItem('actors_data', JSON.stringify(actorsCopy));
        setActors(actorsCopy);
      }
    });
  };

  return (
    <div className="container">
        <>
          <Table
            actors={actors}
            setIsAdding={setIsAdding}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </>
      {isAdding && (
        <AddP
          actors={actors}
          setActors={setActors}
          setIsAdding={setIsAdding}
        />
      )}
      {isEditing && (
        <EditP
          actors={actors}
          selecActor={selectedActor}
          setActors={setActors}
          setIsEditing={setIsEditing}
        />
      )}
    </div>
  );
}

export default Product;