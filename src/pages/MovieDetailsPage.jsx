import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails, getPosterUrl } from '../services/omdbApi';
import { useFavorites } from '../context/FavoritesContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';



const MovieDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isFavorite, toggleFavorite } = useFavorites();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMovieDetails();
    }, [id]);

    const fetchMovieDetails = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await getMovieDetails(id);
            setMovie(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        navigate(-1);
    };

    const handleToggleFavorite = () => {
        if (movie) {
            toggleFavorite({
                imdbID: movie.imdbID,
                Title: movie.Title,
                Year: movie.Year,
                Type: movie.Type,
                Poster: movie.Poster,
            });
        }
    };

    if (loading) {
        return <LoadingSpinner message="Loading movie details..." />;
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={fetchMovieDetails} />;
    }

    if (!movie) {
        return <ErrorMessage message="Movie not found" />;
    }

    const favorite = isFavorite(movie.imdbID);

    return (
        <div className="min-h-screen">
            <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        Back to Search
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="card overflow-hidden animate-fade-in">
                    <div className="grid md:grid-cols-[300px,1fr] lg:grid-cols-[400px,1fr] gap-8 p-6 md:p-8">
                        <div className="relative">
                            <img
                                src={getPosterUrl(movie.Poster)}
                                alt={movie.Title}
                                className="w-full rounded-lg shadow-2xl"
                            />

                            <button
                                onClick={handleToggleFavorite}
                                className="absolute top-4 right-4 p-3 rounded-full bg-slate-800/90 hover:bg-slate-700 transition-all duration-300 group"
                                aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
                            >
                                {favorite ? (
                                    <svg
                                        className="w-7 h-7 text-red-500 transform group-hover:scale-110 transition-transform"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                    </svg>
                                ) : (
                                    <svg
                                        className="w-7 h-7 text-gray-300 group-hover:text-red-500 transform group-hover:scale-110 transition-all"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h1 className="text-4xl font-bold text-white mb-2">
                                    {movie.Title}
                                </h1>
                                <div className="flex flex-wrap items-center gap-3 text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        {movie.Year}
                                    </span>
                                    {movie.Runtime && movie.Runtime !== 'N/A' && (
                                        <>
                                            <span>•</span>
                                            <span className="flex items-center gap-1">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {movie.Runtime}
                                            </span>
                                        </>
                                    )}
                                    {movie.Rated && movie.Rated !== 'N/A' && (
                                        <>
                                            <span>•</span>
                                            <span className="px-2 py-1 bg-slate-700 rounded text-sm font-semibold">
                                                {movie.Rated}
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>

                            {movie.Genre && movie.Genre !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
                                        Genre
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {movie.Genre.split(', ').map((genre, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm font-medium"
                                            >
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {movie.Plot && movie.Plot !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
                                        Plot
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        {movie.Plot}
                                    </p>
                                </div>
                            )}

                            {movie.Ratings && movie.Ratings.length > 0 && (
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">
                                        Ratings
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        {movie.Ratings.map((rating, index) => (
                                            <div
                                                key={index}
                                                className="bg-slate-700/50 rounded-lg p-4 text-center"
                                            >
                                                <div className="text-2xl font-bold text-primary-400 mb-1">
                                                    {rating.Value}
                                                </div>
                                                <div className="text-xs text-gray-400">
                                                    {rating.Source}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {movie.Director && movie.Director !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Director
                                        </h3>
                                        <p className="text-white">{movie.Director}</p>
                                    </div>
                                )}

                                {movie.Actors && movie.Actors !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Cast
                                        </h3>
                                        <p className="text-white">{movie.Actors}</p>
                                    </div>
                                )}

                                {movie.Writer && movie.Writer !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Writer
                                        </h3>
                                        <p className="text-white">{movie.Writer}</p>
                                    </div>
                                )}

                                {movie.Language && movie.Language !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Language
                                        </h3>
                                        <p className="text-white">{movie.Language}</p>
                                    </div>
                                )}

                                {movie.Country && movie.Country !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Country
                                        </h3>
                                        <p className="text-white">{movie.Country}</p>
                                    </div>
                                )}

                                {movie.Awards && movie.Awards !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Awards
                                        </h3>
                                        <p className="text-white">{movie.Awards}</p>
                                    </div>
                                )}

                                {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Box Office
                                        </h3>
                                        <p className="text-white">{movie.BoxOffice}</p>
                                    </div>
                                )}

                                {movie.Production && movie.Production !== 'N/A' && (
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                            Production
                                        </h3>
                                        <p className="text-white">{movie.Production}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MovieDetailsPage;
