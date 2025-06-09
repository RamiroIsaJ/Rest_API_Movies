import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import Button from 'react-bootstrap/Button';

const SignOutView = ({setIsAuthenticated}) => {
  const [movies, setMovies] = useState([]);
  const [actors, setActors] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('movies_data'));
    if (data !== null && Object.keys(data).length !== 0) setMovies(data);
  }, []);

    useEffect(() => {
    const data = JSON.parse(localStorage.getItem('actors_data'));
    if (data !== null && Object.keys(data).length !== 0) setActors(data);
  }, []);


    const handleLogout = () => {
    Swal.fire({
      icon: 'question',
      title: 'Logging Out',
      text: 'Are you sure you want to log out?',
      showCancelButton: true,
      confirmButtonText: 'Yes',
    }).then(result => {
      if (result.value) {
        Swal.fire({
          timer: 1500,
          showConfirmButton: false,
          willOpen: () => {
            Swal.showLoading();
          },
          willClose: () => {
            localStorage.setItem('is_authenticated', false);
            setIsAuthenticated(false);
          },
        });
      }
    });
  };
  movies.forEach((movie, i) => {
    movie.id = i + 1;
  });
  actors.forEach((actor, i) => {
    actor.id = i + 1;
  });
  return (
    <div className="d-flex flex-column vh-100 bg-light justify-content-center align-items-center">
        <h1>Movies and Actors View</h1>
          <div style={{ marginTop: '30px', marginBottom: '18px' }}>
              <Button
                variant="primary"
                onClick={() => handleLogout()}
              >
                Save and Out
              </Button>
        </div>
        <h4>Movies List</h4>
        <div className="table-responsive w-75 mt-2 bg-white rounded p-3">
        <table className="table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Year</th>
            <th>Synopsis</th>
            <th>Image</th>
            <th>Home page</th>
            <th colSpan={2} className="text-center">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {movies.length > 0 ? (
            movies.map((movie, i) => (
              <tr key={movie.id}>
                <td>{i + 1}</td>
                <td>{movie.movieName}</td>
                <td>{movie.movieYear}</td>
                <td>{movie.movieSinop} </td>
                <td>{movie.movieHome} </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7}>No Movies</td>
            </tr>
          )}
        </tbody>
        </table>
      </div>
      <h4>Actor List</h4>
        <div className="table-responsive w-75 mt-2 bg-white rounded p-3">
        <table className="table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Year</th>
            <th>Synopsis</th>
            <th>Image</th>
            <th>Home page</th>
            <th colSpan={2} className="text-center">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {actors.length > 0 ? (
            actors.map((actor, i) => (
              <tr key={actor.id}>
                <td>{i + 1}</td>
                <td>{actor.actorName}</td>
                <td>{actor.actorYear}</td>
                <td>{actor.actorSinop} </td>
                <td>{actor.actorHome} </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7}>No Actors</td>
            </tr>
          )}
        </tbody>
        </table>
      </div>
    </div>
  );
}

export default SignOutView;