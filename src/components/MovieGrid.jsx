import MovieCard from './MovieCard';



const MovieGrid = ({ movies }) => {
    if (!movies || movies.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] py-12">
                <div className="card max-w-md w-full p-8 text-center">
                    {/* No Results Icon */}
                    <div className="mb-6 flex justify-center">
                        <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center">
                            <svg
                                className="w-10 h-10 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                                />
                            </svg>
                        </div>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-3">
                        No Movies Found
                    </h3>
                    <p className="text-gray-400">
                        Try adjusting your search terms or filters to find what you're looking for.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
            {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
            ))}
        </div>
    );
};

export default MovieGrid;
