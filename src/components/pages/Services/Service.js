import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import Table from './Table';
import Add from './AddS'
import Edit from './EditS';

import { moviesPred } from '../../../data/movies';

const Service = () => {
  const [movies, setMovies] = useState(moviesPred);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('movies_data'));
    if (data !== null && Object.keys(data).length !== 0) setMovies(data);
  }, []);

  const handleEdit = id => {
    const [movie] = movies.filter(movie => movie.id === id);

    setSelectedMovie(movie);
    setIsEditing(true);
  };

  const handleDelete = async(id) => {
    try {
      const response = await fetch(`http://localhost:5000/movies/${id}`, {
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
        const [movie] = movies.filter(movie => movie.id === id);

        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: `${movie.movieName}'s data has been deleted.`,
          showConfirmButton: false,
          timer: 1500,
        });

        const moviesCopy = movies.filter(movie => movie.id !== id);
        localStorage.setItem('movies_data', JSON.stringify(moviesCopy));
        setMovies(moviesCopy);
      }
    });
  };

  return (
    <div className="container">
        <>
          <Table
            movies={movies}
            setIsAdding={setIsAdding}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </>
      {isAdding && (
        <Add
          movies={movies}
          setMovies={setMovies}
          setIsAdding={setIsAdding}
        />
      )}
      {isEditing && (
        <Edit
          movies={movies}
          selecMovie={selectedMovie}
          setMovies={setMovies}
          setIsEditing={setIsEditing}
        />
      )}
    </div>
  );
}

export default Service;
