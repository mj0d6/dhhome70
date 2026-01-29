
import React, { useState, useEffect, useRef } from 'react';
import { 
  Copy, 
  CheckCircle, 
  CreditCard, 
  Zap, 
  Lock, 
  Calendar, 
  User, 
  Hash, 
  Wallet, 
  Smartphone, 
  Plus, 
  ShieldAlert, 
  X,
  Play,
  Pause,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ArrowUpRight,
  Heart,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

const VoiceAssistant: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrl = "https://i.top4top.io/m_3681tzhkw1.m4a";

  useEffect(() => {
    audioRef.current = new Audio(audioUrl);
    audioRef.current.onended = () => setIsPlaying(false);
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
      setIsPlaying(true);
    }
  };

  return (
    <div className="container mx-auto px-4 my-6">
      <div className="max-w-[320px] mx-auto relative group">
        <div className={`absolute -inset-1 pride-gradient rounded-3xl blur opacity-20 transition-opacity ${isPlaying ? 'opacity-40' : ''}`}></div>
        <div className="relative bg-white rounded-3xl p-3 sm:p-4 border border-slate-100 shadow-xl flex items-center justify-between gap-3 sm:gap-4">
          <div className="w-10 h-10 rounded-2xl pride-gradient p-0.5 shrink-0">
            <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center">
               {isPlaying ? <div className="flex gap-0.5 items-end h-3">
                 {[1,2,3,4].map(i => <div key={i} className="w-0.5 pride-gradient animate-bounce" style={{height: '80%', animationDelay: `${i*0.1}s`}} />)}
               </div> : <HeartHandshake size={18} className="pride-text" />}
            </div>
          </div>
          <div className="flex-1 text-right overflow-hidden">
            <h3 className="text-slate-900 font-black text-[10px] sm:text-[11px] leading-tight">اضغط هنا يادحومي لاستماع الرسالة الصوتية</h3>
            <p className="text-slate-400 text-[9px] font-bold mt-0.5">المرسلة لك من <span className="pride-text">برهومي</span></p>
          </div>
          <button 
            onClick={togglePlay}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center transition-all shadow-sm shrink-0 ${isPlaying ? 'bg-red-500 text-white' : 'bg-slate-50 text-slate-700'}`}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} className="mr-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

const PrideSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const slides = [
    { url: "https://j.top4top.io/p_36812y66x1.jpg", title: "طريق الفخر والمرجله وما كل رجال يسوقه", desc: "خطوات ثابتة نحو مستقبل ملون" },
    { url: "https://i.top4top.io/p_3681e0qaw1.jpg", title: "راية الحب", desc: "نرفعها عالياً في كل مكان" },
    { url: "https://h.top4top.io/p_36814mcsm1.jpg", title: "علاقة نقية", desc: "نبض واحد يجمعنا للأبد" },
    { url: "https://f.top4top.io/p_3681p6p8h1.jpg", title: "قوة التعبير", desc: "كن كما أنت، وبفخر دائم" },
    { url: "https://f.top4top.io/p_3681noynz1.jpg", title: "حرية مطلقة وخشمك ياسنايدي", desc: "نحلق معاً في سماء الإبداع" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="container mx-auto px-4 mb-12">
      <div className="max-w-[500px] mx-auto">
        <div className="flex items-center justify-center mb-4">
           <div className="flex gap-1">
             {slides.map((_, i) => (
               <div key={i} className={`h-1 rounded-full transition-all duration-500 ${current === i ? 'w-6 pride-gradient' : 'w-2 bg-slate-200'}`}></div>
             ))}
           </div>
        </div>
        
        <div className="relative aspect-[4/5] sm:aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-100 group border-4 border-white">
          {slides.map((slide, index) => (
            <div 
              key={index} 
              className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}
            >
              <img src={slide.url} className="w-full h-full object-cover animate-ken-burns" alt={slide.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                <span className="pride-gradient text-[10px] font-black px-3 py-1 rounded-full w-fit mb-2 shadow-lg">PRIDE MOMENT</span>
                <h3 className="text-2xl font-black mb-1">{slide.title}</h3>
                <p className="text-xs font-bold text-slate-300">{slide.desc}</p>
              </div>
            </div>
          ))}

          {/* Controls */}
          <button 
            onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(59);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const userImage = "https://e.top4top.io/p_3681qzmce1.jpg";

  useEffect(() => {
    let timer: any;
    if (isModalOpen) {
      setTimeLeft(59);
      timer = setInterval(() => setTimeLeft(p => p > 0 ? p - 1 : 0), 1000);
    }
    return () => {
      clearInterval(timer);
      if (!isModalOpen) setCopiedField(null);
    };
  }, [isModalOpen]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Tajawal'] antialiased text-right pb-10 overflow-x-hidden flex flex-col" dir="rtl">
      
      <header className="container mx-auto px-4 pt-8 pb-4 sm:pt-10 sm:pb-6 text-center bg-white/40 backdrop-blur-md sticky top-0 z-50 border-b border-white/20">
        <div className="inline-flex items-center gap-1.5 pride-gradient rounded-full text-white text-[8px] sm:text-[9px] font-black mb-3 shadow-sm px-3 py-1">
          <span className="flex items-center gap-1"><Sparkles size={10} /> VIP ACCESS</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black mb-1 leading-tight">
          بطاقة تاجر رجل أعمال
        </h1>
        <p className="text-slate-500 font-bold text-[9px] sm:text-[10px] max-w-[240px] sm:max-w-[260px] mx-auto leading-relaxed">
          <span className="pride-text">عربون صداقة وبداية علاقة مثلـيّـه صادقه</span>
        </p>
      </header>

      <div className="flex-1">
        <VoiceAssistant />

        {/* Card Section */}
        <section className="container mx-auto px-6 mb-10">
          <div className="max-w-[300px] mx-auto relative group">
            <div className="absolute inset-0 rounded-[2rem] opacity-30 blur-2xl pride-gradient scale-110"></div>
            <div className="relative w-full aspect-[1.58/1] rounded-[2rem] overflow-hidden bg-white shadow-2xl transition-transform duration-500 hover:scale-[1.02]" onClick={() => setIsModalOpen(true)}>
              <img src={userImage} className="absolute inset-0 w-full h-full object-contain" alt="Pride Card" />
            </div>
            <div className="absolute -top-3 -right-3 pride-gradient text-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl font-black text-[8px] sm:text-[9px] shadow-lg flex items-center gap-1 z-10">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
              بطاقة نشطة
            </div>
          </div>
        </section>

        {/* PRIDE SLIDER */}
        <PrideSlider />

        {/* Action Buttons */}
        <div className="container mx-auto px-6 mb-12 flex flex-col items-center gap-4">
          <button onClick={() => setIsModalOpen(true)} className="w-full max-w-[320px] pride-gradient p-[3px] rounded-3xl shadow-xl active:scale-95 transition-all">
            <div className="bg-white rounded-[21px] py-4 px-6 flex items-center justify-between">
              <span className="font-black pride-text text-[14px]">عرض بيانات البطاقة</span>
              <div className="p-2 rounded-xl bg-slate-50 text-slate-300">
                 <Lock size={16} />
              </div>
            </div>
          </button>
          <div className="flex items-center justify-center gap-2 text-slate-400 font-bold text-[10px] bg-white px-6 py-3 rounded-full border border-slate-100 shadow-sm">
            <Smartphone size={14} className="text-blue-500" /> أضفها لمحفظة Apple بلمسة واحدة
          </div>
        </div>

        {/* Luxury Balance Section */}
        <section className="container mx-auto px-6 mb-10">
          <div className="max-w-[340px] mx-auto relative group">
            <div className="absolute -inset-1 pride-gradient rounded-[2.5rem] blur-xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <div className="relative bg-white/80 backdrop-blur-xl border border-white rounded-[2.2rem] p-6 shadow-2xl overflow-hidden transition-all duration-500 hover:translate-y-[-2px]">
              <div className="absolute top-0 left-0 w-full h-[3px] pride-gradient opacity-60"></div>
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 pride-gradient rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-12">
                      <Wallet size={24} />
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-0.5">الرصيد المتاح</p>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={12} className="text-blue-500" />
                        <span className="text-[9px] text-blue-500 font-bold">حساب مؤمن كلياً</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-green-50 text-green-600 px-2 py-1 rounded-xl text-[10px] font-black border border-green-100">
                    <ArrowUpRight size={10} /> 4.2%
                  </div>
                </div>
                <div className="text-right mt-1">
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight flex items-baseline justify-end gap-2">
                    <span className="text-base pride-text font-black order-last">ريال</span>
                    <span className="tabular-nums">62,374.27</span>
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="container mx-auto px-6 py-10 border-t border-slate-100 mt-6 text-center">
        <div className="pride-text font-black text-xs tracking-[0.3em] mb-4 italic animate-pulse">SIGNATURE PRIDE</div>
        <p className="text-[10px] text-slate-400 font-bold leading-relaxed max-w-[220px] mx-auto mb-8 uppercase tracking-widest">فخامة تنتمي لكل أطياف الحب.</p>
        <p className="text-[9px] text-slate-300 font-bold italic">© {new Date().getFullYear()} صالح السفياني. صُمم بكل فخر لدحومي.</p>
      </footer>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-[340px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500 max-h-[90vh] flex flex-col">
            <div className="p-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <div className="text-right">
                <h3 className="font-black text-base text-slate-900 flex items-center gap-1.5">بيانات البطاقة <ShieldAlert size={16} className="text-red-500" /></h3>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">تشفير نشط الآن</p>
              </div>
              <div className="px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-1.5">
                <span className="text-[10px] font-black text-slate-400">ثانية</span>
                <span className="text-base font-black pride-text tabular-nums">{timeLeft}</span>
              </div>
            </div>
            
            <div className="p-5 space-y-3 overflow-y-auto flex-1">
              <div onClick={() => copyToClipboard("4439 2600 6454 4060", "number")} className={`p-4 rounded-2xl transition-all duration-300 cursor-pointer border-2 relative overflow-hidden group ${copiedField === 'number' ? 'border-green-500 bg-green-50' : 'border-slate-50 bg-slate-50 hover:border-blue-100'}`}>
                 <div className="flex items-center justify-between relative z-10">
                   <div className="flex items-center gap-3 text-right">
                     <div className={`p-2.5 rounded-xl shadow-sm transition-colors ${copiedField === 'number' ? 'bg-green-500 text-white' : 'bg-white text-slate-400'}`}>
                        <span className="font-mono text-xs">#</span>
                     </div>
                     <div>
                       <span className="block text-[8px] font-black text-slate-400 uppercase mb-0.5">رقم البطاقة</span>
                       <span className="block text-sm font-black text-slate-900 font-mono">4439 2600 6454 4060</span>
                     </div>
                   </div>
                   {copiedField === 'number' ? <CheckCircle size={18} className="text-green-500" /> : <Copy size={16} className="text-slate-200 group-hover:text-slate-400" />}
                 </div>
              </div>

              <div onClick={() => copyToClipboard("dhoome7700", "name")} className={`p-4 rounded-2xl transition-all duration-300 cursor-pointer border-2 group ${copiedField === 'name' ? 'border-green-500 bg-green-50' : 'border-slate-50 bg-slate-50 hover:border-blue-100'}`}>
                 <div className="flex items-center justify-between text-right">
                   <div className="flex items-center gap-3">
                     <div className={`p-2.5 rounded-xl shadow-sm transition-colors ${copiedField === 'name' ? 'bg-green-500 text-white' : 'bg-white text-slate-400'}`}>
                       <User size={16} />
                     </div>
                     <div>
                       <span className="block text-[8px] font-black text-slate-400 uppercase mb-0.5">صاحب الحساب</span>
                       <span className="block text-sm font-black text-slate-900">dhoome7700</span>
                     </div>
                   </div>
                   {copiedField === 'name' ? <CheckCircle size={18} className="text-green-500" /> : <Copy size={16} className="text-slate-200" />}
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <div onClick={() => copyToClipboard("01/29", "expiry")} className={`p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer group ${copiedField === 'expiry' ? 'border-green-500 bg-green-50' : 'border-slate-50 bg-slate-50 hover:border-blue-100'}`}>
                    <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">صلاحية</span>
                    <span className="block text-base font-black text-slate-900 text-right">01 / 29</span>
                 </div>
                 <div onClick={() => copyToClipboard("547", "cvv")} className={`p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer group ${copiedField === 'cvv' ? 'border-green-500 bg-green-50' : 'border-slate-50 bg-slate-50 hover:border-blue-100'}`} >
                    <span className="block text-[8px] font-black text-slate-400 uppercase mb-1 text-right">رمز الأمان</span>
                    <span className="block text-base font-black text-slate-900 text-right">547</span>
                 </div>
              </div>
            </div>
            
            <div className="p-5 bg-slate-50/50 border-t border-slate-100">
              <button onClick={() => setIsModalOpen(false)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-lg">
                <X size={16} /> إغلاق البيانات
              </button>
            </div>

            <div className="h-1.5 w-full bg-slate-100">
               <div className="h-full pride-gradient transition-all duration-1000 ease-linear" style={{ width: `${(timeLeft/59)*100}%` }}></div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        ::-webkit-scrollbar { display: none; }
        body { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes ken-burns {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.1) translate(-1%, -1%); }
          100% { transform: scale(1) translate(0, 0); }
        }

        .animate-ken-burns {
          animation: ken-burns 12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
