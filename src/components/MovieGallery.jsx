//GET dei film della saga
import { OMDB_APIURL, OMDB_KEY } from "../data/api";
import { Component } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import MovieCard from "./MovieCard";
import MovieModal from "./MovieModal";

class MovieGallery extends Component {

    state = {
        movies: [],
        isLoading: true,
        fetchError: null,
        showModal: false,
        selectedMovie: null,
    };

    searchTimeout = null;
    controller = null;

    fetchMovies = async () => {
        // annulla la richiesta precedente
        this.controller?.abort();

        // crea un nuovo controller
        const controller = new AbortController();
        this.controller = controller;

        this.setState({ isLoading: true, fetchError: null });

        try {
            const response = await fetch(`${OMDB_APIURL}?apikey=${OMDB_KEY}&s=${this.props.search}`, { signal: controller.signal });
            if (!response.ok) { throw new Error(`HTTP ${response.status}`); }

            const data = await response.json();
            if (data.Response === "False") { throw new Error(data.Error); } // controllo l'errore specifico di OMDb

            // aggiorna i film solo se la richiesta non è annullata
            if (!controller.signal.aborted) {
                this.setState({ movies: data.Search });
            }

        } catch (err) {
            // ignora gli errori causati dall'annullamento
            if (err.name !== "AbortError") {
                this.setState({ fetchError: err.message });
            }
        } finally {
            if (!controller.signal.aborted) {
                this.setState({ isLoading: false })
            }
        }
    };

    // esegue la GET al montaggio 
    componentDidMount() { this.fetchMovies(); }

    // aggiornamento della ricerca
    componentDidUpdate(prevProps) {
        if (prevProps.search !== this.props.search) {

            this.controller?.abort();

            // cancella il timer precedente
            clearTimeout(this.searchTimeout);

            // aspetta 400 ms prima di eseguire la GET
            this.searchTimeout = setTimeout(() => {
                this.fetchMovies();
            }, 400);
        }
    }

    // cancelliamo sia il timer che la richiesta in corso
    componentWillUnmount() { clearTimeout(this.searchTimeout);  this.controller?.abort();}

    handleShow = (movie) => { this.setState({ showModal: true, selectedMovie: movie }); };
    handleClose = () => { this.setState({ showModal: false, selectedMovie: null }); };

    render() {
        return (
            <section className="mb-4">
                <h4 className="text-light">
                    {this.props.title}
                </h4>

                {this.state.fetchError && (<Alert variant="danger"> {this.state.fetchError}</Alert>)}

                {!this.state.isLoading && !this.state.fetchError && (
                    <Row className="g-2">
                        {this.state.movies.map((movie) => (
                            <Col key={movie.imdbID} xs={6} sm={4} md={3} lg={2} >
                                <MovieCard movie={movie} onSelect={this.handleShow} />
                            </Col>))}
                    </Row>
                )}
                <MovieModal show={this.state.showModal} onHide={this.handleClose} movie={this.state.selectedMovie} />
            </section>
        );
    }

}

export default MovieGallery;