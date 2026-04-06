import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(prev => liked ? prev - 1 : prev + 1);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-b border-gray-100 mb-2 last:mb-0"
    >
      {/* User Info */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img 
            src={post.userAvatar} 
            alt={post.username} 
            className="w-10 h-10 rounded-full object-cover border border-gray-100"
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="font-semibold text-sm">{post.username}</h3>
            <p className="text-xs text-gray-500">{post.timestamp}</p>
          </div>
        </div>
        <button className="p-1 hover:bg-gray-50 rounded-full">
          <MoreHorizontal size={20} className="text-gray-400" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-sm leading-relaxed">{post.content}</p>
      </div>

      {/* Media */}
      {post.type === 'image' && post.mediaUrl && (
        <div className="relative aspect-square bg-gray-50">
          <img 
            src={post.mediaUrl} 
            alt="Post content" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {post.type === 'video' && post.mediaUrl && (
        <div className="relative aspect-video bg-black">
          <video 
            src={post.mediaUrl} 
            className="w-full h-full"
            controls
            muted
            loop
          />
        </div>
      )}

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLike}
              className={cn(
                "transition-transform active:scale-125",
                liked ? "text-red-500" : "text-gray-700"
              )}
            >
              <Heart size={24} fill={liked ? "currentColor" : "none"} />
            </button>
            <button className="text-gray-700 hover:text-indigo-600">
              <MessageCircle size={24} />
            </button>
            <button className="text-gray-700 hover:text-indigo-600">
              <Send size={24} />
            </button>
          </div>
          <button className="text-gray-700 hover:text-indigo-600">
            <Bookmark size={24} />
          </button>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-bold">{likesCount.toLocaleString()} J'aime</p>
          <p className="text-xs text-gray-500 cursor-pointer hover:underline">
            Voir les {post.comments} commentaires
          </p>
        </div>
      </div>
    </motion.div>
  );
}
