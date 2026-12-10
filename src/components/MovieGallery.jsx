import { OMDB_APIURL, OMDB_KEY } from "../data/api";
import { useState, useEffect } from "react";
import { Row, Col, Alert, Spinner } from "react-bootstrap";
import MovieCard from "./MovieCard";

function MovieGallery({ search, title, genre = "all" }) {

    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        // recupera il genere di un singolo film
        const fetchGenre = async (movie, signal) => {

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
        const fetchMovies = async () => {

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
                            setMovies([]);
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
                            fetchGenre(movie, controller.signal)
                        )
                    );

                    // filtra i film per genere
                    movies = movies.filter((movie) =>
                        movie.Genre?.split(", ").includes(genre)
                    );
                }

                if (!controller.signal.aborted) { setMovies(movies); }
            } catch (err) {

                if (err.name !== "AbortError" && !controller.signal.aborted) {
                    setFetchError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        setIsLoading(true);
        setFetchError(null);

        const searchTimeout = setTimeout(() => {
            fetchMovies();
        }, 400);

        return () => {
            clearTimeout(searchTimeout);
            controller.abort();
        };

    }, [search, genre]);

    return (
        <section className="mb-4">
            <h4 className="text-light">
                {title}
            </h4>

            {/* caricamento */}
            {isLoading && (
                <div className="d-flex justify-content-center align-items-center py-5">
                    <Spinner animation="border" variant="danger" />
                </div>
            )}

            {fetchError && (<Alert variant="danger"> {fetchError}</Alert>)}

            {/* nessun film trovato */}
            {!isLoading && !fetchError && movies.length === 0 && (
                <p className="text-secondary text-center py-4"> Nessun film trovato.</p>)}

            {!isLoading && !fetchError && movies.length > 0 && (
                <Row className="g-2">
                    {movies.slice(0, 6).map((movie) => (
                        <Col key={movie.imdbID} xs={6} sm={4} md={3} lg={2} >
                            <MovieCard movie={movie} />
                        </Col>))}
                </Row>
            )}
        </section>
    );
}
export default MovieGallery;