import React from 'react';
import Button from 'react-bootstrap/Button';

const Table = ({ actors, setIsAdding, handleEdit, handleDelete }) => {
  actors.forEach((actor, i) => {
    actor.id = i + 1;
  });

  return (
    <div className="d-flex flex-column vh-100 bg-light justify-content-center align-items-center">
        <h1>Actors Management Page</h1>
          <div style={{ marginTop: '30px', marginBottom: '18px' }}>
              <Button
                variant="primary"
                onClick={() => setIsAdding(true)}
              >
                Add new actor
              </Button>
        </div>
        <h4>Actors List</h4>
        <div className="table-responsive w-75 mt-2 bg-white rounded p-3">
        <table className="table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Active Year</th>
            <th>Synopsis</th>
            <th>Image</th>
             <th>Web page</th>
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
                <td>{actor.actorImg} </td>
                <td>{actor.actorHome} </td>
                <td className="text-right">
                  <Button
                    variant="primary"
                    onClick={() => handleEdit(actor.id)}
                  >
                    Edit
                  </Button>
                </td>
                <td className="text-left">
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(actor.id)}
                  >
                    Delete
                  </Button>
                </td>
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
};

export default Table;