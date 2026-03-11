import React from 'react';
import { CardState } from '../types';

interface NewsCardProps {
  data: CardState;
  cardRef: React.RefObject<HTMLDivElement>;
}

export const NewsCard: React.FC<NewsCardProps> = ({ data, cardRef }) => {
  return (
    <div className="flex justify-center items-center h-full p-8">
      {/* Dynamic Style Injection for Custom CSS */}
      <style>{data.customCss}</style>

      {/* The Card Container */}
      <div
        ref={cardRef}
        className="relative w-[480px] h-[600px] shadow-2xl flex flex-col overflow-hidden text-right select-none jazeera-card-root"
        style={{
          direction: 'rtl',
          backgroundColor: data.cardBg,
          transform: 'none',
          transformOrigin: 'center'
        }}
      >
        
        {/* TOP DECORATIVE LAYER */}
        <div className="absolute top-0 right-0 z-20 flex">
           <div className="w-16 h-16" style={{ backgroundColor: data.primaryColor }}></div>
           <div className="w-16 h-16" style={{ backgroundColor: data.accentColor }}></div>
        </div>

        {/* LOGO AREA */}
        {data.logo && (
          <div className="absolute top-6 left-6 z-20">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-lg shadow-lg overflow-hidden bg-white p-2">
                <img src={data.logo} alt="Logo" className="w-full h-full object-contain" crossOrigin="anonymous" />
              </div>
            </div>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col pt-20 px-10 relative z-10">
          {/* Category Badge */}
          {data.category && (
            <div className="flex items-center gap-2 mb-3">
              <span 
                className="text-white text-xs font-bold px-2 py-0.5 rounded-sm"
                style={{ backgroundColor: data.accentColor }}
              >
                {data.category}
              </span>
              <div className="flex-1 h-[1px] bg-gray-100/50"></div>
            </div>
          )}

          {/* Main Headline */}
          <h1 
            className="text-gray-900 font-extrabold leading-[1.3] mb-6 min-h-[70px]"
            style={{ fontSize: `${data.headlineSize}px` }}
          >
            {data.headline || 'عنوان الخبر يظهر هنا'}
          </h1>

          {/* Body/Bullet Points */}
          <div 
            className="text-gray-700 leading-[1.6] font-medium overflow-hidden"
            style={{ fontSize: `${data.bodySize}px` }}
          >
             {data.showBulletPoints ? (
               <ul className="space-y-4">
                 {data.bulletPoints.slice(0, 3).map((point, idx) => (
                   <li key={idx} className="flex items-start gap-3">
                     <span 
                        className="w-2 h-2 mt-2.5 flex-shrink-0 rotate-45"
                        style={{ backgroundColor: data.primaryColor }}
                     ></span>
                     <span className="line-clamp-2">{point}</span>
                   </li>
                 ))}
               </ul>
             ) : (
               <p className="line-clamp-6 whitespace-pre-wrap">{data.body}</p>
             )}
          </div>
        </div>

        {/* DECORATIVE DIVIDER ACCENT */}
        <div className="relative h-4 z-20">
           <div className="absolute right-10 -top-2 flex shadow-lg">
              <div className="w-10 h-10" style={{ backgroundColor: data.accentColor }}></div>
              <div className="w-10 h-10" style={{ backgroundColor: data.primaryColor }}></div>
           </div>
        </div>

        {/* IMAGE SECTION */}
        <div className="h-[40%] relative w-full overflow-hidden bg-gray-200">
          <img
            src={data.image}
            alt="News"
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />
          {/* Dynamic Overlay */}
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: data.overlayOpacity }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        </div>

        {/* BOTTOM FOOTER BAR */}
        <div
          className="h-[20px] w-full flex items-center justify-between px-4 z-30"
          style={{ backgroundColor: data.primaryColor }}
        >
          <span className="text-[10px] font-bold text-white uppercase tracking-wider" dir="ltr">
            al_investor.com
          </span>
          <span className="text-[10px] font-bold text-white">
            منصة المستثمر
          </span>
        </div>

      </div>
    </div>
  );
};