import React, { useState } from 'react';
import { Image, Video, MapPin, Hash, X } from 'lucide-react';
import { motion } from 'motion/react';
import { currentUser } from '../mockData';

export default function Create({ onPostCreated }: { onPostCreated: () => void }) {
  const [content, setContent] = useState('');

  const handlePost = () => {
    if (!content.trim()) return;
    // Simulate post creation
    setTimeout(() => {
      onPostCreated();
    }, 500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto p-4"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Créer un post</h2>
        <button onClick={onPostCreated} className="p-1 hover:bg-gray-100 rounded-full">
          <X size={24} />
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <img 
          src={currentUser.avatar} 
          alt="Me" 
          className="w-12 h-12 rounded-full object-cover border border-gray-100"
          referrerPolicy="no-referrer"
        />
        <textarea 
          placeholder="Quoi de neuf ?" 
          className="flex-1 bg-transparent border-none focus:ring-0 text-lg resize-none min-h-[150px] outline-none"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium hover:bg-indigo-100 transition-colors">
          <Image size={18} />
          <span>Image</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-medium hover:bg-pink-100 transition-colors">
          <Video size={18} />
          <span>Vidéo</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-sm font-medium hover:bg-green-100 transition-colors">
          <MapPin size={18} />
          <span>Lieu</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors">
          <Hash size={18} />
          <span>Hashtag</span>
        </button>
      </div>

      <button 
        onClick={handlePost}
        disabled={!content.trim()}
        className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200"
      >
        Publier
      </button>
    </motion.div>
  );
}
