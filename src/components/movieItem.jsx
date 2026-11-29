import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import axios from "axios";

const MovieItem = (props) => {
    const handleDelete = (e) => {
        e.preventDefault();
        console.log("Delete movie");

        axios.delete('http://localhost:4000/api/movie/' + props.myMovie._id)
            .then(() => { console.log("Movie Deleted"); 
                props.Reload();
            })
            .catch(() => { console.log("Movie not deleted"); 
            });
    };

    return (
        <div>
            <Card className="text-center">
                <Card.Body>
                    <Card.Title>{props.myMovie.title}</Card.Title>
                    <img src={props.myMovie.poster} />
                </Card.Body>
                <Card.Footer className="text-muted">
                    {props.myMovie.year}
                    <Button variant="danger" onClick={handleDelete}>Delete</Button>
                </Card.Footer>
            </Card>
        </div>
    );
}

export default MovieItem;
