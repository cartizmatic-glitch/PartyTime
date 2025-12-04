import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ChevronLeft, Volume2, VolumeX, User, Gamepad, Star, Lock } from 'lucide-react';
import { CHARACTERS, GAMES_LIST } from './constants';
import { GameLoader } from './components/Games';
import { Player, GameRecord, GameId } from './types';
import { sfx } from './utils/audio';

export default function App() {
  const [screen, setScreen] = useState<'char_select' | 'menu' | 'game' | 'result'>('char_select');
  const [player, setPlayer] = useState<Player | null>(null);
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);
  const [records, setRecords] = useState<GameRecord[]>([]);
  const [currentScore, setCurrentScore] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Load records
  useEffect(() => {
    const saved = localStorage.getItem('arcade_records');
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  // Save records
  const saveRecord = (gameId: string, score: number) => {
    setRecords(prev => {
      const existing = prev.find(r => r.gameId === gameId);
      if (!existing || score > existing.score) {
        const newRecs = prev.filter(r => r.gameId !== gameId);
        newRecs.push({ gameId, score, date: Date.now() });
        localStorage.setItem('arcade_records', JSON.stringify(newRecs));
        return newRecs;
      }
      return prev;
    });
  };

  const handleCharSelect = (char: Player) => {
    setPlayer(char);
    sfx.playClick();
    setScreen('menu');
  };

  const handleGameSelect = (id: GameId) => {
    if (id === 'locked') return;
    setSelectedGame(id);
    sfx.playClick();
    sfx.playBgMusicStart();
    setScreen('game');
  };

  const handleGameOver = (score: number) => {
    setCurrentScore(score);
    if (selectedGame) saveRecord(selectedGame, score);
    sfx.playWin();
    setScreen('result');
  };

  const renderCharacterSelect = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto p-6"
    >
      <h1 className="text-4xl md:text-6xl font-black text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        ARCADE VERSE
      </h1>
      <p className="text-center text-gray-400 mb-12 text-lg">یک کاراکتر برای شروع ماجراجویی انتخاب کنید</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {CHARACTERS.map(char => (
          <motion.button
            key={char.id}
            whileHover={{ scale: 1.05, translateY: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCharSelect(char)}
            className={`relative p-6 rounded-3xl bg-gradient-to-br ${char.color} shadow-2xl flex flex-col items-center justify-center group overflow-hidden border-2 border-transparent hover:border-white/20`}
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            <div className="text-6xl mb-4 z-10 drop-shadow-md">{char.avatar}</div>
            <div className="text-xl font-bold z-10">{char.name}</div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );

  const renderMenu = () => (
    <div className="max-w-7xl mx-auto p-4 pb-20">
      <header className="flex justify-between items-center mb-6 bg-gray-900/80 p-3 rounded-2xl backdrop-blur-md sticky top-4 z-50 border border-white/10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xl border-2 border-indigo-500">
            {player?.avatar}
          </div>
          <div>
            <div className="font-bold text-sm">{player?.name}</div>
          </div>
        </div>
        <div className="flex gap-2">
            <div className="px-3 py-1.5 bg-black/40 rounded-lg flex items-center gap-2 text-yellow-400 border border-white/5 text-sm">
                <Trophy size={16} />
                <span className="font-mono">{records.reduce((a,b) => a + b.score, 0)}</span>
            </div>
            <button onClick={() => setSoundEnabled(!soundEnabled)} className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                {soundEnabled ? <Volume2 size={18}/> : <VolumeX size={18}/>}
            </button>
        </div>
      </header>

      {/* Game Grid: Changed to be denser (smaller cards) */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {GAMES_LIST.map((game, idx) => {
            const isLocked = game.id === 'locked';
            const highScore = records.find(r => r.gameId === game.id)?.score;

            return (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => handleGameSelect(game.id)}
                    className={`relative aspect-square rounded-xl overflow-hidden group cursor-pointer border border-white/5 shadow-lg transition-all duration-300
                        ${isLocked ? 'grayscale opacity-50' : 'hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20'}`}
                >
                    {/* Background Image */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${game.image})` }}
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-3 flex flex-col justify-end">
                        <div className="absolute top-2 left-2 p-1.5 rounded-md bg-black/40 backdrop-blur border border-white/10 text-white/90">
                             {isLocked ? <Lock size={14} /> : <game.icon size={14} />}
                        </div>

                        {highScore !== undefined && (
                            <div className="absolute top-2 right-2 text-[10px] font-mono bg-yellow-500/90 text-black font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                <Trophy size={8} /> {highScore}
                            </div>
                        )}

                        <h3 className={`font-bold text-xs sm:text-sm mb-0.5 ${game.color} drop-shadow-md truncate`}>{game.name}</h3>
                        <p className="text-[10px] text-gray-400 line-clamp-1 opacity-80">
                            {game.description}
                        </p>
                    </div>
                </motion.div>
            )
        })}
      </div>
    </div>
  );

  const renderGame = () => {
      const meta = GAMES_LIST.find(g => g.id === selectedGame);
      return (
        <div className="min-h-screen flex flex-col">
            <div className="p-3 flex items-center justify-between bg-gray-900/90 backdrop-blur border-b border-white/5 relative z-50">
                <button 
                    onClick={() => setScreen('menu')}
                    className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-sm"
                >
                    <ChevronLeft size={20} /> خروج
                </button>
                <h2 className="font-bold text-lg flex items-center gap-2">
                    {meta?.name}
                </h2>
                <div className="w-8" />
            </div>
            
            <div className="flex-1 flex items-center justify-center p-4 relative overflow-hidden bg-gray-950">
                {/* Background Image for Atmosphere */}
                <div 
                    className="absolute inset-0 bg-cover bg-center opacity-10 blur-md scale-110"
                    style={{ backgroundImage: `url(${meta?.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 to-gray-900/90" />
                
                <div className="relative z-10 w-full max-w-2xl flex items-center justify-center">
                    {selectedGame && <GameLoader gameId={selectedGame} onGameOver={handleGameOver} />}
                </div>
            </div>
        </div>
      );
  }

  const renderResult = () => {
      const meta = GAMES_LIST.find(g => g.id === selectedGame);
      const isBest = (records.find(r => r.gameId === selectedGame)?.score || 0) <= currentScore;

      return (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center"
          >
              <div className="absolute inset-0 bg-gray-900/90 backdrop-blur-sm" />
              
              <div className="relative z-10 max-w-sm w-full">
                <motion.div 
                    initial={{ y: -20 }} animate={{ y: 0 }}
                    className="text-6xl mb-4 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]"
                >
                    {isBest ? '🏆' : '🎯'}
                </motion.div>
                <h2 className="text-4xl font-black mb-1 text-white">{isBest ? 'رکورد جدید!' : 'پایان بازی'}</h2>
                <p className="text-gray-400 text-lg mb-8 font-bold">{meta?.name}</p>
                
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10 w-full mb-8 backdrop-blur-md shadow-2xl">
                    <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">امتیاز شما</div>
                    <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500">
                        {currentScore}
                    </div>
                </div>

                <div className="flex gap-4 justify-center w-full">
                    <button 
                        onClick={() => setScreen('menu')}
                        className="flex-1 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 font-bold transition-all border border-white/10 text-sm"
                    >
                        منو
                    </button>
                    <button 
                        onClick={() => handleGameSelect(selectedGame!)}
                        className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold shadow-lg text-sm"
                    >
                        تکرار
                    </button>
                </div>
              </div>
          </motion.div>
      )
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-indigo-500/30 font-sans" dir="rtl">
      <AnimatePresence mode="wait">
        <motion.div
            key={screen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="min-h-screen"
        >
            {screen === 'char_select' && renderCharacterSelect()}
            {screen === 'menu' && renderMenu()}
            {screen === 'game' && renderGame()}
            {screen === 'result' && renderResult()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}