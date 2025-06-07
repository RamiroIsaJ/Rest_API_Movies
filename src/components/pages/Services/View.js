import React from 'react';
import ViewSection from '../../ViewSection';

const View = ({movies}) => {
  movies.forEach((movie, i) => {
    movie.id = i + 1;
  });
return (
    <div className="d-flex flex-column vh-100 justify-content-center align-items-center">
          {movies.length > 0 ? (
            movies.map((movie, i) => (
            i%2 === 0 ?    
              <div key={movie.id}>
                <ViewSection
                    lightBg={true}
                    lightText={false}
                    lightTextDesc={false}
                    topLine={movie.movieYear}
                    headline={movie.movieName}
                    description={movie.movieSinop}
                    buttonLabel={'Learn more'}
                    src={movie.movieImg}
                    alt={movie.movieName}
                    homepage={movie.movieHome}
                    imgStart={''}
                />
              </div>
              :
              <div key={movie.id}>
                <ViewSection
                    lightBg={false}
                    lightText={true}
                    lightTextDesc={true}
                    topLine={movie.movieYear}
                    headline={movie.movieName}
                    description={movie.movieSinop}
                    buttonLabel={'Learn more'}
                    src={movie.movieImg}
                    alt={movie.movieName}
                    homepage={movie.movieHome}
                    imgStart={''}
                />
              </div>
            ))
          ) : (
            <div>
              <ul colSpan={7}>No Movies</ul>
            </div>
          )}

    </div>
);
}

export default View;