import { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';

const WHATSAPP = '51999999999'; // cambiar por el número real

export default function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('Todo');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('Cargando catálogo…');

  useEffect(() => {
    fetch('/api/products')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => { setProducts(data); setStatus(''); })
      .catch(() => setStatus('No se pudo cargar. Revisa que el backend esté encendido.'));
  }, []);

  const categories = ['Todo', ...new Set(products.map((p) => p.category))];
  const visible = products.filter(
    (p) =>
      (category === 'Todo' || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <header className="hero">
        <Container>
          <h1>SalloSport</h1>
          <p>Ropa y equipo deportivo en Lima</p>
        </Container>
      </header>

      <Container as="main" className="py-4">
        <Form.Control
          type="search"
          placeholder="Buscar producto"
          aria-label="Buscar producto"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="d-flex flex-wrap gap-2 my-3">
          {categories.map((c) => (
            <Button
              key={c}
              variant={c === category ? 'success' : 'outline-success'}
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>

        {status && <p role="status">{status}</p>}
        {!status && visible.length === 0 && <p>No hay productos con esa búsqueda.</p>}

        <Row xs={2} md={3} lg={4} className="g-3">
          {visible.map((p) => (
            <Col key={p.id}>
              <Card className="h-100 product">
                {p.image ? (
                  <Card.Img variant="top" src={p.image} alt={p.name} loading="lazy" />
                ) : (
                  <div className="no-image"><i className="bi bi-image" /></div>
                )}
                <Card.Body className="d-flex flex-column">
                  <Card.Title as="h2">{p.name}</Card.Title>
                  <p className="price">S/ {p.price.toFixed(2)}</p>
                  <Button
                    variant="success"
                    className="mt-auto"
                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola, me interesa: ' + p.name)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="bi bi-whatsapp me-1" /> Consultar
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}