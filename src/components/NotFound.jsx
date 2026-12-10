import { Container, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router';

const NotFound = () => {
	const navigate = useNavigate();
	const location = useLocation();

return (
    <Container className="text-center text-light py-5">

        <p className="text-danger fw-semibold text-uppercase">
            Pagina non trovata
        </p>

        <h1 className="display-1 fw-bold text-danger">
            404
        </h1>

        <h2 className="fw-bold mb-3">
            Ti sei perso qualcosa?
        </h2>

        <p className="text-secondary mb-3">
            La pagina che stai cercando non esiste
            o non è più disponibile.
        </p>

        <code className="bg-dark text-secondary rounded px-3 py-2 text-break">
            {location.pathname}
        </code>

        <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

            <Button
                variant="danger"
                className="px-4 py-2"
                onClick={() => navigate("/")}
            >
                Torna alla Home
            </Button>

            <Button
                variant="outline-secondary"
                className="px-4 py-2"
                onClick={() => navigate(-1)}
            >
                Indietro
            </Button>

        </div>
    </Container>
);
};

export default NotFound;