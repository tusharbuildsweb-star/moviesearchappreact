import { useState, useEffect } from 'react';
import { searchMovies } from '../services/omdbApi';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

import { Link } from 'react-router-dom';



const SearchPage = () => {
    const [query, setQuery] = useState('');
    const [type, setType] = useState('all');
    const [movies, setMovies] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);


    useEffect(() => {
        if (query) {
            performSearch();
        }
    }, [currentPage]);

    const performSearch = async () => {
        try {
            setLoading(true);
            setError(null);

            const results = await searchMovies(query, currentPage, type);

            setMovies(results.Search || []);
            setTotalResults(parseInt(results.totalResults) || 0);
            setHasSearched(true);


            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (err) {
            setError(err.message);
            setMovies([]);
            setTotalResults(0);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (searchQuery) => {
        setQuery(searchQuery);
        setCurrentPage(1);
        setHasSearched(true);


        searchMovies(searchQuery, 1, type)
            .then((results) => {
                setMovies(results.Search || []);
                setTotalResults(parseInt(results.totalResults) || 0);
                setError(null);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setMovies([]);
                setTotalResults(0);
                setLoading(false);
            });

        setLoading(true);
    };

    const handleTypeChange = (newType) => {
        setType(newType);
        setCurrentPage(1);


        if (query) {
            setLoading(true);
            searchMovies(query, 1, newType)
                .then((results) => {
                    setMovies(results.Search || []);
                    setTotalResults(parseInt(results.totalResults) || 0);
                    setError(null);
                    setLoading(false);
                })
                .catch((err) => {
                    setError(err.message);
                    setMovies([]);
                    setTotalResults(0);
                    setLoading(false);
                });
        }
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const handleRetry = () => {
        if (query) {
            performSearch();
        }
    };

    return (
        <div className="min-h-screen">
            <header className="bg-black/50 backdrop-blur-sm border-b border-white/10 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-6 relative">
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <Link
                            to="/favorites"
                            className="btn-secondary flex items-center gap-2 text-sm bg-slate-700/80 hover:bg-slate-600"
                        >
                            <img src="/favorites-icon.png" alt="Favorites" className="w-5 h-5" />
                            <span className="hidden sm:inline">My Favorites</span>
                        </Link>
                    </div>
                    <div className="flex items-center justify-center gap-4 mb-2">

                        <img
                            src="/clapperboard.png"
                            alt="Movie Clapperboard"
                            className="w-12 h-12 md:w-16 md:h-16 animate-pulse-slow"
                        />
                        <h1 className="text-2xl md:text-3xl lg:text-4xl arcade-header text-center">
                            <span className="text-gradient">MOVIE SEARCH</span>
                        </h1>
                    </div>
                    <p className="text-center text-gray-400 text-sm md:text-base">
                        Discover your favorite movies, series, and episodes
                    </p>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <SearchBar
                    onSearch={handleSearch}
                    onTypeChange={handleTypeChange}
                    initialQuery={query}
                    initialType={type}
                />

                {loading && <LoadingSpinner message="Searching for movies..." />}

                {error && !loading && (
                    <ErrorMessage message={error} onRetry={handleRetry} />
                )}

                {!loading && !error && hasSearched && (
                    <>
                        <MovieGrid movies={movies} />

                        {movies.length > 0 && (
                            <Pagination
                                currentPage={currentPage}
                                totalResults={totalResults}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </>
                )}

                {!loading && !error && !hasSearched && (
                    <div className="flex flex-col items-center justify-center min-h-[400px] py-12">
                        <div className="card max-w-md w-full p-8 text-center">
                            <div className="mb-6 flex justify-center">
                                <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center p-4">
                                    <img
                                        src="/clapperboard.png"
                                        alt="Start Search"
                                        className="w-full h-full object-contain opacity-50 grayscale"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                Start Your Search
                            </h3>
                            <p className="text-gray-400">
                                Enter a movie title or keyword above to discover amazing content
                            </p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default SearchPage;
