import { User, Post, Chat } from './types';

export const currentUser: User = {
  id: 'me',
  username: 'arnaud_dev',
  displayName: 'Arnaud Passafi',
  avatar: 'https://picsum.photos/seed/arnaud/200',
  bio: 'Architecte Logiciel Senior | Passionné par Flet, React & Python.',
  followers: 1250,
  following: 450,
  posts: 12,
};

export const mockPosts: Post[] = [
  {
    id: '1',
    userId: 'user1',
    username: 'tech_guru',
    userAvatar: 'https://picsum.photos/seed/tech/100',
    type: 'image',
    content: 'Exploration des nouvelles fonctionnalités de Flet 0.21 ! 🚀 #python #flet #dev',
    mediaUrl: 'https://picsum.photos/seed/flet/800/600',
    likes: 245,
    comments: 18,
    shares: 5,
    timestamp: '2h',
    isLiked: false,
  },
  {
    id: '2',
    userId: 'user2',
    username: 'travel_junkie',
    userAvatar: 'https://picsum.photos/seed/travel/100',
    type: 'video',
    content: 'Coucher de soleil magnifique à Santorin. 🌅 #voyage #sunset',
    mediaUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    likes: 1200,
    comments: 45,
    shares: 120,
    timestamp: '5h',
    isLiked: true,
  },
  {
    id: '3',
    userId: 'user3',
    username: 'daily_quotes',
    userAvatar: 'https://picsum.photos/seed/quotes/100',
    type: 'text',
    content: 'Le succès n\'est pas final, l\'échec n\'est pas fatal : c\'est le courage de continuer qui compte. - Winston Churchill',
    likes: 89,
    comments: 4,
    shares: 2,
    timestamp: '1d',
    isLiked: false,
  },
];

export const mockChats: Chat[] = [
  {
    id: 'c1',
    user: {
      displayName: 'Sophie Martin',
      avatar: 'https://picsum.photos/seed/sophie/100',
    },
    lastMessage: 'On se voit demain pour la démo ?',
    timestamp: '10:30',
    unread: true,
  },
  {
    id: 'c2',
    user: {
      displayName: 'Marc Durand',
      avatar: 'https://picsum.photos/seed/marc/100',
    },
    lastMessage: 'Super ton dernier post !',
    timestamp: 'Hier',
  },
];
