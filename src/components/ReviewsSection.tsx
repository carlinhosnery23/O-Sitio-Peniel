import React from 'react';
import { Star, MessageSquareCode, Quote, MapPin, CheckCircle } from 'lucide-react';
import { Review, LandingSettings } from '../types';
import OrnamentalDivider from './OrnamentalDivider';

interface ReviewsSectionProps {
  settings: LandingSettings;
  reviews: Review[];
}

export default function ReviewsSection({ settings, reviews }: ReviewsSectionProps) {
  // Helper to render star elements based on rating
  const renderStars = (rating: number, size = 4) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        className={`w-${size} h-${size} ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-stone-300'}`} 
      />
    ));
  };

  return (
    <section id="depoimentos" className="py-24 bg-stone-900 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(45,90,39,0.15),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Rating Overview and Head */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-4 text-center sm:text-left">
            <span className="text-amber-400 font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center sm:justify-start gap-2">
              <MessageSquareCode className="w-4 h-4 text-amber-400" />
              Depoimentos de Clientes Satisfeitos
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight leading-none text-white">
              Quem conhece, recomenda o Sítio Peniel
            </h2>
            <div className="flex justify-center sm:justify-start">
              <OrnamentalDivider className="opacity-70 scale-95 origin-left" />
            </div>
            <p className="text-stone-300 text-sm sm:text-base font-sans leading-relaxed">
              Temos imenso orgulho em fazer parte de celebrações de casamentos, aniversários infantis e adultos, encontros corporativos e retiros memoráveis. Veja as avaliações deixadas por nossos clientes reais diretamente no perfil do Google!
            </p>
          </div>

          {/* Google Ratings Overall Widget card */}
          <div className="lg:col-span-5 bg-stone-850 p-6 rounded-3xl border border-stone-800 shadow-xl flex items-center gap-6 justify-between max-w-md mx-auto w-full">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 mb-1.5">
                {/* Simulated Google "G" logo in colors */}
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="font-sans font-bold text-xs tracking-wider text-stone-200">GOOGLE REVIEWS</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-3xl font-extrabold font-serif text-white">{settings.googleRatingStars.toFixed(1)}</span>
                <span className="text-stone-400 text-sm font-sans">/ 5.0</span>
              </div>
              <div className="flex gap-0.5">
                {renderStars(Math.round(settings.googleRatingStars), 4)}
              </div>
              <p className="text-[10px] text-stone-440 font-mono">
                Baseado em {settings.googleReviewCount} avaliações do Google
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <a 
                href={settings.googleReviewUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-stone-900 text-xs font-bold uppercase rounded-xl text-center shadow hover:scale-105 transition-all"
              >
                Avaliar Sítio
              </a>
              <a 
                href={settings.googleReviewUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-300 hover:text-white text-[11px] underline text-center"
              >
                Ler todas no Google
              </a>
            </div>
          </div>
        </div>

        {/* Dynamic Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reviews.map((rev) => (
            <div 
              key={rev.id}
              className="bg-stone-850 p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-md relative group hover:border-emerald-700/50 transition-all duration-300"
            >
              {/* Quote marks corner decorations */}
              <Quote className="absolute right-6 top-6 w-10 h-10 text-stone-800 opacity-20 group-hover:text-emerald-700/40 transition-colors" />

              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <img 
                    src={rev.avatarUrl} 
                    alt={`Avatar ${rev.author}`}
                    className="w-12 h-12 rounded-full object-cover border border-stone-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-700 text-white rounded-full p-0.5 border border-stone-850">
                    <CheckCircle className="w-3 h-3 text-emerald-20" />
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-stone-100 font-serif">{rev.author}</h4>
                  <p className="text-[11px] text-amber-400 font-sans font-semibold uppercase">{rev.role}</p>
                </div>
              </div>

              {/* Star line */}
              <div className="flex gap-0.5 mb-3.5">
                {renderStars(rev.rating, 3.5)}
              </div>

              {/* Review Text */}
              <p className="text-stone-303 text-xs sm:text-sm font-sans leading-relaxed italic">
                "{rev.text}"
              </p>

              <div className="mt-4 flex items-center justify-between text-[11px] text-stone-500 font-mono">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-stone-400" />
                  Nova Iguaçu (Tinguá), RJ
                </span>
                <span>Avaliação em {rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
