import React from 'react';
import { currentUser } from '../mockData';
import { Settings, Grid, Bookmark, List, UserPlus, Heart, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto"
    >
      {/* Profile Header */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-purple-600">
              <img 
                src={currentUser.avatar} 
                alt="Me" 
                className="w-full h-full rounded-full object-cover border-4 border-white"
                referrerPolicy="no-referrer"
              />
            </div>
            <button className="absolute bottom-0 right-0 p-1.5 bg-indigo-600 text-white rounded-full border-2 border-white shadow-sm">
              <UserPlus size={14} />
            </button>
          </div>
          <div className="flex gap-6 text-center">
            <div>
              <p className="font-bold text-lg">{currentUser.posts}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Posts</p>
            </div>
            <div>
              <p className="font-bold text-lg">{currentUser.followers}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Followers</p>
            </div>
            <div>
              <p className="font-bold text-lg">{currentUser.following}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Suivis</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-bold text-lg">{currentUser.displayName}</h2>
          <p className="text-sm text-gray-500 mb-2">@{currentUser.username}</p>
          <p className="text-sm leading-relaxed">{currentUser.bio}</p>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100">
            Modifier le profil
          </button>
          <button className="p-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-t border-gray-100">
        <button className="flex-1 py-3 flex justify-center text-indigo-600 border-t-2 border-indigo-600">
          <Grid size={20} />
        </button>
        <button className="flex-1 py-3 flex justify-center text-gray-400 hover:text-gray-600">
          <List size={20} />
        </button>
        <button className="flex-1 py-3 flex justify-center text-gray-400 hover:text-gray-600">
          <Bookmark size={20} />
        </button>
      </div>

      {/* Post Grid */}
      <div className="grid grid-cols-3 gap-0.5 p-0.5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="aspect-square bg-gray-100 relative group overflow-hidden">
            <img 
              src={`https://picsum.photos/seed/profile${i}/300`} 
              alt="My post" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white text-xs font-bold">
              <span className="flex items-center gap-1"><Heart size={14} fill="white" /> 42</span>
              <span className="flex items-center gap-1"><MessageCircle size={14} fill="white" /> 5</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
