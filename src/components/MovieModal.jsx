// gestione della modale dettagli del film + recensioni + valutazione 

import { Modal, Button } from "react-bootstrap";
import MovieDetails from "./MovieDetails";
import GetComment from "./GetComment";
import PostComment from "./PostComment";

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
                {show && movie && (
                    <>
                        {/* dettagli del film */}
                        <MovieDetails key={movie.imdbID} movieId={movie.imdbID}/>
                        <hr />

                        {/* recensioni e form */}
                        <GetComment key={movie.imdbID} imdbID={movie.imdbID} />
                    </>
                )}
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}

export default MovieModal;