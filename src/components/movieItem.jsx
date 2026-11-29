import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import axios from "axios";

// Create the MovieItem component
const MovieItem = (props) => {

    // Function to delete a movie
    const handleDelete = (e) => {
        e.preventDefault();
        console.log("Delete movie");

        // Send a request to delete the movie from the server
        axios.delete('http://localhost:4000/api/movie/' + props.myMovie._id)
            .then(() => { 
                console.log("Movie Deleted"); 

                // Reload the movie list after deleting
                props.Reload();
            })
            .catch(() => { 
                console.log("Movie not deleted"); 
            });
    };

    return (
        <div>
            {/* Display the movie card */}
            <Card className="text-center">
                <Card.Body>
                    {/* Display the movie title */}
                    <Card.Title>{props.myMovie.title}</Card.Title>

                    {/* Display the movie poster */}
                    <img src={props.myMovie.poster} />
                </Card.Body>

                <Card.Footer className="text-muted">
                    {/* Display the movie year */}
                    {props.myMovie.year}

                    {/* Button to delete the movie */}
                    <Button variant="danger" onClick={handleDelete}>
                        Delete
                    </Button>
                </Card.Footer>
            </Card>
        </div>
    );
}

// Export the component
export default MovieItem;
