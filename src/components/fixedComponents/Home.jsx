// tre macrosezioni delle saghe dei film 

import { Container, Form } from "react-bootstrap";
import { TfiLayoutGrid2Alt } from "react-icons/tfi";
import { TfiLayoutGrid3Alt } from "react-icons/tfi";
import MovieGallery from "../MovieGallery";

function Home({ query }) {
    return (
        <main className="netflix-main bg-dark" data-bs-theme="dark">
            <Container fluid>
                <div className="d-flex align-items-center my-4">
                    <h1 className="text-light">TV Shows</h1>

                        {/* filtro per genere */}
                        <Form.Select
                            className="select-home"
                            value={this.state.genre}
                            onChange={(e) =>this.setState({ genre: e.target.value }) }
                        >
                            <option value="all">Genres</option>
                            <option value="Fantasy">Fantasy</option>
                            <option value="Action">Azione</option>
                        </Form.Select>


                    <div className="d-flex align-items-center gap-3 ms-auto text-light">
                        <TfiLayoutGrid2Alt size={20} />
                        <TfiLayoutGrid3Alt size={20} />
                    </div>
                </div>

                {query.trim() !== "" ? (<MovieGallery title={`Risultati per: ${query}`} search={query} />) : 
                (   <>
                        <MovieGallery title="Fast" search="Fast" />
                        <MovieGallery title="The Lord of the Rings" search="Lord of the Rings" />
                        <MovieGallery title="Star Wars" search="Star Wars" />
                    </>
                )}
            </Container>
        </main>
    );
}

export default Home;