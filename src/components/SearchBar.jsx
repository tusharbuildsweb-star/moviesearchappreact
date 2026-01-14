import { useState } from 'react';



const SearchBar = ({ onSearch, onTypeChange, initialQuery = '', initialType = 'all' }) => {
    const [query, setQuery] = useState(initialQuery);
    const [type, setType] = useState(initialType);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    const handleTypeChange = (e) => {
        const newType = e.target.value;
        setType(newType);
        onTypeChange(newType);
    };

    return (
        <div className="w-full max-w-4xl mx-auto mb-8 animate-fade-in">
            <form onSubmit={handleSubmit} className="card p-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search for movies, series, episodes..."
                                className="input-field pr-12"
                                aria-label="Search movies"
                            />
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-48 relative">
                        <select
                            value={type}
                            onChange={handleTypeChange}
                            className="select-field w-full appearance-none pr-10"
                            aria-label="Filter by type"
                        >
                            <option value="all">All Types</option>
                            <option value="movie">Movies</option>
                            <option value="series">Series</option>
                            <option value="episode">Episodes</option>
                        </select>
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary whitespace-nowrap"
                        disabled={!query.trim()}
                    >
                        <span className="flex items-center gap-2">
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            Search
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SearchBar;
