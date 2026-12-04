//GET dei film della saga
import { OMDB_APIURL, OMDB_KEY } from "../data/api";
import { Component } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";

class MovieGallery extends Component {

    state = {
        movies: [],
        isLoading: true,
        fetchError: null,
    };

    fetchMovies = async () => {
        this.setState({ isLoading: true, fetchError: null });
        
        try {
            const response = await fetch(`${OMDB_APIURL}?apikey=${OMDB_KEY}&s=${encodeURIComponent(this.props.search)}`);
            if (!response.ok) {throw new Error(`HTTP ${response.status}`);}
            
            const data = await response.json(); 
            if (data.Response === "False") { throw new Error(data.Error); } // controllo l'errore specifico di OMDb

            this.setState({ movies: data.Search });

        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    };

    componentDidMount() {this.fetchMovies();}
    
    render() {
        return (
            <section className="mb-4">
                <h4 className="text-light">
                    {this.props.title}
                </h4>

                <Row>

                    {/* locandine dei film */}

                </Row>
            </section>
        );
    }

}

export default MovieGallery;