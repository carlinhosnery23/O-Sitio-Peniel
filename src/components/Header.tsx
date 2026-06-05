import React, { useState, useEffect } from 'react';
import { Menu, X, CalendarDays, Key, Settings } from 'lucide-react';
import LogoPeniel from './LogoPeniel';

interface HeaderProps {
  onOpenAdmin: () => void;
  hasLeads: boolean;
}

export default function Header({ onOpenAdmin, hasLeads }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll event detector to add a soft background in the header on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Projeto Escolas', href: '#projeto-escola' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Vídeos', href: '#videos' },
    { name: 'Avaliações', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header 
      className="absolute top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-stone-200/80 h-[62px] flex items-center shadow-sm"
      id="header-navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full h-full">
        {/* Branding Logo */}
        <a href="#home" className="flex items-center shrink-0">
          <LogoPeniel 
            size="sm" 
            variant="color" 
            className="transition-transform hover:scale-105"
          />
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-stone-800 hover:text-emerald-700 font-sans text-[13px] font-bold uppercase tracking-wider transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Action Buttons (CTA + Secret Admin Link) */}
        <div className="hidden md:flex items-center gap-3">
          {/* Admin toggle */}
          <button 
            onClick={onOpenAdmin}
            className="relative p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-950 rounded-full border border-stone-200 transition-all cursor-pointer group"
            title="Administração do Site"
          >
            <Settings className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
            {hasLeads && (
              <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white animate-ping" />
            )}
          </button>

          {/* Primary CTA */}
          <a
            href="#contato"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full border border-emerald-500/30 transition-all hover:shadow-lg hover:shadow-emerald-950/20 flex items-center gap-1.5"
          >
            <CalendarDays className="w-3 h-3 text-emerald-200" />
            Pedir Orçamento
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Admin toggle */}
          <button 
            onClick={onOpenAdmin}
            className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full border border-stone-200 transition-all"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg border border-stone-200 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-stone-50 border-b border-stone-200 animate-fade-in py-5 px-4 shadow-xl">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-stone-800 hover:text-emerald-600 font-sans text-sm font-bold uppercase tracking-wide py-1 px-2 border-b border-stone-100"
              >
                {link.name}
              </a>
            ))}
            
            {/* Primary CTA mobile */}
            <a
              href="#contato"
              onClick={() => setIsOpen(false)}
              className="mt-2 w-full text-center bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-full flex items-center justify-center gap-2"
            >
              <CalendarDays className="w-4 h-4 text-emerald-200" />
              Pedir Orçamento Agora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
