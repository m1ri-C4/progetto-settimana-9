//rendering delle recensioni nella modale 
import { ListGroup, Button } from "react-bootstrap";

function CommentList({ comments, deleteComment}) {
    return (
        <ListGroup>
            {comments.length === 0 ? (
                <p>Non ci sono ancora recensioni</p>
            ) : (
                comments.map((item) => (
                    <ListGroup.Item key={item._id} className="bg-dark text-light border-secondary">
                        <div className="d-flex justify-content-between align-items-center">

                            <div>
                                <p>{item.comment}</p>
                                <p className="text-warning mb-1">{item.rate}/5</p>
                                <small className="text-secondary">{item.author}</small>
                            </div>

                            <Button variant="outline-danger" size="sm"  onClick={() => deleteComment(item._id)}> Elimina</Button>
                        </div>
                    </ListGroup.Item>
                ))
            )}
        </ListGroup>
    );
}

export default CommentList;