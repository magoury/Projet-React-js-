import React from 'react';
import { Navbar, Nav, Container, Row, Col, Card } from 'react-bootstrap';
import './App.css';

const STAR_COUNT = 200;

function App() {
  const stars = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      arr.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        dur: `${Math.random() * 3 + 2}s`,
        delay: `${Math.random() * 5}s`,
      });
    }
    return arr;
  }, []);

  return (
    <>
      <Navbar expand="lg" className="cosmic-navbar" fixed="top">
        <Container>
          <Navbar.Brand href="#home">&#10022; Ma Boutique</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#accueil">Accueil</Nav.Link>
              <Nav.Link href="#produits">Produits</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <section className="cosmic-hero">
        <div className="stars">
          {stars.map((s, i) => (
            <div
              key={i}
              className="star"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--dur': s.dur,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>

        <div className="black-hole-container">
          <div className="accretion-disk" />
          <div className="accretion-disk-inner" />
          <div className="light-arc" />
          <div className="reflection-spot spot-1" />
          <div className="reflection-spot spot-2" />
          <div className="reflection-spot spot-3" />
          <div className="reflection-spot spot-4" />
          <div className="lensing-ring" />
          <div className="event-horizon" />
        </div>

        <div className="hero-content">
          <h1>Bienvenue dans notre boutique</h1>
          <p>
            Découvrez notre sélection de produits de qualité à des prix imbattables.
            Livraison rapide et service client disponible 7j/7.
          </p>
        </div>
      </section>

      <section className="cosmic-products" id="produits">
        <Container>
          <h2 className="section-title">Nos Produits</h2>
          <p className="section-subtitle">
            &#10022; Chaque pièce est une étoile dans notre galaxie &#10022;
          </p>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="cosmic-card">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE-3TZQqfwRPxCW-YAr4kN4p2MDpy8MQd5hSdZxzIubxIQeKc5SMl2By6k&s=10"
                />
                <Card.Body>
                  <Card.Title>Produit 1</Card.Title>
                  <Card.Text>
                    Un produit exceptionnel alliant qualité et design moderne
                    pour votre quotidien.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="cosmic-card">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZgNtyzzvMthzoi2gHGoSncdZTLzCYTC_d0e0OrJfItQ&s=10"
                />
                <Card.Body>
                  <Card.Title>Produit 2</Card.Title>
                  <Card.Text>
                    Idéal pour les amateurs de technologie, performant et facile
                    à utiliser.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="cosmic-card">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKzcP-RZXcZADfKa7AZuFtAmePbemGEK-x8uM48lfJz48au_QsPPdWFqY&s=10 "
                />
                <Card.Body>
                  <Card.Title>Produit 3</Card.Title>
                  <Card.Text>
                    L'accessoire indispensable qui complète parfaitement votre
                    collection.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <footer className="cosmic-footer">
        <Container>
          <p>
            &copy; 2026 <span className="accent">&#10022;</span> Ma Boutique{' '}
            <span className="accent">&#10022;</span> Tous droits réservés
          </p>
        </Container>
      </footer>
    </>
  );
}

export default App;
