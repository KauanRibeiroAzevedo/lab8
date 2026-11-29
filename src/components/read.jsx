import { useEffect, useState } from "react";
import axios from "axios";
import Movies from "./movies";

// Create the Read component
const Read = () => {

    // Store the movies received from the server
    const [myMovies, setMovie] = useState([]);

    // Function to reload the movie data
    const Reload = () => {
        console.log("Reloading movie data...");

        // Get the updated movie list from the server
        axios.get('http://localhost:4000/api/movies')
            .then((response) => {
                // Update the movies state
                setMovie(response.data);
            })
            .catch((error) => {
                // Display an error if the request fails
                console.error("Error reloading data:", error);
            });
    };

    // Run when the component first loads
    useEffect(
        () => {
            // Send a request to get the movies
            axios.get('http://localhost:4000/api/movies')
                .then((response) => {
                    // Display the received data in the console
                    console.log(response.data);

                    // Store the movies in state
                    setMovie(response.data);
                })
                .catch((error) => { 
                    // Display any errors
                    console.log(error) 
                });
        }, []
    );

    return (
        <div>
            {/* Display a heading */}
            <h1>Hello from Read component</h1>

            {/* Pass the movies and Reload function to Movies */}
            <Movies myMovies={myMovies} Reload={Reload}></Movies>
        </div>
    );
}

// Export the component
export default Read;
