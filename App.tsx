import React, { useState, useEffect, useRef } from 'react';
import { Scene } from './types';
import StarsBackground from './components/StarsBackground';
import RainEffect from './components/RainEffect';
import { 
  Heart, 
  ChevronRight, 
  Sparkles, 
  Volume2,
  VolumeX,
  Send,
  ArrowDown,
  Mail,
  MapPin
} from 'lucide-react';

/**
 * ==========================================
 * 素材配置区域
 * ==========================================
 */
const ASSETS_CONFIG = {
  // 使用 jsDelivr CDN 加速你的 GitHub 资源 (更稳定，访问更快)
  bgMusic: "/oursong.mp3",
  
  // 雨声背景音
  rainSound: "/rain.mp3",
  
  // 旅行照片配置
  travelPhotos: [
    { name: '无锡', img: "/photo1.jpg" },
    { name: '丹东', img: "/photo2.jpg" },
    { name: '长白山', img: "/photo3.jpg" },
    { name: '吉林', img: "/photo4.jpg" },
    { name: '齐齐哈尔', img: "/photo5.jpg" },
    { name: '哈尔滨', img: "/photo6.jpg" },
    { name: '深圳', img: "/photo7.jpg" },
    { name: '丽江', img: "/photo8.jpg" },
    { name: '香格里拉', img: "/photo9.jpg" },
    { name: '大理', img: "/photo10.jpg" },
    { name: '昆明', img: "/photo11.jpg" },
  ]
};

