import MovieDetails from "./MovieDetails";
import GetComment from "./GetComment";
import { useParams} from "react-router";
import { Container } from "react-bootstrap";

function MovieDetailsPage() {
    const { imdbID } = useParams();
    return (
        <>
            <Container className="py-3 text-light" data-bs-theme="dark">
                {/* dettagli del film */}
                <MovieDetails key={imdbID} movieId={imdbID} />
                <hr />

                {/* recensioni e form */}
                <GetComment key={imdbID} imdbID={imdbID} />
            </Container>
        </>
    );
}

export default MovieDetailsPage;