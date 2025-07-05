import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';

const EditP = ({ actors, selecActor, setActors, setIsEditing}) => {
  const id = selecActor.id;

  const [actorName, setActorName] = useState(selecActor.actorName);
  const [actorYear, setActorYear] = useState(selecActor.actorYear);
  const [actorSinop, setActorSinop] = useState(selecActor.actorSinop);
  const [actorImg, setActorImg] = useState(selecActor.actorImg);
  const [actorHome, setActorHome] = useState(selecActor.actorHome);

  const handleUpdate = async(e) => {
    e.preventDefault();

    if (!actorName || !actorYear || !actorSinop || !actorImg || !actorHome) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const actor = {
      id,
      actorName,
      actorYear,
      actorSinop,
      actorImg, 
      actorHome
    };

    const updActor = {
      actorName: actorName,
      actorYear: actorYear,
      actorSinop: actorSinop,
      actorImg: actorImg,
      actorHome: actorHome
    };

    let id_update = null;
    for (let i = 0; i < actors.length; i++) {
      if (actors[i].id === id) {
        actors.splice(i, 1, actor);
        id_update = id;
        break;
      }
    }

    try {
      const response = await fetch(`http://localhost:5000/actors/${id_update}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      body: JSON.stringify(updActor),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // const data = await response.json();
    }catch (err) {
       console.error(err)
    }

    localStorage.setItem('actors_data', JSON.stringify(actors));
    setActors(actors);
    setIsEditing(false);

    Swal.fire({
      icon: 'success',
      title: 'Added!',
      text: `${actorName}'s data has been updated.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
        <>
          <Container>
          <Row className="justify-content-md-center mt-5">
            <Col xs={12} md={6}>
              <h2 className="text-center mb-4">Edit No. {id} Actor</h2>
              <Form onSubmit={handleUpdate}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor name </Form.Label>
                  <Form.Control
                    type="text"
                    value={actorName}
                    onChange={e => setActorName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Active from year </Form.Label>
                  <Form.Control
                    type="number"
                    value={actorYear}
                    onChange={e => setActorYear(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor synopsis </Form.Label>
                  <Form.Control
                    type="text"
                    value={actorSinop}
                    onChange={e => setActorSinop(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor image </Form.Label>
                  <Form.Control
                    type="url"
                    value={actorImg}
                    onChange={e => setActorImg(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Actor page </Form.Label>
                  <Form.Control
                    type="url"
                    value={actorHome}
                    onChange={e => setActorHome(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-5">
                  <Button variant="primary" type="submit" value="Update" className="w-25">
                    Update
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

export default EditP;