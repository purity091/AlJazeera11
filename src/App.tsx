import React, { useState, useRef } from 'react';
import { NewsCard } from './components/NewsCard';
import { CardState } from './types';
import { generateNewsContent } from './services/geminiService';
import './styles/global.css';
import {
  Download,
  Image as ImageIcon,
  Type as TypeIcon,
  Wand2,
  RotateCcw,
  Loader2,
  Trash2,
  Plus,
  ShieldCheck,
  Globe,
  Layout,
  Palette,
  FileCode,
  X
} from 'lucide-react';
import * as htmlToImage from 'html-to-image';

const INITIAL_STATE: CardState = {
  headline: 'مستقبل الذكاء الاصطناعي في الصحافة العربية',
  category: 'تكنولوجيا الإعلام',
  body: 'بدأت المؤسسات الإعلامية الكبرى في تبني تقنيات التوليد الآلي للمحتوى لتعزيز سرعة تغطية الأخبار العاجلة وتحليل البيانات الضخمة.',
  image: 'https://images.unsplash.com/photo-1585829365234-75051996238b?auto=format&fit=crop&q=80&w=800',
  footer: 'ALJAZEERA.NET',
  logo: '',
  showBulletPoints: true,
  bulletPoints: [
    'زيادة كفاءة غرف الأخبار بنسبة 40%',
    'تحديات أخلاقية مرتبطة بدقة المعلومات',
    'توقعات بنمو سوق إعلام الذكاء الاصطناعي'
  ],
  // Styles
  primaryColor: '#005CA9',
  accentColor: '#0090D0',
  headlineSize: 26,
  bodySize: 17,
  cardBg: '#ffffff',
  overlayOpacity: 0.1,
  customCss: ''
};

// Predefined logos
const PREDEFINED_LOGOS = [
  '/logooo/logo-1.png',
  '/logooo/logo-2.png',
  '/logooo/logo-3.png',
  '/logooo/logo-4.png'
];

type Tab = 'content' | 'design' | 'identity';

