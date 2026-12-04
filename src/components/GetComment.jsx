// GET e DELETE delle recensioni 
import { STRIVE_APIURL, STRIVE_TOKEN } from "../data/api";
import { Component } from "react";
import { Spinner, Alert } from "react-bootstrap";
import CommentList from "./CommentList";
import PostComment from "./PostComment";


class GetComment extends Component {
    state = {
        comments: [],
        isLoading: false,
        fetchError: null,
    };

    getComments = async () => {
        this.setState({ isLoading: true, fetchError: null });

        try {
            const response = await fetch(STRIVE_APIURL + this.props.imdbID, {
                headers: {
                    Authorization: `Bearer ${STRIVE_TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            console.log("ID film:", this.props.imdbID);
            console.log("Recensioni:", data);
            this.setState({ comments: data });

        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    }

    deleteComment = async (id) => {
        try {
            const response = await fetch(STRIVE_APIURL + id, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${STRIVE_TOKEN}` },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            this.setState((prevState) => ({
                comments: prevState.comments.filter((item) => item._id !== id)
            }));

        } catch (err) {
            this.setState({ fetchError: err.message });
        }
    };

    componentDidMount() { this.getComments(); }

    render() {
        return (
            <div>
                <h4>Recensioni</h4>

                {this.state.isLoading && (<Spinner animation="border" variant="danger" />)} {/*se il caricamento è in corso, mostra lo spinner*/}

                {this.state.fetchError && (<Alert variant="danger"> {this.state.fetchError}</Alert>)} {/*se è presente un errore, mostra l'alert*/}

                {!this.state.isLoading && !this.state.fetchError && (<CommentList comments={this.state.comments} deleteComment={this.deleteComment} />)} {/*se il caricamento è terminato e non ci sono errori, mostra la lista delle recensioni */}

                <PostComment imdbID={this.props.imdbID} refresh={this.getComments} />
            </div>
        );
    }
}

export default GetComment;