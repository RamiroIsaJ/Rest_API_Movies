import React from 'react';
import Button from 'react-bootstrap/Button';

const Table = ({ movies, setIsAdding, handleEdit, handleDelete }) => {
  movies.forEach((movie, i) => {
    movie.id = i + 1;
  });

  return (
    <div className="d-flex flex-column vh-100 bg-light justify-content-center align-items-center">
        <h1>EMovies Management Software</h1>
          <div style={{ marginTop: '30px', marginBottom: '18px' }}>
              <Button
                variant="primary"
                onClick={() => setIsAdding(true)}
              >
                Add new movie
              </Button>
        </div>
        <h4>Movies List</h4>
        <div className="table-responsive w-75 mt-2 bg-white rounded p-3">
        <table className="table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Genre</th>
            <th>Year</th>
            <th>Director</th>
            <th>Synopsis</th>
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
                <td>{movie.movieGene}</td>
                <td>{movie.movieYear}</td>
                <td>{movie.movieDire}</td>
                <td>{movie.movieSinop} </td>
                <td className="text-right">
                  <Button
                    variant="primary"
                    onClick={() => handleEdit(movie.id)}
                  >
                    Edit
                  </Button>
                </td>
                <td className="text-left">
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(movie.id)}
                  >
                    Delete
                  </Button>
                </td>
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
    </div>
  );
};

export default Table;

