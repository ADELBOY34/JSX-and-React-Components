import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">React Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar-nav" />
            <Navbar.Collapse id="main-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          <h1 className="mb-4 text-center">Welcome to React Bootstrap</h1>

          <div className="d-flex flex-column flex-md-row gap-4 justify-content-center">
            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Reusable Components</Card.Title>
                <Card.Text>
                  Build interfaces faster with ready-made React Bootstrap components.
                </Card.Text>
                <Button variant="primary">Learn More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Responsive Layouts</Card.Title>
                <Card.Text>
                  Bootstrap utilities help your app look good across screen sizes.
                </Card.Text>
                <Button variant="success">View Details</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>React Friendly</Card.Title>
                <Card.Text>
                  Import only the components you need and compose them naturally.
                </Card.Text>
                <Button variant="warning">Get Started</Button>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;
