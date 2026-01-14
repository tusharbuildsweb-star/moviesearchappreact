import { useNavigate } from 'react-router-dom';
import { getPosterUrl } from '../services/omdbApi';
import FavoriteButton from './FavoriteButton';



const MovieCard = ({ movie }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/movie/${movie.imdbID}`);
    };

    return (
        <div
            className="card card-hover overflow-hidden group animate-fade-in"
            onClick={handleClick}
        >
            <div className="relative aspect-[2/3] overflow-hidden bg-slate-700">
                <img
                    src={getPosterUrl(movie.Poster)}
                    alt={movie.Title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FavoriteButton movie={movie} />
                </div>

                <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-primary-600/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full uppercase">
                        {movie.Type}
                    </span>
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-1 line-clamp-2 group-hover:text-primary-400 transition-colors">
                    {movie.Title}
                </h3>
                <p className="text-gray-400 text-sm flex items-center gap-2">
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                    </svg>
                    {movie.Year}
                </p>
            </div>
        </div>
    );
};

export default MovieCard;
