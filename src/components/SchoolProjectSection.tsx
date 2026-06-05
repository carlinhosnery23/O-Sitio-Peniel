import React from 'react';
import { 
  BookOpen, 
  Sprout, 
  PawPrint, 
  Users, 
  Brain, 
  Target, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Instagram, 
  Youtube, 
  BookOpenText,
  GraduationCap
} from 'lucide-react';

export default function SchoolProjectSection() {
  const pillars = [
    { title: "Educação Ambiental", desc: "Práticas e discussões para a conscientização sobre o meio ambiente." },
    { title: "Zoologia", desc: "Conhecimento sobre diferentes espécies, biologia de répteis, aves e mamíferos." },
    { title: "Biodiversidade", desc: "Estudo da variedade da fauna e flora e os elos da teia alimentar." },
    { title: "Fauna e Conservação", desc: "A importância de respeitar e conservar a vida animal nativa e exótica." },
    { title: "Recursos Naturais", desc: "Aprendizado focado no uso consciente da água, solo e energia." },
    { title: "Sustentabilidade", desc: "Vivências de redução de resíduos e atitudes ecológicas cotidianas." },
    { title: "Respeito aos Animais", desc: "Contato seguro e ético gerando empatia e afeto." },
    { title: "Consciência Ecológica", desc: "Formação de cidadãos conscientes do seu papel para o futuro." }
  ];

  const benefits = [
    { 
      icon: <BookOpen className="w-6 h-6 text-emerald-800" />, 
      title: "Complementação Escolar", 
      desc: "Conteúdo curricular vivenciado de forma interativa e enriquecedora fora do papel." 
    },
    { 
      icon: <Sprout className="w-6 h-6 text-emerald-800" />, 
      title: "Consciência Ambiental", 
      desc: "Formação integral focada nos novos desafios ecológicos contemporâneos." 
    },
    { 
      icon: <PawPrint className="w-6 h-6 text-emerald-800" />, 
      title: "Zoologia Prática", 
      desc: "Estudo real dos animais com especialistas, tirando mitos e preconceitos." 
    },
    { 
      icon: <Users className="w-6 h-6 text-emerald-800" />, 
      title: "Integração & Socialização", 
      desc: "Trabalho em grupo e convívio harmonioso entre estudantes e seus educadores." 
    },
    { 
      icon: <Brain className="w-6 h-6 text-emerald-800" />, 
      title: "Pensamento Crítico", 
      desc: "Instigar perguntas científicas e reflexão sobre a ação humana na natureza." 
    },
    { 
      icon: <Target className="w-6 h-6 text-emerald-800" />, 
      title: "Alinhado à BNCC", 
      desc: "Roteiros didáticos que somam diretamente aos objetivos pedagógicos anuais da escola." 
    }
  ];

  return (
    <section id="projeto-escola" className="py-24 bg-gradient-to-b from-stone-50 via-emerald-50/20 to-stone-100 relative overflow-hidden">
      {/* Background organic curves or decorations */}
      <div className="absolute top-0 right-0 -transtone-y-12 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-150 text-emerald-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200/50">
            <GraduationCap className="w-4 h-4 text-emerald-800" />
            Parceria Cidadã • Sítio Peniel & Instituto Rubio
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-stone-900 tracking-tight leading-tight">
            Educação Ambiental e Zoologia na Prática
          </h2>
          <p className="text-amber-800 font-bold uppercase tracking-widest text-[11px] sm:text-xs mt-3 select-none">
            O PROJETO QUE ESTÁ ENCANTANDO ESCOLAS NO SÍTIO PENIEL
          </p>
          
          <div className="w-16 h-1 bg-emerald-700/60 mx-auto mt-6 rounded-full" />
          
          <p className="text-lg sm:text-xl text-stone-700 font-sans mt-6 leading-relaxed">
            Em um mundo cada vez mais conectado às telas e distante da natureza, proporcionar experiências reais de aprendizado tornou-se uma das maiores necessidades da educação moderna.
          </p>
        </div>

        {/* Dynamic Split Visual Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl sm:text-3.5xl font-extrabold font-serif text-stone-900 tracking-tight leading-tight">
              Aprender faz muito mais sentido quando se vive a experiência
            </h3>
            
            <p className="text-stone-700 font-sans leading-relaxed text-base sm:text-lg">
              O Sítio Peniel, em parceria com o <strong>Instituto Rubio</strong>, desenvolve um dos mais enriquecedores projetos de Educação Ambiental e Zoologia da região, recebendo dezenas de escolas cadastradas ao longo do ano para uma experiência que une conhecimento científico, diversão segura e profunda conscientização ecológica.
            </p>
            
            <p className="text-stone-700 font-sans leading-relaxed text-base sm:text-lg">
              Muito mais do que um simples passeio, o projeto transforma a teoria aprendida em sala de aula em uma vivência prática estimulante, despertando nos jovens o respeito genuíno pela biodiversidade.
            </p>

            <a 
              href="#contato"
              className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 mt-2"
            >
              Agendar Visita Escolar
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-1" />

          <div className="lg:col-span-6 bg-white border border-stone-200/80 p-6 sm:p-8 rounded-3xl shadow-xl relative">
            <div className="absolute -top-3 -right-3 bg-amber-400 text-stone-900 text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full shadow-md">
              Vivência Ao Vivo
            </div>
            
            <h4 className="text-xl font-bold font-serif text-stone-900 mb-6 border-b border-stone-100 pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-700 rounded-full" />
              Conceitos Fundamentais Explorados
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {pillars.map((pillar, index) => (
                <div key={index} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-1" />
                  <div>
                    <h5 className="text-sm sm:text-base font-extrabold text-stone-850 font-sans leading-tight">
                      {pillar.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-stone-600 font-sans mt-0.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Stats visual callout */}
        <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden mb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="lg:col-span-4 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-emerald-850 pb-6 lg:pb-0 lg:pr-8">
            <div className="text-4xl sm:text-5.5xl font-extrabold text-amber-400 font-serif">
              Dezenas
            </div>
            <p className="text-xs sm:text-sm font-sans uppercase tracking-wider text-stone-300 font-bold mt-1.5">
              de Escolas Cadastradas
            </p>
          </div>

          <div className="lg:col-span-8 text-center lg:text-left space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-amber-100 leading-tight">
              Um Projeto Que Já Impactou Centenas de Crianças
            </h3>
            <p className="text-stone-200 text-normal sm:text-lg font-sans leading-relaxed">
              A combinação perfeita entre natureza exuberante, lazer estruturado e ensino científico de alto nível faz de cada excursão uma experiência pedagógica transformadora. Além das explicações didáticas, os estudantes alimentam memórias de integração que fortalecem valores vitais de sustentabilidade humana e preservação da nossa biosfera para as próximas décadas.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3.5xl font-extrabold font-serif text-stone-900 tracking-tight">
              Benefícios e Respaldo Para as Escolas
            </h2>
            <p className="text-stone-600 font-sans text-base sm:text-lg mt-2">
              As instituições parceiras contam com toda a infraestrutura física de apoio e coordenação adaptada.
            </p>
            <div className="w-10 h-0.5 bg-emerald-800/40 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white/80 backdrop-blur-sm border border-stone-200/70 p-6 sm:p-7 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                id={`benefit-card-${index}`}
              >
                <div className="bg-emerald-100/60 p-3 rounded-xl w-fit mb-5">
                  {benefit.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold font-serif text-stone-900 mb-2">
                  {benefit.title}
                </h4>
                <p className="text-stone-600 text-sm sm:text-base font-sans leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Concluding CTA / Direct contacts block */}
        <div className="bg-white border border-stone-250 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-3 h-full bg-emerald-800" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] sm:text-xs font-extrabold text-emerald-850 uppercase tracking-widest bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1">
                FALE DIRETAMENTE CONOSCO
              </span>
              <h3 className="text-2xl sm:text-3.5xl font-extrabold font-serif text-stone-900 tracking-tight pt-1 leading-tight">
                Sua escola também pode fazer parte desta experiência
              </h3>
              <p className="text-stone-750 font-sans text-base sm:text-lg leading-relaxed font-normal">
                Se você é diretor, coordenador pedagógico, professor ou responsável por atividades educacionais extras, esta é a oportunidade de levar seus alunos a uma vivência memorável e alinhada às melhores práticas contemporâneas de ensino.
              </p>
              <p className="text-stone-600 font-sans text-xs sm:text-sm italic">
                🌳 Sítio Peniel & Instituto Rubio — Transformando conhecimento curricular em experiências reais de amor à vida selvagem e ao futuro do planeta.
              </p>
            </div>

            <div className="lg:col-span-5 bg-stone-50 border border-stone-200 rounded-2xl p-6 space-y-4">
              <h4 className="text-xs font-extrabold text-stone-700 uppercase tracking-wider mb-2">
                Canais de Atendimento e Consulta:
              </h4>

              <div className="space-y-3">
                {/* Whatsapp Link */}
                <a 
                  href="https://wa.me/5521979499598?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20Projeto%20Pedag%C3%B3gico%20de%20Educa%C3%A7%C3%A3o%20Ambiental%20e%20Zoologia%20"
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-3 bg-emerald-50 border border-emerald-120 hover:bg-emerald-100 text-emerald-900 p-3 rounded-xl transition-all text-xs sm:text-sm font-semibold"
                >
                  <Phone className="w-5 h-5 text-emerald-700 shrink-0" />
                  <div className="text-left">
                    <div className="text-[10px] text-stone-500 uppercase leading-none">WhatsApp Oficial</div>
                    <div>(21) 97949-9598</div>
                  </div>
                </a>

                {/* Social links row */}
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold font-sans">
                  
                  {/* Instagram */}
                  <a 
                    href="https://www.instagram.com/ositiopeniel/" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="flex flex-col items-center justify-center p-2 bg-white border border-stone-200 rounded-xl hover:border-stone-400 transition-colors gap-1 text-stone-800"
                  >
                    <Instagram className="w-4 h-4 text-emerald-850" />
                    <span>Instagram</span>
                  </a>

                  {/* YouTube */}
                  <a 
                    href="https://www.youtube.com/@ositiopeniel" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="flex flex-col items-center justify-center p-2 bg-white border border-stone-200 rounded-xl hover:border-stone-400 transition-colors gap-1 text-stone-800"
                  >
                    <Youtube className="w-4 h-4 text-rose-600" />
                    <span>YouTube</span>
                  </a>

                  {/* Blog */}
                  <a 
                    href="https://ositiopeniel.blogspot.com/" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="flex flex-col items-center justify-center p-2 bg-white border border-stone-200 rounded-xl hover:border-stone-400 transition-colors gap-1 text-stone-800"
                  >
                    <BookOpenText className="w-4 h-4 text-amber-700" />
                    <span>Blog Oficial</span>
                  </a>

                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
