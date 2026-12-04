// tre macrosezioni delle saghe dei film 

import { Component } from "react";
import { Container, Form } from "react-bootstrap";
import { TfiLayoutGrid2Alt, TfiLayoutGrid3Alt } from "react-icons/tfi";
import MovieGallery from "../MovieGallery";

class Home extends Component {

    state = {
        genre: "all",
    };

    render() {

        const { query } = this.props;

        return (
            <main className="netflix-main bg-dark" data-bs-theme="dark">
                <Container fluid>
                    <div className="d-flex align-items-center my-4">
                        <h1 className="text-light">TV Shows</h1>

                        {/* filtro per genere */}
                        <Form.Select
                            className="select-home"
                            value={this.state.genre}
                            onChange={(e) => this.setState({ genre: e.target.value })}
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

                    {query.trim() !== "" ? (<MovieGallery title={`Risultati per: ${query}`} search={query} genre={this.state.genre}/>) :
                        (<>
                            <MovieGallery title="Harry Potter" search="Harry Potter" genre={this.state.genre} />
                            <MovieGallery title="The Lord of the Rings" search="Lord of the Rings" genre={this.state.genre} />
                            <MovieGallery title="Star Wars" search="Star Wars" genre={this.state.genre} />
                        </>
                        )}
                </Container>
            </main>
        );
    }
}
export default Home;