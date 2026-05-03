import React from 'react';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Stack from 'react-bootstrap/Stack';
import ProductName from './Name';
import Price from './Price';
import Description from './Description';
import ProductImage from './Image';
import './App.css';

const firstName = '';

function App() {
  return (
    <main className="shop-page">
      <Container className="py-5">
        <section className="product-stage mx-auto">
          <div className="eyebrow">Featured drop</div>
          <Card className="product-card border-0 overflow-hidden">
            <div className="product-media">
              <ProductImage />
              <Badge bg="light" text="dark" className="floating-badge">
                Limited Edition
              </Badge>
            </div>

            <Card.Body className="p-4 p-md-5">
              <Stack gap={3}>
                <div>
                  <ProductName />
                  <Price />
                </div>
                <Description />
                <Button className="buy-button" size="lg">
                  Add to cart
                </Button>
              </Stack>
            </Card.Body>
          </Card>

          <div className="greeting-panel text-center">
            <h2>{firstName ? `Hello, ${firstName}!` : 'Hello, there!'}</h2>
            {firstName && (
              <img
                src="https://images.unsplash.com/photo-1499714608240-22fc6ad53fb2?auto=format&fit=crop&w=400&q=80"
                alt={`${firstName} enjoying a new gadget`}
                className="greeting-image"
              />
            )}
          </div>
        </section>
      </Container>
    </main>
  );
}

export default App;
