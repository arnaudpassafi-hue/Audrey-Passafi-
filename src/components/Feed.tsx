import React from 'react';
import { mockPosts } from '../mockData';
import PostCard from './PostCard';
import { motion } from 'motion/react';

export default function Feed() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto"
    >
      {/* Stories (Optional) */}
      <div className="flex gap-4 p-4 overflow-x-auto scrollbar-hide border-b border-gray-50">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex flex-col items-center gap-1 shrink-0">
            <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
              <div className="w-full h-full rounded-full border-2 border-white overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/story${i}/100`} 
                  alt="Story" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <span className="text-[10px] text-gray-500">Utilisateur {i}</span>
          </div>
        ))}
      </div>

      {/* Feed Posts */}
      <div className="divide-y divide-gray-100">
        {mockPosts.map((post) => (
          <div key={post.id}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
