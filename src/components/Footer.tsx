import React from 'react';
import { Mail, Phone, MapPin, Instagram, Star, ExternalLink, CalendarDays, ShieldCheck } from 'lucide-react';
import { LandingSettings } from '../types';
import LogoPeniel from './LogoPeniel';

interface FooterProps {
  settings: LandingSettings;
}

export default function Footer({ settings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-50 text-stone-800 border-t border-stone-200 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-emerald-100/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid footer detail */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Brand & Desc (4 Cols) */}
          <div className="md:col-span-4 space-y-6">
            <a href="#home" className="inline-block">
              <LogoPeniel 
                size="md" 
                variant="color" 
                className="w-[240px]"
              />
            </a>
            <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed max-w-sm">
              Sítio Peniel Nova Iguaçu (Tinguá) – O local dos seus sonhos na Baixada Fluminense. Oferecemos lazer, casamento, retiros e aniversários planejados cercado de muito verde e piscina gigante.
            </p>

            {/* Social Circle */}
            <div className="flex gap-4 items-center">
              <a 
                href={settings.instagramUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-600 border border-stone-200 flex items-center justify-center text-stone-600 hover:text-white transition-all transform hover:scale-110 shadow-sm cursor-pointer"
                aria-label="Sítio Peniel Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a 
                href={settings.googleReviewUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white hover:bg-blue-600 border border-stone-200 flex items-center justify-center text-stone-600 hover:text-white transition-all transform hover:scale-110 shadow-sm cursor-pointer"
                title="Google Meu Negócio"
              >
                {/* Google logo SVG path */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.111 4.114a5.73 5.73 0 01-5.717-5.743 5.73 5.73 0 015.717-5.743c1.42 0 2.721.49 3.754 1.306l3.078-3.078A10.007 10.007 0 0012.24 2C6.58 2 2 6.58 2 12.24s4.58 10.24 10.24 10.24c5.795 0 10.24-4.114 10.24-10.24 0-.648-.065-1.285-.195-1.955h-10.045z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Endereço & Maps Embed (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs font-extrabold text-emerald-700 uppercase tracking-widest font-sans">
              Localização Física
            </h4>
            
            <div className="space-y-2.5">
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
                <span>
                  Estrada Zumbi dos Palmares, 6563 – Cidade Jardim Parque Estoril <br />
                  Nova Iguaçu (Tinguá) – RJ – CEP: 26.062-400
                </span>
              </p>
              
              {/* Google Maps iFrame Map embed */}
              <div className="h-44 rounded-2xl overflow-hidden border border-stone-200 shadow-sm">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.430932062635!2d-43.4370216!3d-22.600122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9c5e39660c3f59%3A0xcfe0e3b97b0db6d2!2sEstrada%20Zumbi%20dos%20Palmares%2C%206563%20-%20Estoril%2C%20Nova%20Igua%C3%A7u%20-%20RJ%2C%2026062-400!5e0!3m2!1spt-BR!2sbr!4v1717332000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer"
                  title="Google Maps Location - Sítio Peniel Nova Iguaçu RJ"
                />
              </div>
            </div>
          </div>

          {/* Col 3: Quick Links & Google Stats (3 Cols) */}
          <div className="md:col-span-3 space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-emerald-700 uppercase tracking-widest font-sans">
                Links Rápidos
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm font-sans font-medium text-stone-600">
                <li><a href="#home" className="hover:text-emerald-700 transition-colors">Voltar ao Topo</a></li>
                <li><a href="#sobre" className="hover:text-emerald-700 transition-colors">Sobre o Sítio</a></li>
                <li><a href="#projeto-escola" className="hover:text-emerald-700 transition-colors">Projeto Escolas</a></li>
                <li><a href="#galeria" className="hover:text-emerald-700 transition-colors">Galeria de Fotos</a></li>
                <li><a href="#videos" className="hover:text-emerald-700 transition-colors">Vídeos Demonstrativos</a></li>
                <li><a href="#depoimentos" className="hover:text-emerald-700 transition-colors">Avaliações do Google</a></li>
                <li><a href="#contato" className="hover:text-emerald-700 transition-colors">Solicitar Orçamento</a></li>
              </ul>
            </div>

            {/* Google Reviews rating score Footer Card */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2 shadow-sm">
              <div className="flex gap-1 items-center">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-xs font-bold font-sans text-stone-800">Google Meu Negócio</span>
              </div>
              <p className="text-[11px] text-stone-500 font-sans">
                Nota <strong className="text-stone-800">{settings.googleRatingStars}</strong> baseada em {settings.googleReviewCount} avaliações reais.
              </p>
              <a 
                href={settings.googleReviewUrl}
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider flex items-center gap-1 hover:underline"
              >
                Escrever Avaliação
                <ExternalLink className="w-3 h-3 text-emerald-700" />
              </a>
            </div>
          </div>

        </div>

        {/* Deep Credits & Policies */}
        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 font-mono gap-4 text-center md:text-left">
          <p>
            &copy; {currentYear} Sítio Peniel. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 justify-center">
            <span className="flex items-center gap-1.5 font-sans">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Políticas de Privacidade</span>
            </span>
            <span className="font-sans">•</span>
            <span className="font-sans font-normal">Regulamento Termos e Condições</span>
          </div>
          <p className="text-[10px] font-sans pb-12 sm:pb-0">
            Nova Iguaçu (Tinguá) - Baixada Fluminense - RJ
          </p>
        </div>

      </div>

      {/* FLOATING GREEN ORANGE BUDDY SCREEN WIDGET FOR WHATSAPP CTAs */}
      {/* Pulse effect button */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-2.5 pointer-events-auto">
        {/* Balloon Speech Bubble */}
        <div className="bg-amber-400 text-stone-900 text-[10px] sm:text-xs font-extrabold py-2 px-4 rounded-xl shadow-xl border border-amber-300 relative animate-pulse flex items-center gap-1.5 select-none leading-none">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-650 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-650"></span>
          </span>
          <span>POUCAS VAGAS DISPONIVEIS, AGENDE JÁ A SUA.</span>
          {/* Arrow indicator */}
          <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-amber-400 rotate-45 border-r border-b border-amber-300"></div>
        </div>

        <a 
          href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=Ol%C3%A1%21+Gostaria+de+um+or%C3%A7amento+para+o+S%C3%ADtio+Peniel%21`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-wide py-3 px-5 sm:px-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 select-none animate-bounce"
        >
          {/* WhatsApp logo custom icon or chat icon */}
          <svg className="w-5 h-5 fill-current shrink-0 text-emerald-100" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 2.82 1.45 4.8 1.45 5.58 0 10.12-4.506 10.122-10.052.001-2.686-1.04-5.213-2.93-7.108C16.73 1.55 14.212.503 11.998.503 6.42.503 1.885 5.011 1.883 10.559c0 1.907.493 3.126 1.42 4.72l-.994 3.63 3.738-.956z" />
          </svg>
          <span className="shadow-sm">Pedir Orçamento Now</span>
          
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 text-stone-900 rounded-full text-[9px] font-extrabold flex items-center justify-center animate-ping">1</span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 text-stone-900 rounded-full text-[9px] font-extrabold flex items-center justify-center">1</span>
        </a>
      </div>
    </footer>
  );
}
