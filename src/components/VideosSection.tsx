import React from 'react';
import { Play, Sparkles, Tv, Smartphone, LucideVideo } from 'lucide-react';
import { VideoSettings } from '../types';
import OrnamentalDivider from './OrnamentalDivider';

interface VideosSectionProps {
  videos: VideoSettings;
}

function getEmbedUrl(url: string): string {
  if (!url) return '';
  let cleanUrl = url.trim();

  // YouTube normalization
  if (cleanUrl.includes('youtube.com') || cleanUrl.includes('youtu.be')) {
    let videoId = '';
    if (cleanUrl.includes('watch?v=')) {
      const match = cleanUrl.match(/[?&]v=([^&#\b]+)/);
      if (match && match[1]) videoId = match[1];
    } else if (cleanUrl.includes('youtu.be/')) {
      const parts = cleanUrl.split('youtu.be/');
      if (parts[1]) videoId = parts[1].split(/[?#]/)[0];
    } else if (cleanUrl.includes('youtube.com/shorts/')) {
      const parts = cleanUrl.split('youtube.com/shorts/');
      if (parts[1]) videoId = parts[1].split(/[?#]/)[0];
    } else if (cleanUrl.includes('youtube.com/embed/')) {
      return cleanUrl;
    }
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
  }

  // Instagram normalization (Reels/Posts)
  if (cleanUrl.includes('instagram.com')) {
    const urlWithoutQuery = cleanUrl.split(/[?#]/)[0];
    const baseJoined = urlWithoutQuery.endsWith('/') ? urlWithoutQuery : `${urlWithoutQuery}/`;
    
    if (baseJoined.includes('/embed/')) {
      return baseJoined;
    }
    return `${baseJoined}embed/`;
  }

  return cleanUrl;
}

export default function VideosSection({ videos }: VideosSectionProps) {
  const horizontalEmbed = getEmbedUrl(videos.videoHorizontalUrl);
  const verticalEmbed = getEmbedUrl(videos.videoVerticalUrl);

  return (
    <section id="videos" className="py-24 bg-[#faf6f0] relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(220,180,120,0.1),transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headers */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-emerald-800 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 justify-center">
            <Tv className="w-4 h-4 text-emerald-800" />
            Experiência em Vídeo • Sítio Peniel
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-stone-900 tracking-tight leading-none">
            Visite o Sítio sem Sair de Casa
          </h2>
          <OrnamentalDivider className="opacity-60" />
          <p className="text-stone-605 text-sm sm:text-base font-sans">
            Assista aos nossos vídeos demonstrativos e sinta a energia do nosso espaço em alta definição. Confira a gravação aérea horizontal ou as gravações curtas do nosso Reels!
          </p>
        </div>

        {/* Video Layout: Desktop side-by-side or flex stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Horizontal Video (16:9) Player - Left side (Takes 7 Cols on desktop) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-emerald-950 p-3 rounded-3xl border border-emerald-800/20 shadow-xl relative overflow-hidden group">
              <div className="absolute top-1.5 left-4 flex gap-1.5 text-stone-400 z-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
              </div>
              <p className="text-[10px] text-white/50 font-mono text-center mb-1 bg-emerald-900/40 rounded-full max-w-xs mx-auto">
                📽️ SÍTIO PENIEL - APRESENTAÇÃO COMPLETA
              </p>

              {/* Player Stage ratio 16:9 */}
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black relative">
                {videos.horizontalType === 'url' ? (
                  <iframe
                    src={horizontalEmbed}
                    title="Sítio Peniel - Vídeo Institucional Horizontal 16:9"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <video 
                    src={videos.horizontalFileUrl} 
                    controls 
                    className="w-full h-full object-cover"
                    poster="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80"
                  />
                )}
              </div>
            </div>

            <div className="px-3 text-center sm:text-left">
              <p className="text-base sm:text-lg text-stone-700 font-sans leading-relaxed">
                Ideal para visualizar no computador ou na TV. Veja um tour por toda a chácara, as dependências, suítes, a piscina gigante em Nova Iguaçu (Tinguá) e detalhes das áreas sociais.
              </p>
            </div>
          </div>

          {/* Vertical Video (9:16/9:19) Player - Right side (Takes 5 Cols on desktop) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col items-center">
            
            {/* Phone Container Style Mockup */}
            <div className="relative w-full max-w-sm bg-stone-900 p-4 rounded-[40px] border-4 border-stone-850 shadow-2xl overflow-hidden ring-1 ring-stone-800">
              {/* Speaker Speaker & Notch Decor */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-black rounded-full z-10 flex items-center justify-center">
                <span className="w-8 h-1 bg-stone-800 rounded-full"></span>
              </div>

              {/* Player Stage vertical ratio 9:16 / 9:19 style */}
              <div className="aspect-[9/16] w-full bg-black rounded-[32px] overflow-hidden relative shadow-inner">
                {videos.verticalType === 'url' ? (
                  <iframe
                    src={verticalEmbed}
                    title="Sítio Peniel - Reels Vertical Video"
                    className="w-full h-full border-0"
                    allowFullScreen
                    scrolling="no"
                  />
                ) : (
                  <video 
                    src={videos.verticalFileUrl} 
                    controls 
                    className="w-full h-full object-cover"
                    poster="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80"
                  />
                )}
              </div>

              {/* Bottom bar indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-stone-750 rounded-full"></div>
            </div>

            <div className="text-center sm:text-left self-start px-3 w-full">
              <p className="text-base sm:text-lg text-stone-700 font-sans leading-relaxed">
                Ideal para Reels do Instagram, Tik Tok ou Shorts do YouTube. Veja depoimentos de clientes que alugaram, casaram, ou curtiram um final de semana e as postagens semanais.
              </p>
            </div>
          </div>
          
        </div>

        {/* Conversions benefits bottom indicators */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto border-t border-stone-200 pt-12 text-center">
          <div className="space-y-2 px-4">
            <h4 className="text-sm sm:text-base font-extrabold text-emerald-900 uppercase font-sans tracking-wider">Infraestrutura 100% Real</h4>
            <p className="text-sm sm:text-base text-stone-605 font-sans leading-relaxed">Todos os vídeos representam a real e atual situação de preservação do local.</p>
          </div>
          <div className="space-y-2 border-t md:border-t-0 md:border-x border-stone-200 px-4 py-6 md:py-0">
            <h4 className="text-sm sm:text-base font-extrabold text-emerald-900 uppercase font-sans tracking-wider">Foco no Lazer & Sossego</h4>
            <p className="text-sm sm:text-base text-stone-605 font-sans leading-relaxed">Área verde e piscina inspecionadas e limpas para cada chegada.</p>
          </div>
          <div className="space-y-2 px-4">
            <h4 className="text-sm sm:text-base font-extrabold text-emerald-900 uppercase font-sans tracking-wider">Tour Seguro no RJ</h4>
            <p className="text-sm sm:text-base text-stone-605 font-sans leading-relaxed">Qualidade visual para garantir que o que você vê é o que você contrata.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
