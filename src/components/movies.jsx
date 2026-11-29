import MovieItem from "./movieItem";

// Create the Movies component
function Movies(props) {
    return (
        <>
            {/* Loop through all movies and display each one */}
            {props.myMovies.map((movie) => (
                <MovieItem
                    myMovie={movie}
                    key={movie._id}
                    Reload={props.ReloadData}
                />
            ))}
        </>
    );
}

// Export the component
export default Movies;
