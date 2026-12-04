//GET dei dettagli dei film 
import { Component } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import { OMDB_APIURL, OMDB_KEY } from "../data/api";
import noPoster from "../assets/no-poster.png";

class MovieDetails extends Component {

    state = {
        details: null,
        isLoading: true,
        fetchError: null,
    };

    fetchDetails = async () => {
        this.setState({ isLoading: true, fetchError: null });

        try {
            const response = await fetch(`${OMDB_APIURL}?apikey=${OMDB_KEY}&i=${this.props.movieId}`);
            if (!response.ok) { throw new Error(`HTTP ${response.status}`); }

            const data = await response.json();
            if (data.Response === "False") { throw new Error(data.Error); } // controllo l'errore specifico di OMDb

            this.setState({ details: data });

        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    };

    componentDidMount() { this.fetchDetails(); }

    render() {
        return (
            <section>

                {this.state.isLoading && (<div className="text-center"> <Spinner animation="border" variant="danger" /> </div>)}

                {this.state.fetchError && (<Alert variant="danger">{this.state.fetchError} </Alert>)}

                {this.state.details && (
                    <Row>
                        <Col xs={12} md={4}>
                            <img
                                src={!this.state.details.Poster || this.state.details.Poster === "N/A" ? noPoster : this.state.details.Poster} //gestione della locandina se non esiste
                                alt={this.state.details.Title}
                                className="img-fluid w-100 rounded"

                                //gestione delle immagini che non si caricano 
                                onError={(e) => {
                                    if (e.currentTarget.getAttribute("src") !== noPoster) {
                                        e.currentTarget.src = noPoster;
                                    }
                                }}
                            />
                        </Col>

                        <Col xs={12} md={8}>
                            <p><strong>Anno:</strong> {this.state.details.Year}</p>
                            <p><strong>Genere:</strong> {this.state.details.Genre}</p>
                            <p><strong>Direttore:</strong> {this.state.details.Director}</p>
                            <p><strong>Durata:</strong> {this.state.details.Runtime}</p>
                            <p><strong>IMDb Valutazione:</strong> {this.state.details.imdbRating}/10</p>
                            <p><strong>Storia:</strong> {this.state.details.Plot}</p>
                        </Col>
                    </Row>
                )}
            </section>
        );
    }
}

export default MovieDetails;

