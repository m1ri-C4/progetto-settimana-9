import { useState } from "react";
import { Container, Form } from "react-bootstrap";
import { TfiLayoutGrid2Alt, TfiLayoutGrid3Alt } from "react-icons/tfi";
import MovieGallery from "./MovieGallery";

function TvShows({ query }) {

    const [genre, setGenre] = useState('all')

    return (
        <main className="netflix-main bg-dark" data-bs-theme="dark">
            <Container fluid>
                <div className="d-flex align-items-center my-4">
                    <h1 className="text-light">Tv Shows</h1>

                    {/* filtro per genere */}
                    <Form.Select
                        className="select-home"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                    >
                        <option value="all">Genres</option>
                        <option value="Fantasy">Fantasy</option>
                        <option value="Action">Azione</option>
                        <option value="Adventure">Avventura</option>
                        <option value="Sci-Fi">Fantascienza</option>
                        <option value="Drama">Drammatico</option>
                        <option value="Thriller">Thriller</option>
                        <option value="Crime">Crime</option>
                    </Form.Select>


                    <div className="d-flex align-items-center gap-3 ms-auto text-light">
                        <TfiLayoutGrid2Alt size={20} />
                        <TfiLayoutGrid3Alt size={20} />
                    </div>
                </div>

                {query.trim() !== "" ? (<MovieGallery title={`Risultati per: ${query}`} search={query} genre={genre} />) :
                    (<>
                        <MovieGallery title="Stranger Things" search="Stranger Things" genre={genre}  type="series"/>
                        <MovieGallery title="The Walking Dead" search="The Walking Dead" genre={genre}  type="series"/>
                        <MovieGallery title="Game of Thrones" search="Game of Thrones" genre={genre}  type="series"/>
                    </>
                    )}
            </Container>
        </main>
    );
}

export default TvShows;