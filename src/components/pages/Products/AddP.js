import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';

const AddP = ({actors, setActors, setIsAdding }) => {

  const [actorName, setActorName] = useState('');
  const [actorYear, setActorYear] = useState('');
  const [actorSinop, setActorSinop] = useState('');
  const [actorImg, setActorImg] = useState('');
  const [actorHome, setActorHome] = useState('');

  const handleAdd = async(e)  => {
    e.preventDefault();

    if (!actorName || !actorYear || !actorSinop || !actorImg || !actorHome ) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const id = actors.length + 1;
    const newActor = {
      id,
      actorName,
      actorYear,
      actorSinop,
      actorImg,
      actorHome
    };

    const newActorP = {
      id: id,
      actorName: actorName,
      actorYear: actorYear,
      actorSinop: actorSinop,
      actorImg: actorImg,
      actorHome: actorHome
    };


    try {
      const response = await fetch('http://localhost:5000/actors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newActorP),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // const data = await response.json();
    }catch (err) {
       console.error(err)
    }


    actors.push(newActor);
    localStorage.setItem('actors_data', JSON.stringify(actors));
    setActors(actors);
    setIsAdding(false);

    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: `${actorName}'s data has been Added.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
        <>
          <Container>
          <Row className="justify-content-md-center mt-5">
            <Col xs={12} md={6}>
              <h2 className="text-center mb-4">Add new Actor</h2>
              <Form onSubmit={handleAdd}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor name </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter name"
                    onChange={e => setActorName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Active from year </Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="2020"
                    onChange={e => setActorYear(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor synopsis </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter synopsis"
                    onChange={e => setActorSinop(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor image </Form.Label>
                  <Form.Control
                    type="url"
                    placeholder="www.movies.com/image.png"
                    onChange={e => setActorImg(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor page </Form.Label>
                  <Form.Control
                    type="url"
                    placeholder="www.movies.com"
                    onChange={e => setActorHome(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-5">
                  <Button variant="primary" type="submit" value="Add" className="w-25">
                    Enter
                  </Button>
                 <Button variant="danger" type="reset" value="Cancel" className="w-25">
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

export default AddP;