import React from 'react';

const Header = ({ onSearch }) => {
  return (
    <header className="fixed top-0 w-full z-[100] flex items-center justify-between px-6 py-3 bg-black border-b border-red-600/20 shadow-lg shadow-red-900/10">
      
      {}
      <div className="text-white text-xl font-black tracking-tighter cursor-pointer flex-shrink-0">
        MOVIE<span className="text-red-600">FLUX</span>
      </div>

      {}
      <div className="flex-1 max-w-[300px] md:max-w-md relative mx-4">
        <input 
          type="text" 
          placeholder="Beyza Mensur ile keşfet..." 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-[#111] border border-red-600/30 rounded-full px-10 py-2 text-sm text-red-600 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all placeholder:text-gray-700"
        />
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-red-600">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-md shadow-red-600/30">
          BM
        </div>
      </div>
    </header>
  );
};

export default Header;