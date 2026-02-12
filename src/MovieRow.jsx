import React, { useEffect, useState } from 'react';

const MovieRow = ({ title, fetchUrl, onMovieClick }) => {
  const [movies, setMovies] = useState([]);
  const base_url = "https://image.tmdb.org/t/p/w300";

  useEffect(() => {
    fetch(fetchUrl)
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(err => console.log("Veri çekme hatası:", err));
  }, [fetchUrl]);

  return (
    <div className="ml-5 mt-8 text-left">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2 ml-2 tracking-tight italic">{title}</h2>
      <div className="flex overflow-x-scroll p-4 gap-4 scrollbar-hide">
        {movies?.map((m) => (
          m.poster_path && (
            <img
              key={m.id}
             
              onClick={() => onMovieClick(m)} 
              className="w-32 md:w-44 object-cover rounded-md transition-all duration-300 hover:scale-110 cursor-pointer shadow-lg border-2 border-transparent hover:border-red-600/50"
              src={`${base_url}${m.poster_path}`}
              alt="poster"
            />
          )
        ))}
      </div>
      <style dangerouslySetInnerHTML={{ __html: `.scrollbar-hide::-webkit-scrollbar { display: none; }` }} />
    </div>
  );
};

export default MovieRow;