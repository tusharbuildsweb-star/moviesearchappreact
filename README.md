# Movies Search App

A full-featured movie search application built with React that integrates with the OMDB API. Key features include searching movies, viewing detailed information, managing favorites, and filtering results by type.

## 🚀 Features

*   **Movie Search**: Search for movies, series, and episodes using keywords.
*   **Detailed Information**: View comprehensive details including high-res posters, plot summaries, cast, genre, ratings, and release year.
*   **Type Filtering**: Filter search results by 'Movie', 'Series', or 'Episode' using the OMDB API parameters (no client-side filtering).
*   **Pagination**: Navigate through large sets of search results efficiently.
*   **Favorites List**: Save your favorite movies to a persistent local list.
*   **Responsive Design**: A beautiful, mobile-friendly interface built with Tailwind CSS.
*   **Error Handling**: User-friendly error messages for "No results found" or network issues.

## 🛠️ Tech Stack

*   **Frontend Library**: React.js
*   **Routing**: React Router (v6)
*   **Styling**: HTML5, CSS3, Tailwind CSS
*   **Animations**: Custom CSS animations & transitions
*   **API**: [OMDB API](https://www.omdbapi.com/)
*   **Build Tool**: Vite

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/YOUR_USERNAME/Moviessearch.git
    cd Moviessearch
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env` file in the root directory and add your OMDB API key:
    ```env
    VITE_OMDB_API_KEY=your_api_key_here
    ```
    > You can get a free API key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx).

4.  **Run the application**
    ```bash
    npm run dev
    ```
    The app will start at `http://localhost:5173`.

## 📖 Usage Guide

1.  **Home/Search Page**: 
    *   Enter a movie title in the search bar.
    *   Select a type (Movie, Series, or Episode) from the dropdown to filter results directly from the API.
    *   Click "Search" to view results with pagination support.
    
2.  **Movie Details**:
    *   Click on any movie card to view full details.
    *   Use the "Heart" icon to add/remove the movie from your favorites.

3.  **Favorites**:
    *   Access your saved items by clicking "My Favorites" in the navigation bar.

## 🌐 Deployment

This project is optimized for deployment on platforms like Netlify.

1.  Build the project:
    ```bash
    npm run build
    ```
2.  Deploy the generated `dist/` folder to Netlify.




"# Moviessearch" 
