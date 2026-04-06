import React from 'react';
import { Search as SearchIcon, Grid, Layout as LayoutIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function Search() {
  const categories = ['Pour vous', 'Tendances', 'Actualités', 'Sport', 'Divertissement'];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-md mx-auto p-4"
    >
      {/* Search Bar */}
      <div className="relative mb-6">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="Rechercher sur SocialSync..." 
          className="w-full bg-gray-100 border-none rounded-2xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-6">
        {categories.map((cat, i) => (
          <button 
            key={cat} 
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              i === 0 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Explore */}
      <div className="grid grid-cols-3 gap-1">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`relative bg-gray-200 aspect-square overflow-hidden group ${i % 5 === 0 ? 'col-span-2 row-span-2' : ''}`}>
            <img 
              src={`https://picsum.photos/seed/explore${i}/400`} 
              alt="Explore" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <LayoutIcon className="text-white" size={24} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
