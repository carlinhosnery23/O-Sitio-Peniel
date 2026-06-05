import React from 'react';
import { Calendar, Compass, MapPin, Sparkles } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';

interface HeroProps {
  onOrderEstimate: () => void;
}

export default function Hero({ onOrderEstimate }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-stone-950 pt-20"
    >
      {/* Background Image with Dark Vignette Overlay for Premium High-Contrast Legibility */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/jPN96ssP/Whats-App-Image-2026-06-02-at-08-43-16-1.jpg" 
          alt="Sítio Peniel Nova Iguaçu (Tinguá) - Aluguel de sítio para eventos e casamentos no RJ" 
          className="w-full h-full object-cover object-center scale-102 hover:scale-100 transition-transform duration-10000 opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-black/70" />
      </div>

      {/* Decorative Natural Sparkles / Micro-elements */}
      <div className="absolute inset-0 pointer-events-none z-1 bg-[radial-gradient(circle_at_bottom_left,rgba(45,90,39,0.15),transparent_40%)]" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center">
        
        {/* Floating Natural Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-950/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-emerald-500/30 shadow-inner mb-6 animate-fade-in-down">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-emerald-100">
            Sítio com Piscina • Casamentos • Retiros • Lazer
          </span>
        </div>

        {/* Dynamic Typography Pairing Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-serif text-white max-w-5xl leading-[1.15] mb-4 drop-shadow-2xl">
          Sítio Peniel - Seu Espaço Ideal para Eventos <span className="text-amber-400 italic font-semibold">INESQUECÍVEIS</span> em Nova Iguaçu <span className="text-emerald-300">Região de Tingua</span>
        </h1>

        {/* Beautiful Elegant Ornamental Divider */}
        <OrnamentalDivider className="mb-6 opacity-90 scale-110" />

        {/* High-Contrast Subheading */}
        <p className="text-stone-200 text-lg sm:text-xl max-w-3xl font-sans font-light leading-relaxed mb-10">
          Piscina, natureza, espaço amplo e conforto para sua festa ou descanso. O melhor em <span className="font-semibold text-emerald-300">aluguel de sítio Nova Iguaçu (Tinguá)</span> e região.
        </p>

        {/* Dual Actions Group */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
          {/* Main CTA: “Pedir Orçamento Agora” */}
          <button
            onClick={onOrderEstimate}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-stone-950 hover:text-black font-sans text-sm font-bold uppercase tracking-wider py-4 px-10 rounded-full border border-emerald-400/20 shadow-xl shadow-emerald-950/50 hover:scale-105 transition-all cursor-pointer"
          >
            Pedir Orçamento Agora
          </button>

          {/* Secondary CTA: Quick link */}
          <a
            href="#galeria"
            className="w-full sm:w-auto bg-stone-900/80 hover:bg-stone-800 text-stone-200 border border-stone-700/60 py-4 px-10 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all hover:text-white"
          >
            Ver Galeria de Fotos
          </a>
        </div>

        {/* Footer Meta Features */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16 max-w-4xl w-full border-t border-stone-800/80 pt-8 text-stone-303">
          <div className="flex flex-col items-center gap-1.5">
            <MapPin className="w-7 h-7 text-amber-400" />
            <span className="text-sm uppercase tracking-widest text-stone-400 font-semibold mt-1">Cidade Jardim</span>
            <span className="text-base sm:text-lg font-bold text-white">Nova Iguaçu (Tinguá) - RJ</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Compass className="w-7 h-7 text-emerald-400" />
            <span className="text-sm uppercase tracking-widest text-stone-400 font-semibold mt-1">Contato Verde</span>
            <span className="text-base sm:text-lg font-bold text-white">Natureza Preservada</span>
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col items-center gap-1.5">
            <Calendar className="w-7 h-7 text-amber-400" />
            <span className="text-sm uppercase tracking-widest text-stone-400 font-semibold mt-1">Eventos Atendidos</span>
            <span className="text-base sm:text-lg font-bold text-white">Casar, Celebrar, Reunir</span>
          </div>
        </div>
        
      </div>

      {/* Elegant Bottom Slope Transition Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-stone-950 to-transparent" />
    </section>
  );
}
