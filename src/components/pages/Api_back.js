export const getAllActors = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
        const actors= JSON.parse(localStorage.getItem('actors_data')) || [];
      resolve(JSON.stringify(actors));
    }, 50);
  });
};

export const getAllMovies = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
        const movies = JSON.parse(localStorage.getItem('movies_data')) || [];
      resolve(JSON.stringify(movies));
    }, 50);
  });
};

export const getActorByIdF = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const actors = JSON.parse(localStorage.getItem("actors_data")) || [];
      const actor = actors.find(item => item.id === Number(id));
      if (actor) {
        resolve(actor);
      } else {
        reject(new Error("Actor not found"));
      }
    }, 50);
  });
};


export const getMovieByIdF = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const movies = JSON.parse(localStorage.getItem("movies_data")) || [];
      const movie = movies.find(item => item.id === Number(id));
      if (movie) {
        resolve(movie);
      } else {
        reject(new Error("Movie not found"));
      }
    }, 50);
  });
};

export const postNewActor = (actor) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const actors= JSON.parse(localStorage.getItem('actors_data')) || [];
      actors.push(actor);
      localStorage.setItem('actors_data', JSON.stringify(actors));
      resolve(actor);
    }, 50);
  });
};


export const postNewMovie = (movie) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const movies = JSON.parse(localStorage.getItem('movies_data')) || [];
      movies.push(movie);
      localStorage.setItem('movies_data', JSON.stringify(movies));
      resolve(movie);
    }, 50);
  });
};

export const putMovieN = (id, movie) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const movies = JSON.parse(localStorage.getItem('movies_data')) || [];
      const movieidx = movies.findIndex(item => item.id === Number(id));
      if (movieidx === -1) {
        reject(new Error('Movie not found'));
        return;
      }
      movies[movieidx].movieName = movie.movieName;
      movies[movieidx].movieYear = movie.movieYear;
      movies[movieidx].movieSinop = movie.movieSinop;
      movies[movieidx].movieHome = movie.movieHome;
      movies[movieidx].movieImg = movie.movieImg;
      localStorage.setItem('movies_data', JSON.stringify(movies));
      resolve(movie);
    }, 50);
  });
};

export const putActorN = (id, actor) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const actors = JSON.parse(localStorage.getItem('actors_data')) || [];
      const actoridx = actors.findIndex(item => item.id === Number(id));
      if (actoridx === -1) {
        reject(new Error('Actor not found'));
        return;
      }
      actors[actoridx].actorName = actor.actorName;
      actors[actoridx].actorYear = actor.actorYear;
      actors[actoridx].actorSinop = actor.actorSinop;
      actors[actoridx].actorHome = actor.actorHome;
      actors[actoridx].actorImg = actor.actorImg;
      localStorage.setItem('actors_data', JSON.stringify(actors));
      resolve(actor);
    }, 50);
  });
};


export const deleteAllMov = () => {
  return new Promise(() => {
    setTimeout(() => {
      JSON.parse(localStorage.removeItem('movies_data'));
    }, 50);
  });
};

export const deleteAllAct = () => {
  return new Promise(() => {
    setTimeout(() => {
      JSON.parse(localStorage.removeItem('actors_data'));
    }, 50);
  });
};

export const deleteActorByIdF = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const actors = JSON.parse(localStorage.getItem("actors_data")) || [];
      const actor = actors.find(item => item.id === Number(id));
      if (actor) {
        const updatedActors = actors.filter(actorD => actorD.id !== Number(id));
        localStorage.setItem('actors_data', JSON.stringify(updatedActors));
        resolve(actor);
      } else {
        reject(new Error("Actor not found"));
      }
    }, 50);
  });
};


export const deleteMovieByIdF = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const movies = JSON.parse(localStorage.getItem("movies_data")) || [];
      const movie = movies.find(item => item.id === Number(id));
      if (movie) {
        const updatedMovies = movies.filter(movieD => movieD.id !== Number(id));
        localStorage.setItem('movies_data', JSON.stringify(updatedMovies));
        resolve(movie);
      } else {
        reject(new Error("Movie not found"));
      }
    }, 50);
  });
};