
import React, { useState, useEffect } from 'react';
import { Icons } from './constants';
import FloatingHearts from './components/FloatingHearts';
import { View } from './types';

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const APPLE_EMOJI_URLS = {
  redHeart: 'https://em-content.zobj.net/source/apple/354/red-heart_2764-fe0f.png',
  whiteHeart: 'https://em-content.zobj.net/source/apple/354/white-heart_1f90d.png',
  sparkles: 'https://em-content.zobj.net/source/apple/354/sparkles_2728.png',
  ring: 'https://em-content.zobj.net/source/apple/354/ring_1f48d.png',
  house: 'https://em-content.zobj.net/source/apple/354/house_1f3e0.png',
  loveLetter: 'https://em-content.zobj.net/source/apple/354/love-letter_1f48c.png',
  crown: 'https://em-content.zobj.net/source/apple/354/crown_1f451.png',
  videoCamera: 'https://em-content.zobj.net/source/apple/354/movie-camera_1f3a5.png',
  filmFrames: 'https://em-content.zobj.net/source/apple/354/film-frames_1f39e-fe0f.png'
};

const AppleEmoji = ({ url, className = "w-6 h-6 inline-block mx-1 align-middle" }: { url: string; className?: string }) => (
  <img src={url} alt="emoji" className={className} />
);

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // التاريخ المحدد: 7/2/2026
  const startDate = new Date(2026, 1, 7, 0, 0, 0);

  useEffect(() => {
    const authStatus = localStorage.getItem('soulmate_auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }

    const calculateTime = () => {
      const now = new Date();
      // حساب الفرق المطلق بين الوقت الحالي والتاريخ المستهدف
      const diff = Math.abs(now.getTime() - startDate.getTime());
      
      setTimeElapsed({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === '11/9/2008') {
      setIsAuthenticated(true);
      localStorage.setItem('soulmate_auth', 'true');
      setLoginError(false);
    } else {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#fff5f5] relative overflow-hidden" dir="rtl">
        <FloatingHearts />
        <div className="max-w-md w-full bg-white/80 backdrop-blur-lg p-10 rounded-[40px] shadow-2xl border-4 border-white relative z-10 text-center">
          <div className="mb-8 flex flex-col items-center">
            <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mb-4 text-4xl animate-bounce">
              <img src="https://em-content.zobj.net/source/apple/354/wrapped-gift_1f381.png" className="w-16" alt="gift" />
            </div>
            <h1 className="text-3xl font-romantic text-gray-800 mb-2 font-bold">عالمنا الخاص</h1>
            <p className="text-gray-500">ادخلي كلمة السر لفتح الصندوق</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="اكتبي التاريخ هنا"
              className={`w-full p-5 rounded-3xl border-2 text-center text-xl outline-none transition-all ${
                loginError ? 'border-red-400 bg-red-50 animate-shake' : 'border-pink-100 focus:border-pink-500'
              }`}
              autoFocus
            />
            <button type="submit" className="w-full py-5 rounded-3xl bg-pink-500 text-white font-bold text-xl hover:bg-pink-600 shadow-lg active:scale-95 transition-all">
              افتحي قلبي <AppleEmoji url={APPLE_EMOJI_URLS.redHeart} className="w-6 h-6 inline-block mr-2" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  const CounterBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-white/60 backdrop-blur-sm p-4 rounded-3xl border border-pink-100 shadow-sm min-w-[80px] md:min-w-[120px]">
      <span className="text-3xl md:text-5xl font-bold text-pink-600 tabular-nums">{value.toLocaleString('en-US')}</span>
      <span className="text-sm md:text-lg text-gray-600 font-romantic font-bold mt-1">{label}</span>
    </div>
  );

  const videoIds = [
    'P8XlgaGL1eo',
    'gqFr5AU3bc4',
    't5RbVeTvdkg'
  ];

  const isFuture = new Date().getTime() < startDate.getTime();

  return (
    <div className="min-h-screen relative text-right flex flex-col bg-[#fff5f5]" dir="rtl">
      <FloatingHearts />
      
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-pink-50 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <AppleEmoji url={APPLE_EMOJI_URLS.ring} className="w-7 h-7" />
          <span className="text-xl font-romantic font-bold text-pink-600">حكاية حبنا</span>
        </div>
        <button onClick={() => { localStorage.removeItem('soulmate_auth'); setIsAuthenticated(false); }} className="text-gray-400 text-sm">خروج</button>
      </header>

      <main className="flex-grow pt-24 pb-40 px-4 max-w-5xl mx-auto w-full relative z-10">
        
        {currentView === 'home' && (
          <div className="flex flex-col items-center space-y-12 animate-fadeIn">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse border-4 border-pink-200 shadow-[0_0_30px_rgba(255,182,193,0.5)] overflow-hidden">
                <span className="text-8xl md:text-[10rem] font-romantic text-pink-500 select-none drop-shadow-md">N</span>
              </div>
              <div className="absolute -top-4 -right-4 bg-white p-2 rounded-full shadow-lg border border-pink-100 animate-bounce">
                <AppleEmoji url={APPLE_EMOJI_URLS.crown} className="w-6 h-6" />
              </div>
            </div>
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-6xl font-romantic text-gray-800 font-bold">
                {isFuture ? 'باقي على حلمنا' : 'عمر حبنا'}
              </h1>
              <p className="text-xl md:text-2xl text-pink-500 font-handwriting">
                بدأنا في 7/2/2026
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full px-4">
              <CounterBox value={timeElapsed.days} label="يوم" />
              <CounterBox value={timeElapsed.hours} label="ساعة" />
              <CounterBox value={timeElapsed.minutes} label="دقيقة" />
              <CounterBox value={timeElapsed.seconds} label="ثانية" />
            </div>
          </div>
        )}

        {currentView === 'message' && (
          <div className="animate-fadeIn">
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="h-px bg-pink-200 flex-grow"></div>
              <h2 className="text-3xl font-romantic text-pink-600 font-bold px-4">رسالة من قلبي</h2>
              <div className="h-px bg-pink-200 flex-grow"></div>
            </div>
            <div className="bg-white/90 backdrop-blur-xl p-8 md:p-12 rounded-[50px] border-2 border-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-50 rounded-bl-full opacity-40"></div>
              <div className="text-xl md:text-2xl text-gray-700 leading-[2] text-center font-romantic whitespace-pre-line">
                <p className="mb-6">
                  بصي بقا انا بحبكك اويي وبحبك أكثر من نفسي وبعشقك حرفيا والمسدج طويل عريض مش هيوصف ربع حبي ليكي وربنا ميحرمنيش منك ابدا ينور عيوني وانتي بجد اقرب ليا من نفسي وبجد بتمني تفضلي معايا طول العمر ومبتبعديش عني ابدا يحته مني وبجد بحبك اويي اويي اويي 
                  <AppleEmoji url={APPLE_EMOJI_URLS.whiteHeart} />
                </p>
                
                <p className="mb-6">
                  بجد حابب اقولك اني بجد يبختي بيكي والله لانك قموره وحنينه و قلب ابيض وبتخافي عليا اكثر من نفسي بجد وعلي كل حاجه بتعمليها مع ايا حبك بيزيد جوايا وبفضل قاعد أفكر فيكي و اسرح فيكي بالساعات والله ده غير اني بحلم بيكي كل يوم و بحبك اوي ينور عيني بعشقك يقلبي وبجد بتمني تكوني من نصيبي 
                  <AppleEmoji url={APPLE_EMOJI_URLS.sparkles} />
                </p>
                
                <p>
                  بصي بقا عوزك تعرفي انك حاجة اساسية في حياتي اليوم مينفعش يعدى الابيكيي بقيتي كل حياتي بحب كل حاجة معاكي متسالنيش إزاى زي ضحكتك وانا بكلمك زى فرحتي لم بلاقي مسدج منك وزى لهفتي عليكي وانتي ف المدرسه والدروس.. حياتي ملهاش معني الا بيكي يم العيال 
                  <AppleEmoji url={APPLE_EMOJI_URLS.redHeart} />
                </p>
              </div>
            </div>
          </div>
        )}

        {currentView === 'videos' && (
          <div className="animate-fadeIn">
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="h-px bg-pink-200 flex-grow"></div>
              <h2 className="text-3xl font-romantic text-pink-600 font-bold px-4 flex items-center gap-2">
                فيديوهاتنا <AppleEmoji url={APPLE_EMOJI_URLS.filmFrames} className="w-8 h-8" />
              </h2>
              <div className="h-px bg-pink-200 flex-grow"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
              {videoIds.map((id, index) => (
                <div key={index} className="w-full max-w-[350px] aspect-[9/16] bg-white rounded-[40px] shadow-2xl overflow-hidden border-4 border-white relative group">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${id}`}
                    title={`YouTube Shorts Video ${index + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-white/80 backdrop-blur-xl border-2 border-white/50 px-6 py-4 rounded-[30px] shadow-[0_15px_40px_rgba(255,182,193,0.4)] flex items-center gap-8 md:gap-16">
        <button onClick={() => setCurrentView('home')} className={`flex flex-col items-center transition-all ${currentView === 'home' ? 'text-pink-600 scale-110' : 'text-gray-400 hover:text-pink-300'}`}>
          <AppleEmoji url={APPLE_EMOJI_URLS.house} className="w-7 h-7 mb-1" />
          <span className="text-[10px] md:text-xs font-bold">الرئيسية</span>
        </button>
        <button onClick={() => setCurrentView('videos')} className={`flex flex-col items-center transition-all ${currentView === 'videos' ? 'text-pink-600 scale-110' : 'text-gray-400 hover:text-pink-300'}`}>
          <AppleEmoji url={APPLE_EMOJI_URLS.videoCamera} className="w-7 h-7 mb-1" />
          <span className="text-[10px] md:text-xs font-bold">فيديو</span>
        </button>
        <button onClick={() => setCurrentView('message')} className={`flex flex-col items-center transition-all ${currentView === 'message' ? 'text-pink-600 scale-110' : 'text-gray-400 hover:text-pink-300'}`}>
          <AppleEmoji url={APPLE_EMOJI_URLS.loveLetter} className="w-7 h-7 mb-1" />
          <span className="text-[10px] md:text-xs font-bold">رسالتي</span>
        </button>
      </nav>
      
      <footer className="pb-32 pt-10 text-center text-pink-300 font-handwriting text-xl flex items-center justify-center gap-2">
        <span>بكل حب.. لآخر العمر</span>
        <AppleEmoji url={APPLE_EMOJI_URLS.redHeart} className="w-6 h-6" />
      </footer>
    </div>
  );
};

export default App;
