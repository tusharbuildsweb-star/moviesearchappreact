import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import MovieGrid from '../components/MovieGrid';


const FavoritesPage = () => {
    const { favorites } = useFavorites();

    return (
        <div className="min-h-screen">

            <header className="bg-black/50 backdrop-blur-sm border-b border-white/10 sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <img
                            src="/clapperboard.png"
                            alt="Start Search"
                            className="w-10 h-10 animate-pulse-slow"
                        />
                        <h1 className="text-xl md:text-2xl arcade-header hidden sm:block">
                            <span className="text-gradient">MOVIE SEARCH</span>
                        </h1>
                    </Link>

                    <Link
                        to="/"
                        className="btn-secondary flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        Back to Search
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center gap-3 mb-8">
                    <img src="/favorites-icon.png" alt="Favorites" className="w-8 h-8" />
                    <h2 className="text-3xl font-amarante text-white">My Favorites</h2>
                    <span className="bg-slate-700 text-gray-300 px-3 py-1 rounded-full text-sm font-medium">
                        {favorites.length}
                    </span>
                </div>

                {favorites.length > 0 ? (
                    <MovieGrid movies={favorites} />
                ) : (
                    <div className="flex flex-col items-center justify-center min-h-[400px] py-12">
                        <div className="card max-w-md w-full p-8 text-center bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl">
                            <div className="mb-6 flex justify-center">
                                <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center p-4">
                                    <img
                                        src="/clapperboard.png"
                                        alt="No Favorites"
                                        className="w-full h-full object-contain opacity-50 grayscale"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">
                                No Favorites Yet
                            </h3>
                            <p className="text-gray-400 mb-6">
                                Start exploring movies and tap the heart icon to save your favorites here.
                            </p>
                            <Link to="/" className="btn-primary inline-flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                Find Movies
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default FavoritesPage;
