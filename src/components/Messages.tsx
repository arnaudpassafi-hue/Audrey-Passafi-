import React from 'react';
import { mockChats } from '../mockData';
import { Search, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Messages() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="max-w-md mx-auto"
    >
      <div className="p-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Messages</h2>
        <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
          <Edit3 size={20} />
        </button>
      </div>

      {/* Search Messages */}
      <div className="px-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher une discussion..." 
            className="w-full bg-gray-100 border-none rounded-xl py-2 pl-10 pr-4 text-sm outline-none"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="divide-y divide-gray-50">
        {mockChats.map((chat) => (
          <button 
            key={chat.id} 
            className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left"
          >
            <div className="relative">
              <img 
                src={chat.user.avatar} 
                alt={chat.user.displayName} 
                className="w-14 h-14 rounded-full object-cover border border-gray-100"
                referrerPolicy="no-referrer"
              />
              {chat.unread && (
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-indigo-600 rounded-full border-2 border-white"></span>
              )}
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-sm truncate">{chat.user.displayName}</h3>
                <span className="text-[10px] text-gray-400">{chat.timestamp}</span>
              </div>
              <p className={`text-xs truncate ${chat.unread ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
                {chat.lastMessage}
              </p>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