const App: React.FC = () => {
  const [currentScene, setCurrentScene] = useState<Scene>(Scene.Intro);
  const [isHeartRaining, setIsHeartRaining] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [response, setResponse] = useState<string>(localStorage.getItem('boyfriend_response') || '');
  const [inputValue, setInputValue] = useState('');
  const [rainLinesVisible, setRainLinesVisible] = useState<number>(0);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  // Audio refs
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const rainSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentScene === Scene.TheRain) {
      setRainLinesVisible(0);
      const timer = setInterval(() => {
        setRainLinesVisible(prev => {
          if (prev < 8) return prev + 1;
          clearInterval(timer);
          return prev;
        });
      }, 2000);
      return () => clearInterval(timer);
    }
  }, [currentScene]);

  // Handle music logic when scene changes
  useEffect(() => {
    if (isPlaying) {
      if (bgMusicRef.current) {
        bgMusicRef.current.volume = currentScene === Scene.TheRain ? 0.3 : 0.7;
      }
      if (currentScene === Scene.TheRain) {
        rainSoundRef.current?.play().catch(() => {});
      } else {
        rainSoundRef.current?.pause();
      }
    }
  }, [currentScene, isPlaying]);

  const nextScene = () => {
    const scenes = Object.values(Scene);
    const currentIndex = scenes.indexOf(currentScene);
    if (currentIndex < scenes.length - 1) {
      setCurrentScene(scenes[currentIndex + 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const createHeartRain = () => {
    setIsHeartRaining(true);
    setTimeout(() => setIsHeartRaining(false), 3000);
  };

  // CRITICAL: Explicitly start audio on button click to satisfy browser requirements
  const handleStart = () => {
    setIsPlaying(true);
    if (bgMusicRef.current) {
      bgMusicRef.current.play().catch(e => console.error("Audio failed to play:", e));
    }
    createHeartRain();
    nextScene();
  };

  const toggleMute = () => {
    if (isPlaying) {
      bgMusicRef.current?.pause();
      rainSoundRef.current?.pause();
      setIsPlaying(false);
    } else {
      bgMusicRef.current?.play();
      if (currentScene === Scene.TheRain) {
        rainSoundRef.current?.play();
      }
      setIsPlaying(true);
    }
  };

  const handleSubmitResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setResponse(inputValue);
    localStorage.setItem('boyfriend_response', inputValue);
    setInputValue('');
  };

  const rainStory = [
    "2023年7月",
    "青马宣传片拍摄，鼎新楼前",
    "突然下雨。",
    "你把伞借给我和另一个女生\n自己淋雨",
    "那一刻我很惊奇——\n原来真的有人，会这样。",
    "所以我主动加了你的微信。",
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center transition-all duration-1000 overflow-hidden">
      <StarsBackground />

      {/* Audio Elements */}
      <audio 
        ref={bgMusicRef} 
        src={ASSETS_CONFIG.bgMusic} 
        loop 
        preload="auto"
        crossOrigin="anonymous"
      />
      <audio 
        ref={rainSoundRef} 
        src={ASSETS_CONFIG.rainSound} 
        loop 
        preload="auto"
        crossOrigin="anonymous"
      />
      
      {/* Audio Controls */}
      <div className="fixed top-6 right-6 z-50 flex items-center space-x-3 glass-capsule px-4 py-2 rounded-full">
        <span className="text-[10px] md:text-xs text-blue-100/70 tracking-widest font-light">
          {currentScene === Scene.TheRain ? '🌧️ 正在播放雨声' : isPlaying ? '🎵 毛不易 - 同行的我们' : '已静音'}
        </span>
        <button 
          onClick={toggleMute} 
          className={`text-white hover:text-blue-300 transition-colors ${isPlaying ? 'animate-pulse' : ''}`}
        >
          {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>

      <main className="relative z-10 w-full max-w-6xl px-6 py-12 md:py-24 flex flex-col items-center">
        
        {/* Intro */}
        {currentScene === Scene.Intro && (
          <div className="flex flex-col items-center text-center space-y-12 fade-up">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-8xl font-light tracking-wide text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                To My Favorite Boy
              </h1>
              <p className="text-blue-200/80 font-handwriting text-3xl md:text-4xl italic tracking-widest">
                致并肩同行的你
              </p>
            </div>
            <button 
              onClick={handleStart}
              className="group relative px-12 py-4 glass-capsule hover:scale-105 transition-all duration-500 rounded-full shadow-[0_0_30px_rgba(96,165,250,0.3)]"
            >
              <span className="relative z-10 text-xl flex items-center space-x-3 tracking-[0.2em] text-blue-50 font-light">
                <span>点击进入我们的世界</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform opacity-70" />
              </span>
            </button>
          </div>
        )}

        {/* Prologue */}
        {currentScene === Scene.Prologue && (
          <div className="flex flex-col items-center text-center space-y-16 fade-up max-w-xl">
            <div className="space-y-8">
              <p className="text-4xl md:text-5xl font-light text-blue-50/90 tracking-widest">2022年</p>
              <div className="flex items-center justify-center space-x-12">
                <div className="text-center group">
                  <span className="block text-4xl md:text-6xl font-bold text-blue-400 mb-2 drop-shadow-lg">金融</span>
                  <span className="text-[10px] text-blue-500/40 tracking-[0.5em] uppercase">Finance</span>
                </div>
                <span className="text-3xl text-blue-100/10 font-accent">&</span>
                <div className="text-center group">
                  <span className="block text-4xl md:text-6xl font-bold text-amber-200 mb-2 drop-shadow-lg">哲学</span>
                  <span className="text-[10px] text-amber-500/40 tracking-[0.5em] uppercase">Philosophy</span>
                </div>
              </div>
              <p className="text-xl md:text-2xl font-light tracking-[0.2em] text-slate-200">在吉林大学交汇。</p>
            </div>
            <p className="text-blue-300/30 text-sm italic font-light">我们本是平行线。</p>
            <button 
              onClick={nextScene}
              className="group flex flex-col items-center space-y-6 mt-12 hover:scale-110 transition-transform"
            >
              <span className="text-xl tracking-[0.3em] font-light text-blue-200 group-hover:text-white transition-colors border-b border-blue-500/20 pb-2">
                一场雨让我们相交
              </span>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center animate-bounce">
                <ArrowDown size={18} className="text-blue-300" />
              </div>
            </button>
          </div>
        )}

        {/* The Rain - Revised Narrative */}
        {currentScene === Scene.TheRain && (
          <div className="relative w-full max-w-3xl glass-card p-12 md:p-20 rounded-[48px] shadow-2xl fade-up overflow-hidden min-h-[600px] flex flex-col items-center justify-center">
            <RainEffect />
            <div className="relative z-10 space-y-12 text-center w-full">
              {rainStory.map((line, idx) => (
                <p 
                  key={idx} 
                  className={`transition-all duration-1000 whitespace-pre-wrap leading-relaxed ${idx < rainLinesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${idx === 2 || idx === 4 ? 'italic text-blue-300/60' : ''} ${idx >= 5 ? 'font-light' : 'text-xl'}`}
                >
                  {line}
                </p>
              ))}

              {rainLinesVisible >= rainStory.length && (
                <button 
                  onClick={nextScene}
                  className="mt-12 px-10 py-4 glass-capsule rounded-full text-blue-100 hover:bg-white/10 transition-all tracking-[0.3em] animate-pulse"
                >
                  故事从此开始
                </button>
              )}
            </div>
          </div>
        )}

        {/* Growth - Strictly 3 Columns */}
        {currentScene === Scene.Growth && (
          <div className="w-full space-y-16 fade-up max-w-[90rem]">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-6xl font-light tracking-[0.4em] text-white">并肩成长</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Me */}
              <div className="glass-card p-10 rounded-[40px] border-white/5 space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-light text-blue-300 tracking-[0.2em]">我</h3>
                  <div className="w-12 h-0.5 bg-blue-500/30 mx-auto mt-4" />
                </div>
                <div className="space-y-6 text-sm">
                  {[
                    { d: '2023.10', c: '进入校学生会校园文化部' },
                    { d: '2024.09', c: '调任联络培训部，任负责人' },
                    { d: '2024.10', c: '商管学院团委副书记' },
                    { d: '2025.03', c: '获得三星奖学金' },
                    { d: '2025.04', c: '雅思首考 7.5' },
                    { d: '2025.06', c: '当选吉大学生会主席团成员' },
                    { d: '2025.08', c: '确认 浙江大学 待录取' },
                    { d: '2025.10', c: '拿下欧睿咨询实习' },
                    { d: '2025.11', c: '获得小米奖学金' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <span className="text-blue-500/70 font-mono text-[10px] mt-1 shrink-0">{item.d}</span>
                      <span className="text-slate-300 font-light group-hover:text-blue-100 transition-colors">{item.c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Middle Column: Us (Diary style) */}
              <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[40px] border-amber-500/20 shadow-[0_0_60px_rgba(251,191,36,0.08)] space-y-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent" />
                <div className="text-center relative">
                  <h3 className="text-2xl font-bold text-amber-200 tracking-[0.3em]">共同日记</h3>
                  <div className="w-16 h-1 bg-amber-500/50 mx-auto mt-4 rounded-full" />
                </div>
                <div className="space-y-6 text-sm relative">
                  {[
                    { d: '2023.07', c: '青马借伞，缘分开启' },
                    { d: '2023.10', c: '第一次微信对话' },
                    { d: '2024.07', c: '同赴上交论坛，共赴井冈山' },
                    { d: '2024.11', c: '咖啡馆自习、吃饭、相互支持' },
                    { d: '2025.03.08', c: '正式确立恋爱关系' },
                    { d: '2025.06.08', c: '一起选上主席团' },
                    { d: '2025.09', c: '为保研奔忙，锁定研究生' },
                    { d: '2026.01', c: '飞往云南，奔赴山海' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-5 border-l border-amber-500/20 pl-4">
                      <span className="text-amber-500 font-mono font-bold text-[10px] mt-1">{item.d}</span>
                      <span className="text-white font-medium leading-relaxed">{item.c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: You */}
              <div className="glass-card p-10 rounded-[40px] border-white/5 space-y-8">
                <div className="text-center">
                  <h3 className="text-xl font-light text-blue-300 tracking-[0.2em]">你</h3>
                  <div className="w-12 h-0.5 bg-blue-500/30 mx-auto mt-4" />
                </div>
                <div className="space-y-6 text-sm text-right">
                  {[
                    { d: '2024.09', c: '哲学学院团委副书记' },
                    { d: '2024.09', c: '任校园文化部负责人' },
                    { d: '2024.12', c: '获得小米奖学金' },
                    { d: '2025.04', c: '入选全国青马工程' },
                    { d: '2025.06', c: '当选吉大学生会主席团成员' },
                    { d: '2025.07', c: '参加全国学联二十八大' },
                    { d: '2025.08', c: '确认 中国人民大学 待录取' },
                    { d: '2025.10', c: '荣获宝钢奖学金' },
                    { d: '2026.01', c: '当选吉大十佳大学生' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 justify-end group">
                      <span className="text-slate-300 font-light group-hover:text-blue-100 transition-colors">{item.c}</span>
                      <span className="text-blue-500/70 font-mono text-[10px] mt-1 shrink-0">{item.d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <button onClick={nextScene} className="mx-auto block group p-6">
               <div className="flex flex-col items-center gap-4">
                  <span className="text-blue-200/50 text-[10px] tracking-[0.5em] group-hover:text-white transition-colors">VALENTINE'S STORY</span>
                  <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500/50 to-transparent animate-pulse" />
               </div>
            </button>
          </div>
        )}

        {/* Confirmation */}
        {currentScene === Scene.Confirmation && (
          <div className="text-center space-y-12 fade-up max-w-2xl px-4">
            <h2 className="text-6xl md:text-8xl font-light text-amber-200 tracking-widest drop-shadow-[0_0_15px_rgba(251,191,36,0.2)]">03.08</h2>
            <div className="space-y-8 text-xl leading-relaxed">
              <p className="text-blue-400 font-accent text-3xl tracking-widest">A Choice of Soul.</p>
              <div className="glass-card p-12 rounded-[50px] italic text-blue-50 relative border-amber-500/20">
                “这是女性独立自强的节日，是以独立之人格、以坚定之态度做出你的选择。”
              </div>
              <p className="text-slate-400 font-light tracking-wide text-sm md:text-base">
                所以这一天
              </p>
            </div>
            <p className="text-3xl md:text-4xl font-bold tracking-[0.4em] text-white pt-16">我们成为彼此的力量</p>
            <button onClick={nextScene} className="mt-16 px-16 py-5 glass-capsule rounded-full text-amber-200 tracking-[0.4em] text-xs hover:bg-white/10 transition-all font-bold">
              那个滚烫的夏天
            </button>
          </div>
        )}

        {/* Summer - Parallel University Lists */}
        {currentScene === Scene.Summer && (
          <div className="w-full max-w-5xl fade-up space-y-16">
             <div className="text-center space-y-4">
                <h2 className="text-5xl font-light tracking-[0.3em]">保研之夏</h2>
                <p className="text-blue-400/60 font-light tracking-widest uppercase">跨越山海，顶峰相见</p>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-10 border-l border-blue-500/20 pl-10 relative">
                  <h4 className="text-blue-400 tracking-[0.3em] text-[10px] font-bold mb-6 uppercase">My Summer</h4>
                  {[
                    { city: '厦门', camp: '厦门大学夏令营' },
                    { city: '无锡', camp: '短暂游玩' },
                    { city: '深圳', camp: '北京大学夏令营' },
                    { city: '苏州', camp: '中国人民大学预推免' },
                    { city: '上海', camp: '上海财经大学预推免' },
                    { city: '天津', camp: '南开大学预推免' },
                    { city: '武汉', camp: '武汉大学预推免' },
                    { city: '上海', camp: '复旦大学预推免' },
                    { city: '海宁', camp: '浙江大学预推免' },
                  ].map((item, idx) => (
                    <div key={idx} className="relative group">
                      <p className="text-[10px] text-blue-500/60 font-mono mb-1">{item.city}</p>
                      <p className="text-lg font-light text-slate-100 group-hover:text-blue-300 transition-colors">{item.camp}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-10 border-l border-amber-500/20 pl-10 relative">
                  <h4 className="text-amber-400 tracking-[0.3em] text-[10px] font-bold mb-6 uppercase">Your Summer</h4>
                  {[
                    { city: '上海', camp: '上海交通大学夏令营' },
                    { city: '无锡', camp: '短暂游玩' },
                    { city: '杭州', camp: '浙江大学夏令营' },
                    { city: '北京', camp: '中国人民大学预推免' },
                    { city: '上海', camp: '陪我参加复旦预推免' },
                    { city: '上海', camp: '陪我参加浙大预推免' },
                  ].map((item, idx) => (
                    <div key={idx} className="relative group">
                      <p className="text-[10px] text-amber-500/60 font-mono mb-1">{item.city}</p>
                      <p className="text-lg font-light text-slate-100 group-hover:text-amber-300 transition-colors">{item.camp}</p>
                    </div>
                  ))}
                </div>
             </div>

             <div className="glass-card p-16 rounded-[60px] text-center space-y-12 relative border-amber-500/10 mt-24">
                <p className="text-3xl font-light text-amber-100 tracking-[0.2em]">09.25 · 14:00 同时接受待录取</p>
                <div className="flex justify-around items-center gap-16 relative z-10">
                   <div className="space-y-4">
                      <p className="text-xs text-blue-400 tracking-widest font-bold">Zhejiang University</p>
                      <p className="text-6xl font-bold tracking-[0.3em] text-white">浙大</p>
                   </div>
                   <Sparkles className="text-amber-300 animate-pulse" size={48} />
                   <div className="space-y-4">
                      <p className="text-xs text-amber-400 tracking-widest font-bold">Renmin University</p>
                      <p className="text-6xl font-bold tracking-[0.3em] text-white">人大</p>
                   </div>
                </div>
                <button onClick={nextScene} className="px-14 py-4 glass-capsule rounded-full tracking-[0.4em] font-bold text-blue-100">
                  EXPLORE THE WORLD
                </button>
             </div>
          </div>
        )}

        {/* Mountains - Photo Wall */}
        {currentScene === Scene.Mountains && (
          <div className="w-full fade-up space-y-24">
            <div className="text-center space-y-8">
              <h2 className="text-5xl font-light tracking-[0.4em]">一起走过的山海</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
               {ASSETS_CONFIG.travelPhotos.map((place, i) => (
                 <div key={i} className="aspect-[4/3] glass-card rounded-[32px] overflow-hidden group relative border-white/5 shadow-2xl">
                    <img 
                      src={place.img} 
                      alt={place.name} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                       <p className="text-white text-xs tracking-widest flex items-center gap-2">
                         <MapPin size={12} className="text-blue-400" />
                         {place.name}
                       </p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="text-center space-y-12 max-w-3xl mx-auto">
              <div className="space-y-6">
                <p className="text-xl md:text-2xl font-light tracking-wide leading-relaxed text-blue-50/90 animate-fade-in">
                  最好的风景，是身边的人
                </p>
                <div className="h-[2px] w-24 bg-blue-500/30 mx-auto" />
                <p className="text-amber-200 font-handwriting text-4xl md:text-5xl tracking-widest leading-loose">
                  还有好多地方，想和你一起探索
                </p>
              </div>
              <button 
                onClick={nextScene} 
                className="mt-16 px-16 py-6 bg-white text-slate-950 rounded-full font-bold tracking-[0.5em] text-xs hover:bg-blue-50 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]"
              >
                打开我的爱
              </button>
            </div>
          </div>
        )}

        {/* Final Letter - Envelope Animation */}
        {currentScene === Scene.Letter && (
          <div className="w-full max-w-4xl flex flex-col items-center">
            {!isLetterOpen ? (
              <div 
                onClick={() => setIsLetterOpen(true)}
                className="group cursor-pointer relative w-full max-w-md aspect-[1.5/1] bg-[#f8f5f0] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.4)] p-8 flex flex-col justify-center items-center gap-6 hover:scale-105 transition-transform duration-700"
              >
                <div className="absolute inset-0 border-8 border-double border-stone-200 m-4 pointer-events-none" />
                <Mail size={64} className="text-stone-300 group-hover:text-blue-500 transition-colors duration-700" />
                <p className="text-stone-400 tracking-[0.5em] font-light text-sm">CLICK TO OPEN</p>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20">
                  <Heart size={24} className="text-red-500 animate-pulse fill-current" />
                </div>
              </div>
            ) : (
              <div className="w-full max-w-3xl fade-up px-4 animate-[slideIn_1.5s_ease-out]">
                 <div className="bg-[#fcfaf7] text-slate-800 p-12 md:p-20 rounded-[8px] shadow-[0_30px_100px_rgba(0,0,0,0.6)] relative border-stone-200">
                    <h3 className="font-handwriting text-4xl md:text-5xl mb-8 text-slate-900">To 我的张小猪:</h3>
                    
                    <div className="font-handwriting leading-relaxed space-y-6 text-2xl md:text-3xl text-slate-700">
                       <p>金融追求最优解，哲学追问终极意义。</p>
                       <p>而你，是我所有选择和假设里不变的常量。</p>
                       <p>Happy Valentine’s Day.</p>
                       <p>但比节日更重要的是——
                       我很庆幸，这条向上的路，是和你一起走的。</p>
                       <p>未来见。</p>
                    </div>

                    <div className="mt-12 text-right">
                       <p className="font-handwriting text-4xl text-slate-900">From 你的小月亮</p>
                    </div>

                    <div className="mt-16 pt-8 border-t border-stone-100">
                       {response ? (
                         <div className="space-y-4">
                            <p className="text-slate-400 text-[10px] tracking-widest uppercase font-bold">YOUR RESPONSE</p>
                            <p className="font-handwriting text-3xl text-blue-700 italic">{response}</p>
                         </div>
                       ) : (
                         <form onSubmit={handleSubmitResponse} className="space-y-6">
                            <p className="text-stone-400 text-[10px] tracking-widest uppercase font-bold italic">写下你的回应...</p>
                            <div className="flex items-end gap-4">
                              <input 
                                type="text" 
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="此刻你想说什么..."
                                className="flex-1 bg-transparent border-b border-stone-200 font-handwriting text-2xl focus:outline-none focus:border-blue-500 transition-all px-1 py-2 text-slate-900"
                              />
                              <button type="submit" className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg">
                                <Send size={20} />
                              </button>
                            </div>
                         </form>
                       )}
                    </div>
                 </div>
                 
                 <div className="text-center mt-28 space-y-6 opacity-40">
                    <Heart className="mx-auto text-red-500 fill-current animate-pulse" size={32} />
                    <div className="space-y-1">
                       <p className="text-[10px] tracking-[0.8em] uppercase font-bold text-blue-100">致并肩同行的你</p>
                       <p className="text-[10px] tracking-[0.4em] text-blue-200/60">VALENTINE'S DAY · 2026</p>
                    </div>
                 </div>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Heart Rain Effect */}
      {isHeartRaining && (
        <div className="fixed inset-0 pointer-events-none z-[60]">
          {Array.from({ length: 45 }).map((_, i) => (
            <div
              key={i}
              className="heart absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-40px`,
                animationDuration: `${Math.random() * 2 + 4}s`,
                animationDelay: `${Math.random() * 1.5}s`,
              }}
            >
              <Heart className="text-red-400 fill-current opacity-30" size={Math.random() * 25 + 15} />
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateY(100px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default App;