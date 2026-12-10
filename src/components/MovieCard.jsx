//singole card dei film 
import { useNavigate } from "react-router";
import noPoster from "../assets/no-poster.png";
import { Card } from "react-bootstrap";

function MovieCard({ movie }) {

    const navigate = useNavigate();

    return (
        <Card className="movie-card border-0 overflow-hidden"
            onClick={() => navigate(`/details/${movie.imdbID}`)}>

            <Card.Img
                src={movie.Poster === "N/A" ? noPoster : movie.Poster} //se la locandina non c'è usa un altra 
                alt={movie.Title}
                className="w-100 object-fit-cover"

                onError={(e) => {
                    if (e.currentTarget.src !== noPoster) {
                        e.currentTarget.src = noPoster;
                    }
                }}
            />
        </Card>
    );
}

export default MovieCard;