// gestione della modale dettagli del film + recensioni + valutazione 

import { Modal, Button } from "react-bootstrap";
import MovieDetails from "./MovieDetails";
import GetComment from "./GetComment";

function MovieModal({ show, onHide, movie }) {
    return (
        <Modal show={show} onHide={onHide}
            size="lg"
            data-bs-theme="dark"
            centered>
            <Modal.Header closeButton>
                <Modal.Title>{movie?.Title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {/* dettagli del film */}
                {show && movie && (<MovieDetails key={movie.imdbID} movieId={movie.imdbID} />)}
                <hr />

                {/* recensioni */}
                {show && movie && (<GetComment key={movie.imdbID} imdbID={movie.imdbID} />)}

                <hr />

                {/* form recensione */}

            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}

export default MovieModal;