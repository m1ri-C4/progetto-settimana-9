//singole card dei film 

import { Card } from "react-bootstrap";

function MovieCard({ movie, onSelect }) {
    return (
        <Card className="movie-card border-0 overflow-hidden"
              onClick={() => onSelect(movie)}>
            <Card.Img src={movie.Poster} alt={movie.Title}
                className="w-100 object-fit-cover" />
        </Card>
    );
}

export default MovieCard;