const App: React.FC = () => {
  const [data, setData] = useState<CardState>(INITIAL_STATE);
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (field: keyof CardState, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleBulletPointChange = (index: number, value: string) => {
    const newPoints = [...data.bulletPoints];
    newPoints[index] = value;
    setData(prev => ({ ...prev, bulletPoints: newPoints }));
  };

  const addBulletPoint = () => {
    if (data.bulletPoints.length < 3) {
      setData(prev => ({ ...prev, bulletPoints: [...prev.bulletPoints, 'نقطة جديدة'] }));
    }
  };

  const removeBulletPoint = (index: number) => {
    setData(prev => ({ 
      ...prev, 
      bulletPoints: prev.bulletPoints.filter((_, i) => i !== index) 
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'logo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange(field, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) {
      console.error('Card ref not found');
      alert('حدث خطأ: لم يتم العثور على البطاقة');
      return;
    }

    setIsDownloading(true);

    try {
      // Clone the card and wait for images to load
      const cardElement = cardRef.current;
      
      // Ensure all images are loaded
      const images = cardElement.querySelectorAll('img');
      await Promise.all(Array.from(images).map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
      }).concat(
        // Preload images to avoid CORS issues
        Array.from(images).map(img => {
          return new Promise((resolve) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.onload = resolve;
            image.onerror = resolve; // Resolve even on error to continue
            image.src = img.src;
          });
        })
      ));

      const dataUrl = await htmlToImage.toPng(cardElement, {
        quality: 1.0,
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true,
        imagePlaceholder: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
        skipWebFonts: true,
      });

      const link = document.createElement('a');
      link.download = `news-card-${Date.now()}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      alert('حدث خطأ أثناء تحميل الصورة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleMagicGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    const result = await generateNewsContent(topic);
    if (result) {
      setData(prev => ({
        ...prev,
        headline: result.headline,
        category: result.category,
        body: result.body,
        bulletPoints: result.bulletPoints,
        showBulletPoints: true
      }));
    }
    setIsGenerating(false);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#f0f2f5] overflow-hidden">
      
      {/* Sidebar Controls */}
      <aside className="w-full md:w-[420px] bg-white border-l border-gray-200 flex flex-col h-full shadow-[0_0_40px_rgba(0,0,0,0.05)] z-30 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-white border-b border-gray-100 flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-1" style={{ background: `linear-gradient(to left, ${data.primaryColor}, ${data.accentColor})` }}></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-12 rounded flex items-center justify-center shadow-lg shadow-blue-900/10" style={{ backgroundColor: data.primaryColor }}>
              <Layout className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900 leading-none">JazeeraMaker</h1>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">Design Professional News</p>
            </div>
          </div>
          <button 
            onClick={() => setData(INITIAL_STATE)} 
            className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
            title="إعادة ضبط"
          >
            <RotateCcw size={20} />
          </button>
        </div>

        {/* Tabs Navigation */}
        <div className="flex border-b border-gray-100 px-4 bg-gray-50/50">
           <button 
             onClick={() => setActiveTab('content')}
             className={`flex-1 py-4 text-xs font-black transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'content' ? 'border-[#005CA9] text-[#005CA9]' : 'border-transparent text-gray-400'}`}
           >
             <TypeIcon size={14} />
             <span>المحتوى</span>
           </button>
           <button 
             onClick={() => setActiveTab('design')}
             className={`flex-1 py-4 text-xs font-black transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'design' ? 'border-[#005CA9] text-[#005CA9]' : 'border-transparent text-gray-400'}`}
           >
             <Palette size={14} />
             <span>التصميم CSS</span>
           </button>
           <button 
             onClick={() => setActiveTab('identity')}
             className={`flex-1 py-4 text-xs font-black transition-all border-b-2 flex items-center justify-center gap-2 ${activeTab === 'identity' ? 'border-[#005CA9] text-[#005CA9]' : 'border-transparent text-gray-400'}`}
           >
             <ShieldCheck size={14} />
             <span>الهوية</span>
           </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          
          {activeTab === 'content' && (
            <div className="space-y-8 animate-card" dir="rtl">
              {/* AI Generator Card */}
              <section className="p-6 rounded-3xl shadow-xl relative group overflow-hidden" style={{ background: `linear-gradient(135deg, ${data.primaryColor} 0%, ${data.accentColor} 100%)` }}>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center gap-2 mb-4 text-white">
                  <Wand2 size={20} className="pulse-soft" />
                  <h3 className="font-extrabold text-lg">التوليد الذكي</h3>
                </div>
                <div className="flex flex-col gap-3">
                  <input 
                    type="text" 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="اكتب فكرة الخبر..."
                    className="w-full bg-white/10 px-4 py-3 text-white placeholder-white/50 outline-none rounded-2xl border border-white/20 focus:bg-white/20 transition-all text-right text-sm font-medium"
                  />
                  <button 
                    onClick={handleMagicGenerate}
                    disabled={isGenerating || !topic}
                    className="w-full bg-white text-blue-900 py-3.5 rounded-2xl font-black text-sm hover:bg-gray-50 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
                  >
                    {isGenerating ? <Loader2 className="animate-spin" size={20}/> : <Wand2 size={20}/>}
                    <span>صياغة آلياً</span>
                  </button>
                </div>
              </section>

              {/* Text Fields */}
              <div className="space-y-6">
                <div className="group">
                  <label className="text-xs font-bold text-gray-500 mb-2 block">تصنيف الخبر</label>
                  <input
                    type="text"
                    value={data.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-400 outline-none transition-all font-black text-blue-600"
                  />
                </div>

                <div className="group">
                  <label className="text-xs font-bold text-gray-500 mb-2 block">العنوان العريض</label>
                  <textarea
                    value={data.headline}
                    onChange={(e) => handleInputChange('headline', e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-400 outline-none transition-all font-black text-gray-900 resize-none h-28 leading-snug"
                  />
                </div>

                <div className="flex p-1 bg-gray-100 rounded-2xl">
                  <button onClick={() => handleInputChange('showBulletPoints', false)} className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${!data.showBulletPoints ? 'bg-white shadow text-blue-600' : 'text-gray-400'}`}>نص</button>
                  <button onClick={() => handleInputChange('showBulletPoints', true)} className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${data.showBulletPoints ? 'bg-white shadow text-blue-600' : 'text-gray-400'}`}>نقاط</button>
                </div>

                {data.showBulletPoints ? (
                  <div className="space-y-3">
                    {data.bulletPoints.map((point, idx) => (
                      <div key={idx} className="flex gap-2 animate-card">
                        <button onClick={() => removeBulletPoint(idx)} className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>
                        <input className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm" value={point} onChange={(e) => handleBulletPointChange(idx, e.target.value)} />
                      </div>
                    ))}
                    {data.bulletPoints.length < 3 && <button onClick={addBulletPoint} className="w-full py-4 border-2 border-dashed rounded-2xl text-gray-400 text-xs font-black">+ إضافة نقطة</button>}
                  </div>
                ) : (
                  <textarea value={data.body} onChange={(e) => handleInputChange('body', e.target.value)} className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl h-36 resize-none" />
                )}
              </div>
            </div>
          )}

          {activeTab === 'design' && (
            <div className="space-y-8 animate-card" dir="rtl">
              <div className="flex items-center gap-2 text-gray-900 font-black text-sm pr-3 border-r-4 border-blue-500">
                <Palette size={18} className="text-blue-500" />
                <span>تخصيص الألوان والخطوط</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 block mr-1">اللون الأساسي</label>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-2xl border border-gray-100">
                    <input 
                      type="color" 
                      value={data.primaryColor} 
                      onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                      className="w-10 h-10 rounded-lg overflow-hidden cursor-pointer"
                    />
                    <span className="text-[10px] font-mono text-gray-500 uppercase">{data.primaryColor}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 block mr-1">اللون الثانوي</label>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-2xl border border-gray-100">
                    <input 
                      type="color" 
                      value={data.accentColor} 
                      onChange={(e) => handleInputChange('accentColor', e.target.value)}
                      className="w-10 h-10 rounded-lg overflow-hidden cursor-pointer"
                    />
                    <span className="text-[10px] font-mono text-gray-500 uppercase">{data.accentColor}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-gray-500 uppercase">حجم العنوان ({data.headlineSize}px)</label>
                  </div>
                  <input 
                    type="range" min="18" max="42" step="1"
                    value={data.headlineSize}
                    onChange={(e) => handleInputChange('headlineSize', parseInt(e.target.value))}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-gray-500 uppercase">حجم النص ({data.bodySize}px)</label>
                  </div>
                  <input 
                    type="range" min="12" max="24" step="1"
                    value={data.bodySize}
                    onChange={(e) => handleInputChange('bodySize', parseInt(e.target.value))}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-gray-500 uppercase">شفافية الصورة ({Math.round(data.overlayOpacity * 100)}%)</label>
                  </div>
                  <input 
                    type="range" min="0" max="0.8" step="0.05"
                    value={data.overlayOpacity}
                    onChange={(e) => handleInputChange('overlayOpacity', parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-900 font-black text-sm pr-3 border-r-4 border-gray-400">
                  <FileCode size={18} className="text-gray-400" />
                  <span>تنسيق CSS مخصص</span>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed font-medium">استخدم الفئات مثل .jazeera-card-root لتعديل التصميم بعمق أكبر.</p>
                <textarea
                  value={data.customCss}
                  onChange={(e) => handleInputChange('customCss', e.target.value)}
                  placeholder=".jazeera-card-root { filter: grayscale(0.5); }"
                  className="w-full px-4 py-3 bg-gray-900 text-green-400 font-mono text-xs rounded-2xl h-32 focus:ring-2 focus:ring-blue-500 outline-none"
                  dir="ltr"
                />
              </div>
            </div>
          )}

          {activeTab === 'identity' && (
            <div className="space-y-8 animate-card" dir="rtl">
              <div className="flex items-center gap-2 text-gray-900 font-black text-sm pr-3 border-r-4 border-green-500">
                <ShieldCheck size={18} className="text-green-500" />
                <span>إعدادات الهوية والبصمة</span>
              </div>

              {/* Logo Selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-500 block">اختر الشعار</label>
                  {data.logo && (
                    <button
                      onClick={() => handleInputChange('logo', '')}
                      className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100 transition-all"
                    >
                      <X size={14} />
                      <span>إزالة الشعار</span>
                    </button>
                  )}
                </div>
                
                {/* Predefined Logos Grid */}
                <div className="grid grid-cols-4 gap-3">
                  {PREDEFINED_LOGOS.map((logoPath, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleInputChange('logo', logoPath)}
                      className={`relative aspect-square bg-gray-50 border-2 rounded-2xl overflow-hidden hover:border-blue-400 transition-all ${data.logo === logoPath ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-200'}`}
                    >
                      <img src={logoPath} alt={`Logo ${idx + 1}`} className="w-full h-full object-contain p-2" />
                      {data.logo === logoPath && (
                        <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Custom Logo Upload */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 block">أو رفع شعار مخصص</label>
                  <div className="relative aspect-square bg-gray-50 border-2 border-dashed rounded-3xl overflow-hidden group hover:border-blue-400 flex items-center justify-center">
                    {data.logo && !PREDEFINED_LOGOS.includes(data.logo) ? (
                      <img src={data.logo} className="w-full h-full object-contain p-4" />
                    ) : (
                      <Plus size={24} className="text-gray-300" />
                    )}
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'logo')} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                </div>
              </div>

              {/* Main Image Upload */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 block">الصورة الرئيسية</label>
                <div className="relative aspect-square bg-gray-50 border-2 border-dashed rounded-3xl overflow-hidden group hover:border-blue-400 flex items-center justify-center">
                  <img src={data.image} className="w-full h-full object-cover opacity-30" />
                  <Plus size={24} className="absolute text-gray-400" />
                  <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'image')} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Action Button */}
        <div className="p-8 bg-white border-t border-gray-100">
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full text-white py-5 rounded-[2rem] font-black text-base flex items-center justify-center gap-4 shadow-2xl active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ background: `linear-gradient(135deg, ${data.primaryColor}, ${data.accentColor})`, boxShadow: `0 10px 25px -5px ${data.primaryColor}55` }}
          >
            {isDownloading ? (
              <Loader2 className="animate-spin" size={24} strokeWidth={3} />
            ) : (
              <Download size={24} strokeWidth={3} />
            )}
            <span>{isDownloading ? 'جاري التحميل...' : 'تصدير البطاقة'}</span>
          </button>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 relative overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-workspace z-0"></div>
        <div className="relative z-10 animate-card">
          <div className="transform scale-[0.55] sm:scale-[0.7] md:scale-[0.85] lg:scale-[0.95] xl:scale-100 transition-all duration-700">
            <NewsCard data={data} cardRef={cardRef} />
          </div>
          
          <div className="mt-12 flex gap-8 items-center px-10 py-3.5 bg-white/70 glass-panel rounded-full text-gray-400 text-[11px] font-black uppercase tracking-[0.2em] shadow-xl">
             <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.primaryColor }}></span>
                <span>HD EXPORT</span>
             </div>
             <div className="w-px h-4 bg-gray-200"></div>
             <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.accentColor }}></span>
                <span>AI POWERED</span>
             </div>
          </div>
        </div>
      </main>

    </div>
  );
};

export default App;