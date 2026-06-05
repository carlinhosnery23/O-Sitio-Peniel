import React from 'react';
import { Users, Home, Tent, ShieldCheck, Waves, Trophy, Award, Landmark } from 'lucide-react';
import OrnamentalDivider from './OrnamentalDivider';

export default function About() {
  const highlights = [
    {
      icon: <Users className="w-7 h-7 text-emerald-800 group-hover:text-amber-300 transition-colors duration-300" />,
      title: 'Capacidade Ampla',
      desc: 'Espaço ideal para eventos de pequeno a grande porte. Acomoda confortavelmente até 250 convidados com excelente conforto e circulação.',
      keywords: 'sítio com espaço para eventos'
    },
    {
      icon: <Waves className="w-7 h-7 text-emerald-800 group-hover:text-amber-300 transition-colors duration-300" />,
      title: 'Lazer Completo',
      desc: 'Piscina gigante de água cristalina, campo de futebol gramado oficial, playground infantil completo, e salão de jogos (totó e sinuca).',
      keywords: 'sítio com piscina Nova Iguaçu (Tinguá)'
    },
    {
      icon: <Home className="w-7 h-7 text-emerald-800 group-hover:text-amber-300 transition-colors duration-300" />,
      title: 'Estrutura de Ponta',
      desc: 'Suítes confortáveis com camas limpas para hospedagem, cozinha industrial com fogão e geladeiras, banheiros modernos e vestiários novos.',
      keywords: 'sítio para festa Rio de Janeiro'
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-emerald-800 group-hover:text-amber-300 transition-colors duration-300" />,
      title: 'Segurança & Acesso',
      desc: 'Área totalmente monitorada, portão fechado para privacidade, estacionamento amplo interno seguro e acesso fácil por vias principais de Nova Iguaçu (Tinguá).',
      keywords: 'Sítio Peniel Nova Iguaçu (Tinguá)'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-[#FAF6F0] relative overflow-hidden">
      {/* Decorative leafy branch or abstract visual */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl pointer-events-none opacity-50" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-amber-50 rounded-full blur-3xl pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Head description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-emerald-800 font-sans text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-[2px] bg-emerald-800 inline-block"></span>
              Conheça o Nosso Paraíso
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold font-serif text-stone-900 tracking-tight leading-tight">
              O espaço perfeito para o seu evento ou fim de semana em família
            </h2>
            <div className="pt-2 flex justify-start">
              <OrnamentalDivider className="opacity-70 scale-90 origin-left" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-stone-700 text-base sm:text-lg sm:leading-relaxed lg:text-lg lg:leading-relaxed font-sans">
            <p>
              Se você está procurando um <strong className="text-emerald-900 font-bold">sítio para festa Rio de Janeiro</strong> ou deseja encontrar o melhor <strong className="text-emerald-900 font-bold">aluguel de sítio Nova Iguaçu (Tinguá)</strong>, o <strong className="text-emerald-900 font-bold">Sítio Peniel Nova Iguaçu (Tinguá)</strong> é a sua escolha ideal! Localizado em meio à tranquilidade de Nova Iguaçu (Tinguá), RJ, nosso espaço combina a harmonia silenciosa da natureza com uma infraestrutura de alto gabarito.
            </p>
            <p>
              Oferecemos um completo <strong className="text-emerald-900 font-bold">sítio recreativo perto de mim</strong> com tudo que você e seus convidados precisam para celebrar momentos marcantes. Seja para realizar um deslumbrante <strong className="text-emerald-900 font-bold">sítio para casamento RJ</strong> sob a luz dourada do campo, divertir-se em um exuberante <strong className="text-emerald-900 font-bold">sítio para aniversários</strong> e casamentos, ou <strong className="text-emerald-900 font-bold">alugar sítio fim de semana RJ</strong> para descansar com a família, nós garantimos conforto absoluto.
            </p>
            <p>
              Aqui no <strong className="text-emerald-900 font-bold">Sítio Peniel (Tinguá)</strong> o seu evento é único! Desfrute de um belíssimo <strong className="text-emerald-900 font-bold">sítio com piscina Nova Iguaçu (Tinguá)</strong>, que entrega ampla área gourmet, salões integrados e todo apoio que o seu buffet precisa para servir o melhor aos seus convidados com segurança máxima.
            </p>
          </div>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-md hover:shadow-lg hover:border-emerald-200 transition-all group duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="bg-emerald-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-800 group-hover:scale-110 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 font-serif mb-3">{item.title}</h3>
                <p className="text-sm text-stone-600 font-sans leading-relaxed mb-6">{item.desc}</p>
              </div>
              
              {/* Invisible tag for raw SEO indexing weighting inside markup structure */}
              <div className="mt-auto pt-2">
                <span className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full font-semibold font-sans inline-block">
                  {item.keywords}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mini stats banner */}
        <div className="mt-16 bg-gradient-to-r from-emerald-900 to-emerald-950 rounded-3xl p-8 sm:p-12 text-white border border-emerald-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute right-0 bottom-0 w-80 h-80 opacity-10 bg-radial-gradient from-white to-transparent pointer-events-none" />
          
          <div className="space-y-2 max-w-lg text-center md:text-left">
            <span className="text-amber-400 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 justify-center md:justify-start">
              <Award className="w-4 h-4 text-amber-400" />
              Sítio para Eventos RJ em Destaque
            </span>
            <h3 className="text-xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Procurando um sítio com espaço para eventos perto de você?
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm font-sans leading-relaxed">
              O Sítio Peniel é ideal para festas, casamentos, formaturas, confraternizações de empresas e retiros religiosos. Venha passar dias inesquecíveis!
            </p>
          </div>

          <div className="shrink-0">
            <a 
              href="#contato"
              className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-sans text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-full border border-amber-300/30 transition-all hover:scale-105 inline-block text-center shadow-lg"
            >
              Consultar Datas Disponíveis
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
