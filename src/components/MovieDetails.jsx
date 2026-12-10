//GET dei dettagli dei film 
import { useState, useEffect } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import { OMDB_APIURL, OMDB_KEY } from "../data/api";
import noPoster from "../assets/no-poster.png";

function MovieDetails({ movieId }) {

    const [details, setDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);


    useEffect(() => {
        const fetchDetails = async () => {

            setIsLoading(true);
            setFetchError(null);

            try {
                const response = await fetch(`${OMDB_APIURL}?apikey=${OMDB_KEY}&i=${movieId}`);
                if (!response.ok) { throw new Error(`HTTP ${response.status}`); }

                const data = await response.json();
                if (data.Response === "False") { throw new Error(data.Error); } // controllo l'errore specifico di OMDb

                setDetails(data);

            } catch (err) {
                setFetchError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDetails();
    }, [movieId]);

    return (
        <section>

            {isLoading && (<div className="text-center"> <Spinner animation="border" variant="danger" /> </div>)}

            {fetchError && (<Alert variant="danger">{fetchError} </Alert>)}

            {details && (
                <Row>
                    <Col xs={12} md={4}>
                        <img
                            src={!details.Poster || details.Poster === "N/A" ? noPoster : details.Poster} //gestione della locandina se non esiste
                            alt={details.Title}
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
                        <p><strong>Anno:</strong> {details.Year}</p>
                        <p><strong>Genere:</strong> {details.Genre}</p>
                        <p><strong>Direttore:</strong> {details.Director}</p>
                        <p><strong>Durata:</strong> {details.Runtime}</p>
                        <p><strong>IMDb Valutazione:</strong> {details.imdbRating}/10</p>
                        <p><strong>Storia:</strong> {details.Plot}</p>
                    </Col>
                </Row>
            )}
        </section>
    );
}


export default MovieDetails;

