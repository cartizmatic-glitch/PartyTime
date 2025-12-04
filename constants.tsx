
import { GameMeta, Player } from './types';
import { 
  Gamepad2, Brain, Calculator, Zap, Grid3X3, MousePointer2, 
  HelpCircle, Activity, Palette, Wind, X, Hand, Keyboard, Search, HelpCircle as Question,
  Globe2, MapPin, Flag, Gift, Trophy, Map, Car, Swords
} from 'lucide-react';

export const CHARACTERS: Player[] = [
  { id: 'c1', name: 'Cyber Fox', avatar: '🦊', color: 'from-orange-400 to-red-600' },
  { id: 'c2', name: 'Neon Cat', avatar: '🐱', color: 'from-pink-400 to-purple-600' },
  { id: 'c3', name: 'Space Dog', avatar: '🐶', color: 'from-blue-400 to-cyan-600' },
  { id: 'c4', name: 'Robo Bear', avatar: '🐻', color: 'from-emerald-400 to-teal-600' },
];

export const GAMES_LIST: GameMeta[] = [
  { 
    id: 'soccer', 
    name: 'Soccer Pro', 
    description: 'فوتبال هیجانی', 
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=400&auto=format&fit=crop',
    icon: Trophy, 
    color: 'text-green-500', 
    bgColor: 'bg-green-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'racer', 
    name: 'Turbo Racer', 
    description: 'ماشین بازی', 
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=400&auto=format&fit=crop',
    icon: Car, 
    color: 'text-red-500', 
    bgColor: 'bg-red-900/50',
    difficulty: 'Hard'
  },
  { 
    id: 'ninja', 
    name: 'Ninja Blade', 
    description: 'برش سرعتی', 
    image: 'https://images.unsplash.com/photo-1533560641151-54b03730e9d6?q=80&w=400&auto=format&fit=crop',
    icon: Swords, 
    color: 'text-purple-500', 
    bgColor: 'bg-purple-900/50',
    difficulty: 'Hard'
  },
  { 
    id: 'maze', 
    name: 'Labyrinth', 
    description: 'مسیر یاب', 
    image: 'https://images.unsplash.com/photo-1505569127510-bde153693161?q=80&w=400&auto=format&fit=crop',
    icon: Map, 
    color: 'text-amber-500', 
    bgColor: 'bg-amber-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'gol_pooch', 
    name: 'Gol Ya Pooch', 
    description: 'بازی سنتی ایرانی', 
    image: 'https://images.unsplash.com/photo-1621360841013-c768371e93cf?q=80&w=400&auto=format&fit=crop',
    icon: Hand, 
    color: 'text-amber-300', 
    bgColor: 'bg-amber-900/50',
    difficulty: 'Easy'
  },
  { 
    id: 'yalda', 
    name: 'Yalda Catch', 
    description: 'انار چینی یلدا', 
    image: 'https://images.unsplash.com/photo-1608659103859-a2923984534f?q=80&w=400&auto=format&fit=crop',
    icon: Gift, 
    color: 'text-red-500', 
    bgColor: 'bg-red-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'flags', 
    name: 'Flag Quiz', 
    description: 'حدس پرچم کشورها', 
    image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=400&auto=format&fit=crop',
    icon: Flag, 
    color: 'text-blue-300', 
    bgColor: 'bg-blue-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'capitals', 
    name: 'Capitals', 
    description: 'پایتخت شناسی', 
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400&auto=format&fit=crop',
    icon: Globe2, 
    color: 'text-emerald-400', 
    bgColor: 'bg-emerald-900/50',
    difficulty: 'Hard'
  },
  { 
    id: 'trivia', 
    name: 'AI Trivia', 
    description: 'سوالات هوشمند', 
    image: 'https://images.unsplash.com/photo-1614726365723-49cfae927836?q=80&w=400&auto=format&fit=crop',
    icon: HelpCircle, 
    color: 'text-purple-400', 
    bgColor: 'bg-purple-900/50',
    difficulty: 'Hard'
  },
  { 
    id: 'snake', 
    name: 'Neon Snake', 
    description: 'بازی کلاسیک مار', 
    image: 'https://images.unsplash.com/photo-1628277613967-6ab581452566?q=80&w=400&auto=format&fit=crop',
    icon: Gamepad2, 
    color: 'text-green-400', 
    bgColor: 'bg-green-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'memory', 
    name: 'Memory', 
    description: 'کارت‌های مشابه', 
    image: 'https://images.unsplash.com/photo-1630138378051-2c094191c95a?q=80&w=400&auto=format&fit=crop',
    icon: Grid3X3, 
    color: 'text-blue-400', 
    bgColor: 'bg-blue-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'simon', 
    name: 'Echo', 
    description: 'تکرار الگو', 
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop',
    icon: Activity, 
    color: 'text-cyan-400', 
    bgColor: 'bg-cyan-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'math', 
    name: 'Math Sprint', 
    description: 'ریاضی سریع', 
    image: 'https://images.unsplash.com/photo-1635372722656-389f87a941b7?q=80&w=400&auto=format&fit=crop',
    icon: Calculator, 
    color: 'text-yellow-400', 
    bgColor: 'bg-yellow-900/50',
    difficulty: 'Hard'
  },
  { 
    id: 'reflex', 
    name: 'Reflex', 
    description: 'سرعت واکنش', 
    image: 'https://images.unsplash.com/photo-1516550135131-fe3dcb0bedc7?q=80&w=400&auto=format&fit=crop',
    icon: Zap, 
    color: 'text-red-400', 
    bgColor: 'bg-red-900/50',
    difficulty: 'Hard'
  },
  { 
    id: 'whack', 
    name: 'Emoji Pop', 
    description: 'شکار ایموجی', 
    image: 'https://images.unsplash.com/photo-1599553347141-5c8c5123d248?q=80&w=400&auto=format&fit=crop',
    icon: MousePointer2, 
    color: 'text-orange-400', 
    bgColor: 'bg-orange-900/50',
    difficulty: 'Easy'
  },
  { 
    id: 'color_match', 
    name: 'Chroma', 
    description: 'تطبیق رنگ', 
    image: 'https://images.unsplash.com/photo-1558470598-a5dda9640f6b?q=80&w=400&auto=format&fit=crop',
    icon: Palette, 
    color: 'text-pink-400', 
    bgColor: 'bg-pink-900/50',
    difficulty: 'Medium'
  },
  { 
    id: 'clicker', 
    name: 'Speed Tap', 
    description: 'کلیک سرعتی', 
    image: 'https://images.unsplash.com/photo-1506307127117-64903328ce70?q=80&w=400&auto=format&fit=crop',
    icon: MousePointer2, 
    color: 'text-lime-400', 
    bgColor: 'bg-lime-900/50',
    difficulty: 'Easy'
  },
  { 
    id: 'breathing', 
    name: 'Zen', 
    description: 'تمرکز و تنفس', 
    image: 'https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=400&auto=format&fit=crop',
    icon: Wind, 
    color: 'text-teal-400', 
    bgColor: 'bg-teal-900/50',
    difficulty: 'Easy'
  },
  {
    id: 'tictactoe',
    name: 'Tic Tac Toe',
    description: 'دوز کلاسیک',
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?q=80&w=400&auto=format&fit=crop',
    icon: X,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-900/50',
    difficulty: 'Medium'
  },
  {
    id: 'rps',
    name: 'R.P.S',
    description: 'سنگ کاغذ قیچی',
    image: 'https://images.unsplash.com/photo-1590422749845-983b6d61688d?q=80&w=400&auto=format&fit=crop',
    icon: Hand,
    color: 'text-rose-400',
    bgColor: 'bg-rose-900/50',
    difficulty: 'Easy'
  },
  {
    id: 'typing',
    name: 'Typing',
    description: 'تایپ کلمات',
    image: 'https://images.unsplash.com/photo-1587829745563-84b704c48a7c?q=80&w=400&auto=format&fit=crop',
    icon: Keyboard,
    color: 'text-sky-400',
    bgColor: 'bg-sky-900/50',
    difficulty: 'Hard'
  },
  {
    id: 'guess',
    name: 'Guess #',
    description: 'حدس عدد',
    image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=400&auto=format&fit=crop',
    icon: Question,
    color: 'text-amber-400',
    bgColor: 'bg-amber-900/50',
    difficulty: 'Medium'
  },
  {
    id: 'odd_one',
    name: 'Odd One',
    description: 'پیدا کردن تفاوت',
    image: 'https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=400&auto=format&fit=crop',
    icon: Search,
    color: 'text-fuchsia-400',
    bgColor: 'bg-fuchsia-900/50',
    difficulty: 'Easy'
  }
];
