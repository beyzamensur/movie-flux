import React, { useEffect, useState } from 'react';
import Header from './Header';
import MovieRow from './MovieRow';
import { getTrendingMovies } from './api';

function App() {
  const [backdrop, setBackdrop] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const API_KEY = '252f7a05a47a097f86c27d6be9410026';

  useEffect(() => {
    getTrendingMovies().then(movies => {
      if (movies?.[0]) setBackdrop(`https://image.tmdb.org/t/p/original${movies[0].backdrop_path}`);
    });
  }, []);

  
  const scrollToMovies = () => {
    const target = document.getElementById('movie-rows');
    if (!target) return;
    const targetPosition = target.offsetTop - 80;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, 1000); 
      window.scrollTo(0, run);
      if (timeElapsed < 1000) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  };

  const handleWatchTrailer = async (m) => {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${m.id}/videos?api_key=${API_KEY}`);
    const data = await res.json();
    const trailer = data.results.find(v => v.type === "Trailer" && v.site === "YouTube");
    if (trailer) window.open(`https://www.youtube.com/watch?v=${trailer.key}`, "_blank");
    else alert("Fragman bulunamadı!");
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden font-sans text-left">
      <Header onSearch={(q) => setSearchQuery(q)} />
      
      {}
      {searchQuery.length <= 2 && (
        <div className="relative h-[85vh] flex items-center justify-center">
          <div className="absolute inset-0">
            {backdrop && <img src={backdrop} className="w-full h-full object-cover opacity-40 transition-opacity duration-1000" alt="bg" />}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-4">
            <h1 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter italic">
              <span className="text-red-600">Discover</span> Movies
            </h1>
            <button 
              onClick={scrollToMovies}
              className="bg-red-600 px-12 py-4 rounded-full font-black text-xl hover:bg-red-700 transition transform hover:scale-110 shadow-2xl shadow-red-600/50"
            >
              Explore Now
            </button>
          </div>
        </div>
      )}

      {}
      <div id="movie-rows" className={`relative z-20 pb-20 space-y-6 ${searchQuery.length > 2 ? 'mt-28' : '-mt-24'}`}>
        {searchQuery.length > 2 ? (
          <MovieRow 
            title={`"${searchQuery}" sonuçları`} 
            fetchUrl={`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchQuery}`} 
            onMovieClick={(m) => setSelectedMovie(m)} 
          />
        ) : (
          <>
            <MovieRow title="Trending This Week" fetchUrl={`https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}`} onMovieClick={(m) => setSelectedMovie(m)} />
            <MovieRow title="Top Rated Classics" fetchUrl={`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`} onMovieClick={(m) => setSelectedMovie(m)} />
            <MovieRow title="Action Thrillers" fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`} onMovieClick={(m) => setSelectedMovie(m)} />
            <MovieRow title="Comedy Hits" fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`} onMovieClick={(m) => setSelectedMovie(m)} />
            <MovieRow title="Horror Nights" fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27`} onMovieClick={(m) => setSelectedMovie(m)} />
            <MovieRow title="Sci-Fi Adventures" fetchUrl={`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=878`} onMovieClick={(m) => setSelectedMovie(m)} />
          </>
        )}
      </div>

      {}
      {selectedMovie && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.92)', padding: '20px', backdropFilter: 'blur(10px)' }}>
          <div style={{ backgroundColor: '#111', maxWidth: '900px', width: '100%', borderRadius: '30px', overflow: 'hidden', position: 'relative', border: '1px solid rgba(229, 9, 20, 0.3)', display: 'flex', flexWrap: 'wrap', boxShadow: '0 25px 50px -12px rgba(229, 9, 20, 0.4)' }}>
            
            <button 
              onClick={() => setSelectedMovie(null)} 
              style={{ position: 'absolute', top: '20px', right: '20px', background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '15px', cursor: 'pointer', fontWeight: '900', zIndex: 10000 }}
            >
              X
            </button>

            <img 
              src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`} 
              style={{ width: '350px', height: 'auto', objectFit: 'cover' }} 
              alt="p" 
            />

            <div style={{ padding: '40px', flex: 1, textAlign: 'left' }}>
              <h2 style={{ fontSize: '36px', fontWeight: '900', color: '#e50914', marginBottom: '15px' }}>{selectedMovie.title || selectedMovie.name}</h2>
              <p style={{ color: '#eab308', fontWeight: 'bold', marginBottom: '20px' }}>⭐ {selectedMovie.vote_average?.toFixed(1)} Rating</p>
              <p style={{ color: '#ccc', lineHeight: '1.8', fontSize: '17px', fontStyle: 'italic', marginBottom: '35px' }}>
                "{selectedMovie.overview || "Açıklama mevcut değil."}"
              </p>
              <button 
                onClick={() => handleWatchTrailer(selectedMovie)}
                style={{ backgroundColor: '#e50914', color: 'white', border: 'none', padding: '15px 40px', borderRadius: '15px', fontWeight: '900', cursor: 'pointer', fontSize: '16px' }}
              >
                ▶ Fragmanı İzle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;