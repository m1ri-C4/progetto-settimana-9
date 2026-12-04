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

    fetchMovies = async () => {
        this.setState({ isLoading: true, fetchError: null });

        try {
            const response = await fetch(`${OMDB_APIURL}?apikey=${OMDB_KEY}&s=${this.props.search}`);
            if (!response.ok) { throw new Error(`HTTP ${response.status}`); }

            const data = await response.json();
            if (data.Response === "False") { throw new Error(data.Error); } // controllo l'errore specifico di OMDb

            this.setState({ movies: data.Search });

        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    };

    // esegue la GET al montaggio del componente
    componentDidMount() { this.fetchMovies(); }

    // esegue nuovamente la GET quando cambia la ricerca
    componentDidUpdate(prevProps) {
        if (prevProps.search !== this.props.search) {
            this.fetchMovies();
        }
    }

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