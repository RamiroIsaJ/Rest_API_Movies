import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';

const Add = ({ movies, setMovies, setIsAdding }) => {

  const [movieName, setMovieName] = useState('');
  const [movieYear, setMovieYear] = useState('');
  const [movieSinop, setMovieSinop] = useState('');
  const [movieImg, setMovieImg] = useState('');
  const [movieHome, setMovieHome] = useState('');

  const handleAdd = async(e) => {
    e.preventDefault();

    if (!movieName || !movieYear || !movieSinop || !movieImg || !movieHome ) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const id = movies.length + 1;
    const newMovieP = {
      id: id,
      movieName: movieName,
      movieYear: movieYear,
      movieSinop: movieSinop,
      movieImg: movieImg,
      movieHome: movieHome
    };

    const newMovie = {
      id,
      movieName,
      movieYear,
      movieSinop,
      movieImg,
      movieHome
    };
    try {
      const response = await fetch('http://localhost:5000/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newMovieP),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // const data = await response.json();
    }catch (err) {
       console.error(err)
    }

     movies.push(newMovie);
     localStorage.setItem('movies_data', JSON.stringify(movies));
     setMovies(movies);
    setIsAdding(false);


    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: `${movieName}'s data has been Added.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
        <>
          <Container>
          <Row className="justify-content-md-center mt-5">
            <Col xs={12} md={6}>
              <h2 className="text-center mb-4">Add new Movie</h2>
              <Form onSubmit={handleAdd}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie name </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter name"
                    onChange={e => setMovieName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie year </Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="2020"
                    onChange={e => setMovieYear(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie synopsis </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter synopsis"
                    onChange={e => setMovieSinop(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie image </Form.Label>
                  <Form.Control
                    type="url"
                    placeholder="www.movies.com/image.png"
                    onChange={e => setMovieImg(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Movie page </Form.Label>
                  <Form.Control
                    type="url"
                    placeholder="www.movies.com"
                    onChange={e => setMovieHome(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-5">
                  <Button variant="primary" type="submit" value="Add" className="w-50">
                    Enter
                  </Button>
                 <Button variant="danger" type="reset" value="Cancel" className="w-50">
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

export default Add;