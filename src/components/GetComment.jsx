// GET e DELETE delle recensioni 
import { STRIVE_APIURL, STRIVE_TOKEN } from "../data/api";
import { useState, useEffect, useCallback } from "react";
import { Spinner, Alert } from "react-bootstrap";
import CommentList from "./CommentList";
import PostComment from "./PostComment";


function GetComment({ imdbID }) {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [fetchError, setFetchError] = useState(null);

    const getComments = useCallback(async () => {
        
        setIsLoading(true);
        setFetchError(null);

        try {
            const response = await fetch(STRIVE_APIURL + imdbID, {
                headers: {
                    Authorization: `Bearer ${STRIVE_TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            setComments(data);

        } catch (err) {
            setFetchError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [imdbID]);

    const deleteComment = async (id) => {
        try {
            const response = await fetch(STRIVE_APIURL + id, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${STRIVE_TOKEN}` },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            setComments((prev) => prev.filter((item) => item._id !== id));

        } catch (err) {
            setFetchError(err.message);
        }
    };

     useEffect(() => {
        if (imdbID) {
            getComments();
        }
    }, [imdbID, getComments]);

    return (
        <div>
            <h4>Recensioni</h4>

            {isLoading && (<Spinner animation="border" variant="danger" />)} {/*se il caricamento è in corso, mostra lo spinner*/}

            {fetchError && (<Alert variant="danger"> {fetchError}</Alert>)} {/*se è presente un errore, mostra l'alert*/}

            {!isLoading && !fetchError && (<CommentList comments={comments} deleteComment={deleteComment} />)} {/*se il caricamento è terminato e non ci sono errori, mostra la lista delle recensioni */}

            <PostComment  key={imdbID} imdbID={imdbID} refresh={getComments} />
        </div>
    );
};


export default GetComment;