import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';

const Edit = ({ movies, selecMovie, setMovies, setIsEditing}) => {
  const id = selecMovie.id;

  const [movieName, setMovieName] = useState(selecMovie.movieName);
  const [movieGene, setMovieGene] = useState(selecMovie.movieGene);
  const [movieYear, setMovieYear] = useState(selecMovie.movieYear);
  const [movieDire, setMovieDire] = useState(selecMovie.movieDire);
  const [movieSinop, setMovieSinop] = useState(selecMovie.movieSinop);

  const handleUpdate = e => {
    e.preventDefault();

    if (!movieName || !movieGene || !movieYear || !movieDire || !movieSinop) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const movie = {
      id,
      movieName,
      movieGene,
      movieYear,
      movieDire,
      movieSinop,
    };

    for (let i = 0; i < movies.length; i++) {
      if (movies[i].id === id) {
        movies.splice(i, 1, movie);
        break;
      }
    }

    localStorage.setItem('movies_data', JSON.stringify(movies));
    setMovies(movies);
    setIsEditing(false);

    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: `${movieName}'s data has been updated.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
        <>
          <Container>
          <Row className="justify-content-md-center mt-5">
            <Col xs={12} md={6}>
              <h2 className="text-center mb-4">Edit No. {id} Movie</h2>
              <Form onSubmit={handleUpdate}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie name </Form.Label>
                  <Form.Control
                    type="text"
                    value={movieName}
                    onChange={e => setMovieName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie genre </Form.Label>
                  <Form.Control
                    type="text"
                    value={movieGene}
                    onChange={e => setMovieGene(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie year </Form.Label>
                  <Form.Control
                    type="number"
                    value={movieYear}
                    onChange={e => setMovieYear(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie director </Form.Label>
                  <Form.Control
                    type="text"
                    value={movieDire}
                    onChange={e => setMovieDire(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie synopsis </Form.Label>
                  <Form.Control
                    type="text"
                    value={movieSinop}
                    onChange={e => setMovieSinop(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-5">
                  <Button variant="primary" type="submit" value="Update" className="w-100">
                    Update
                  </Button>
                 <Button variant="danger" type="reset" value="Cancel" className="w-100">
                    Cancel
                  </Button>
                </Form.Group> 
              </Form>
            </Col>
          </Row>
        </Container>
        </>
  );
};

export default Edit;