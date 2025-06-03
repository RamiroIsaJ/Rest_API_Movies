import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import {Container} from 'react-bootstrap';
import Header from './Header';
import Table from './Table';
import Add from './AddS'
import Edit from './EditS';

import { moviesData } from '../../../data/movies';

const Service = ({ setIsAuthenticated }) => {
  const [movies, setMovies] = useState(moviesData);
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

  const handleDelete = id => {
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
    <>
    <Container>
      {!isAdding && !isEditing && (
        <>
          <Header
            setIsAdding={setIsAdding}
            setIsAuthenticated={setIsAuthenticated}
          />
          <Table
            movies={movies}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </>
      )}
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
          selectedMovies={selectedMovie}
          setMovies={setMovies}
          setIsEditing={setIsEditing}
        />
      )}

    </Container>
    </>
  );
}

export default Service;
