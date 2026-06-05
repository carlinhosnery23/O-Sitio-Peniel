import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Eye, Sparkles, Calendar } from 'lucide-react';
import { GalleryImage } from '../types';
import OrnamentalDivider from './OrnamentalDivider';

interface GalleryProps {
  images: GalleryImage[];
}

export default function Gallery({ images }: GalleryProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Divide images cleanly based on categories to respect maximum limits
  const presentationImages = images.filter(img => img.category !== 'recent_event').slice(0, 12);
  
  // Find exact images for slots recent-1 to recent-6
  const recentEventSlots = Array.from({ length: 6 }).map((_, index) => {
    return images.find(img => img.id === `recent-${index + 1}`) || null;
  });

  // Get active only for lightbox slideshow sequence
  const activeRecentImages = recentEventSlots.filter((img): img is GalleryImage => img !== null);

  // Combine them specifically for sequential lightbox navigation without blank gaps
  const visibleImagesForLightbox = [...presentationImages, ...activeRecentImages];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(activePhotoIndex === 0 ? visibleImagesForLightbox.length - 1 : activePhotoIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex !== null) {
      setActivePhotoIndex(activePhotoIndex === visibleImagesForLightbox.length - 1 ? 0 : activePhotoIndex + 1);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-stone-900 text-white relative">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,58,30,0.25),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Gallery Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-amber-400 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 justify-center">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            Galeria de Fotos do Sítio Peniel
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight text-white leading-none">
            Visão completa do nosso recanto de lazer em Nova Iguaçu (Tinguá)
          </h2>
          <OrnamentalDivider className="opacity-80" />
          <p className="text-stone-300 text-sm sm:text-base font-sans max-w-2xl mx-auto">
            Explore nossa infraestrutura planejada para casamentos, retiros escolares, formaturas e lazer completo. Clique em qualquer foto para ver os detalhes em alta resolução!
          </p>
        </div>

        {/* SECTION 1: 12 Image responsive grid (Apresentação) */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-stone-800 pb-3 mb-6">
            <span className="bg-amber-400 text-stone-950 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-sans">Apresentação</span>
            <h3 className="text-lg font-bold font-serif text-stone-200">Infraestrutura & Lazer (Foto {presentationImages.length > 12 ? 12 : presentationImages.length} de Apresentação)</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {presentationImages.map((image, idx) => (
              <div 
                key={image.id}
                onClick={() => setActivePhotoIndex(idx)}
                className="group relative aspect-4/3 rounded-2xl overflow-hidden cursor-pointer ring-1 ring-white/10 hover:ring-2 hover:ring-amber-400/50 shadow-md hover:shadow-xl transition-all-300 transform hover:-translate-y-1 block"
              >
                {/* Image */}
                <img 
                  src={image.url} 
                  alt={image.alt} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-stone-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 space-y-1.5">
                    <div className="w-8 h-8 rounded-full bg-amber-400 text-stone-900 flex items-center justify-center shadow">
                      <Eye className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] font-sans font-bold text-amber-400 uppercase tracking-widest">
                      Apresentação #{idx + 1}
                    </p>
                    <p className="text-xs font-medium text-white line-clamp-2 leading-relaxed">
                      {image.caption}
                    </p>
                  </div>
                </div>

                {/* Number tag top right */}
                <div className="absolute top-3 right-3 bg-stone-950/70 text-white font-mono text-[9px] px-2 py-0.5 rounded-full backdrop-blur-sm z-2">
                  {idx + 1} / {presentationImages.length}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: 6 Recent Event fields/slots (Eventos Recentes) */}
        <div className="space-y-6 mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-3 mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-550 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-sans flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Novidades
              </span>
              <h3 className="text-lg font-bold font-serif text-stone-200">Acompanhe Eventos Recentes no Sítio</h3>
            </div>
            <p className="text-stone-450 text-xs font-sans">
              Veja o que tem acontecido ultimamente em nosso espaço!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {recentEventSlots.map((image, idx) => {
              if (image) {
                // Determine the correct sequence index inside the combined lightbox list
                const lightboxIndex = presentationImages.length + activeRecentImages.indexOf(image);
                
                return (
                  <div 
                    key={image.id}
                    onClick={() => setActivePhotoIndex(lightboxIndex)}
                    className="group relative aspect-4/3 rounded-2xl overflow-hidden cursor-pointer ring-1 ring-white/10 hover:ring-2 hover:ring-emerald-400/50 shadow-md hover:shadow-xl transition-all border border-stone-850 transform hover:-translate-y-1 block bg-stone-950/40"
                  >
                    {/* Event Photo */}
                    <img 
                      src={image.url} 
                      alt={image.alt} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                      referrerPolicy="no-referrer"
                    />

                    {/* Badge Indicator top left */}
                    <div className="absolute top-3 left-3 bg-emerald-600/90 text-white font-sans text-[8px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide backdrop-blur-xs z-10 shadow-sm flex items-center gap-1">
                      <Calendar className="w-2.5 h-2.5" />
                      Evento Recente
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-stone-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                      <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 space-y-1.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow">
                          <Eye className="w-4 h-4" />
                        </div>
                        <p className="text-[11px] font-sans font-bold text-emerald-400 uppercase tracking-widest">
                          Campo #{idx + 1} • Evento
                        </p>
                        <p className="text-xs font-medium text-white line-clamp-2 leading-relaxed">
                          {image.caption}
                        </p>
                      </div>
                    </div>

                    {/* Slot Number top right */}
                    <div className="absolute top-3 right-3 bg-stone-950/70 text-white font-mono text-[9px] px-2 py-0.5 rounded-full backdrop-blur-sm z-2">
                      Campo #{idx + 1}
                    </div>
                  </div>
                );
              } else {
                return (
                  <div 
                    key={`empty-slot-${idx}`}
                    className="aspect-4/3 rounded-2xl border-2 border-dashed border-stone-800 flex flex-col items-center justify-center p-6 text-center bg-stone-950/15 hover:bg-stone-950/30 transition-colors group select-none relative"
                  >
                    <div className="w-10 h-10 rounded-full bg-stone-850/60 flex items-center justify-center border border-stone-800 text-stone-500 group-hover:text-stone-400 group-hover:border-stone-700 transition-colors mb-3">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <p className="text-stone-300 text-xs font-bold font-sans uppercase tracking-wider mb-1">
                      Campo #{idx + 1} de Evento
                    </p>
                    <p className="text-stone-500 text-[10px] max-w-[200px] leading-relaxed">
                      Este campo está reservado para novas fotos dos nossos casamentos ou retiros recentes.
                    </p>
                    <div className="absolute top-3 right-3 bg-stone-950/45 text-stone-600 font-mono text-[9px] px-2 py-0.5 rounded-full border border-stone-850">
                      Vazio
                    </div>
                  </div>
                );
              }
            })}
          </div>
        </div>

        {/* Bottom Banner SEO terms */}
        <div className="mt-16 text-center border-t border-stone-800/80 pt-8">
          <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold leading-relaxed">
            Keywords: <span className="text-amber-400 font-mono font-medium">#aluguel de sítio Nova Iguaçu (Tinguá)</span> • <span className="text-amber-400 font-mono font-medium">#sítio com piscina Nova Iguaçu (Tinguá)</span> • <span className="text-amber-400 font-mono font-medium">#sítio para casamento RJ (Tinguá)</span>
          </p>
        </div>

      </div>

      {/* IMMERSIVE LIGHTBOX MODAL */}
      {activePhotoIndex !== null && visibleImagesForLightbox[activePhotoIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-stone-950/98 backdrop-blur-md flex flex-col justify-between p-4"
          onClick={() => setActivePhotoIndex(null)}
          id="lightbox-overlay"
        >
          {/* Header */}
          <div className="flex justify-between items-center text-white py-2 px-4">
            <div className="font-sans text-xs uppercase tracking-widest font-bold text-stone-400 flex items-center gap-1.5">
              <span>Sítio Peniel</span>
              <span className="text-stone-600">•</span>
              <span className="text-amber-400">
                {visibleImagesForLightbox[activePhotoIndex].category === 'recent_event' ? 'FOTO DE EVENTO' : 'FOTO DE APRESENTAÇÃO'}
              </span>
              <span className="text-stone-600">•</span>
              <span>Foto {activePhotoIndex + 1} de {visibleImagesForLightbox.length}</span>
            </div>
            <button 
              onClick={() => setActivePhotoIndex(null)}
              className="p-2 bg-stone-900 hover:bg-stone-800 border border-stone-850 hover:border-stone-700 text-white rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Active Image and Navigation controls */}
          <div className="flex-1 flex items-center justify-between gap-4 max-w-5xl mx-auto w-full">
            {/* Prev Trigger */}
            <button 
              onClick={handlePrev}
              className="p-3 bg-stone-900/80 hover:bg-stone-800 hover:scale-105 hover:text-amber-400 border border-stone-800 text-white rounded-full transition-all cursor-pointer select-none"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Stage */}
            <div 
              className="relative max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl border border-stone-800 shadow-2xl self-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={visibleImagesForLightbox[activePhotoIndex].url}
                alt={visibleImagesForLightbox[activePhotoIndex].alt}
                className="max-h-[70vh] max-w-full object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Next Trigger */}
            <button 
              onClick={handleNext}
              className="p-3 bg-stone-900/80 hover:bg-stone-800 hover:scale-105 hover:text-amber-400 border border-stone-800 text-white rounded-full transition-all cursor-pointer select-none"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Img details and footer description */}
          <div 
            className="text-center text-white bg-stone-900/90 py-5 px-6 rounded-2xl max-w-2xl mx-auto border border-stone-800/80 w-full mb-4 shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-1.5">
              LEGENDA DA VISITAÇÃO DO SÍTIO
            </p>
            <h4 className="text-sm font-sans font-semibold text-stone-200">
              {visibleImagesForLightbox[activePhotoIndex].caption}
            </h4>
            <div className="mt-2.5 inline-flex items-center gap-1.5 text-[9px] text-stone-500 font-mono">
              <span className="font-bold text-stone-400">SEO ALT TEXT:</span>
              <span>"{visibleImagesForLightbox[activePhotoIndex].alt}"</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
