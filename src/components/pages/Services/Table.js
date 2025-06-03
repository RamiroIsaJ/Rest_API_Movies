import React from 'react';

const Table = ({ movies, handleEdit, handleDelete }) => {
  movies.forEach((movie, i) => {
    movie.id = i + 1;
  });

  return (
    <div className="contain-table">
      <table className="striped-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Salary</th>
            <th>Date</th>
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
                <td>{movie.movieDir}</td>
                <td>{movie.movieSinop} </td>
                <td className="text-right">
                  <button
                    onClick={() => handleEdit(movie.id)}
                    className="button muted-button"
                  >
                    Edit
                  </button>
                </td>
                <td className="text-left">
                  <button
                    onClick={() => handleDelete(movie.id)}
                    className="button muted-button"
                  >
                    Delete
                  </button>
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
  );
};

export default Table;