import { OMDB_APIURL, OMDB_KEY } from "../data/api";
import { Component } from "react";
import { Row, Col, Alert, Spinner } from "react-bootstrap";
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

    // recupera il genere di un singolo film
    fetchGenre = async (movie, signal) => {

        const response = await fetch(`${OMDB_APIURL}?apikey=${OMDB_KEY}&i=${movie.imdbID}`, { signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === "False") {
            throw new Error(data.Error);
        }

        // mantiene i dati originali e aggiunge il genere
        return { ...movie, Genre: data.Genre, };
    };

    // GET dei film
    fetchMovies = async () => {

        this.controller?.abort();

        const controller = new AbortController();
        this.controller = controller;

        const { search, genre = "all" } = this.props;
        console.log("Ricerca:", search);
        console.log("Genere:", genre);

        this.setState({
            isLoading: true,
            fetchError: null,
        });

        try {
            const response = await fetch(
                `${OMDB_APIURL}?apikey=${OMDB_KEY}&s=${search.trim()}`,
                { signal: controller.signal }
            );

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            if (data.Response === "False") {

                if (data.Error === "Movie not found!") {
                    if (!controller.signal.aborted) {
                        this.setState({ movies: [] });
                    }
                    return;
                }

                throw new Error(data.Error);
            }

            let movies = data.Search;

            // recupera i generi solo se è attivo un filtro
            if (genre !== "all") {
                movies = await Promise.all(
                    movies.map((movie) =>
                        this.fetchGenre(movie, controller.signal)
                    )
                );

                // filtra i film per genere
                movies = movies.filter((movie) =>
                    movie.Genre?.split(", ").includes(genre)
                );
            }

            if (!controller.signal.aborted) { this.setState({ movies }); }
        } catch (err) {

            if (err.name !== "AbortError" && !controller.signal.aborted) {
                this.setState({ fetchError: err.message });
            }
        } finally {
            if (!controller.signal.aborted) {
                this.setState({ isLoading: false });
            }
        }
    };

    // GET al montaggio
    componentDidMount() {
        this.fetchMovies();
    }

    // aggiornamento della ricerca o del genere
    componentDidUpdate(prevProps) {

        if (prevProps.search !== this.props.search ||
            prevProps.genre !== this.props.genre
        ) {
            this.controller?.abort();

            clearTimeout(this.searchTimeout);

            this.setState({
                isLoading: true,
                fetchError: null,
            });

            this.searchTimeout = setTimeout(() => {
                this.fetchMovies();
            }, 400);
        }
    }

    // pulizia allo smontaggio
    componentWillUnmount() { clearTimeout(this.searchTimeout); this.controller?.abort(); }

    // apertura modale
    handleShow = (movie) => { this.setState({ showModal: true, selectedMovie: movie, }); };

    // ghiusura modale
    handleClose = () => { this.setState({ showModal: false, selectedMovie: null, }); };

    render() {
        return (
            <section className="mb-4">
                <h4 className="text-light">
                    {this.props.title}
                </h4>

                {/* caricamento */}
                {this.state.isLoading && (
                    <div className="d-flex justify-content-center align-items-center py-5">
                        <Spinner animation="border" variant="danger" />
                    </div>
                )}

                {this.state.fetchError && (<Alert variant="danger"> {this.state.fetchError}</Alert>)}

                {/* nessun film trovato */}
                {!this.state.isLoading && !this.state.fetchError && this.state.movies.length === 0 && (
                    <p className="text-secondary text-center py-4"> Nessun film trovato.</p>)}

                {!this.state.isLoading && !this.state.fetchError && this.state.movies.length > 0 && (
                    <Row className="g-2">
                        {this.state.movies.slice(0, 6).map((movie) =>  (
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