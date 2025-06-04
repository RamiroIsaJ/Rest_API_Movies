import React from 'react';

import SignOut from '../SignOut/SignOut';

const Head = ({ setIsAdding, setIsAuthenticated }) => {
  return (
    <header>
      <h1>EMovies Management Software</h1>
      <div style={{ marginTop: '30px', marginBottom: '18px' }}>
        <button onClick={() => setIsAdding(true)}>Add Movie</button>
        <SignOut setIsAuthenticated={setIsAuthenticated} />
      </div>
    </header>
  );
};

export default Head;