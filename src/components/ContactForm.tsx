import React, { useState } from 'react';
import { Mail, Phone, Calendar, Sparkles, MessageSquare, Check, ArrowRight, Hourglass } from 'lucide-react';
import { Lead } from '../types';
import OrnamentalDivider from './OrnamentalDivider';

interface ContactFormProps {
  onAddLead: (lead: Omit<Lead, 'id' | 'submittedAt'>) => void;
  whatsappNumber: string;
}

export default function ContactForm({ onAddLead, whatsappNumber }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    eventType: 'Casamento',
    message: '',
    approxPeople: '',
    hasVisitedOthers: 'Estou iniciando minha pesquisa',
    isDecisionMaker: 'Sim',
    planToReserve: 'Sim, pretendo reservar caso goste'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdLead, setCreatedLead] = useState<Omit<Lead, 'id' | 'submittedAt'> | null>(null);

  const eventTypes = [
    'Casamento',
    'Aniversário ou Festa de 15 Anos',
    'Retiro de Igreja ou Palestra',
    'Festa de Empresa ou Confraternização',
    'Visitas Recreativas / Lazer de Fim de Semana',
    'Outros Eventos Especiais'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict verification
    if (!formData.name || !formData.phone || !formData.date || !formData.approxPeople) {
      alert('Por favor, preencha as informações obrigatórias (Nome, Telefone, Data Pretendida e Quantidade de Pessoas).');
      return;
    }

    // Capture and submit
    onAddLead(formData);
    setCreatedLead({ ...formData });
    setIsSubmitted(true);

    // Reset Form
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      eventType: 'Casamento',
      message: '',
      approxPeople: '',
      hasVisitedOthers: 'Estou iniciando minha pesquisa',
      isDecisionMaker: 'Sim',
      planToReserve: 'Sim, pretendo reservar caso goste'
    });
  };

  const handleOpenWhatsAppDirect = () => {
    if (!createdLead) return;
    
    // Format date beautifully
    const formattedDate = new Date(createdLead.date + 'T00:00:00').toLocaleDateString('pt-BR');
    
    const msg = `Olá! Seja bem-vindo(a).

Obrigado pelo interesse em nosso sítio.

Para que eu possa verificar disponibilidade e passar todas as informações, me informe:

👤 *Solicitante:* ${createdLead.name}
📅 *Data desejada:* ${formattedDate}
👨‍👩‍👧‍👦 *Quantidade aproximada de pessoas:* ${createdLead.approxPeople || 'Não informado'}
🎉 *Tipo de evento:* ${createdLead.eventType}
🔎 *Já visitou outros sítios?* ${createdLead.hasVisitedOthers}
👑 *Responsável pela decisão final?* ${createdLead.isDecisionMaker}
📅 *Pretende reservar nos próximos dias?* ${createdLead.planToReserve}
💬 *Detalhes / Mensagem:* ${createdLead.message || 'Sem observações'}

Retornarei o mais rápido possível com todos os detalhes.`;

    const encodedMsg = encodeURIComponent(msg);
    const url = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodedMsg}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf6f0]/30 to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Informatives and Value props - Left Block (5 Col) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#FAF6F0] p-8 sm:p-10 rounded-3xl border border-stone-200/80 shadow-inner">
            <div className="space-y-4">
              <span className="text-emerald-800 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-800" />
                Orçamento Rápido em Poucos Cliques
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight leading-none">
                Reserve sua Data no Sítio Peniel
              </h2>
              <OrnamentalDivider className="opacity-60 scale-90 origin-left" />
              <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed">
                As vagas para <strong className="text-emerald-950 font-bold">alugar sítio fim de semana em Nova Iguaçu (Tinguá)</strong> e feriados prolongados costumam se esgotar rapidamente. Preencha ao lado para que possamos catalogar seus dados e desenhar uma proposta customizada para o seu orçamento.
              </p>
            </div>

            {/* Quick check benefits */}
            <div className="space-y-4 py-6 border-y border-stone-200/80">
              <div className="flex gap-3 items-start">
                <div className="bg-emerald-100 p-1 rounded-full text-emerald-800 shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Resposta em até 2 horas</h4>
                  <p className="text-[11px] text-stone-500 leading-snug">Nossa equipe responderá sua cotação diretamente via WhatsApp ou e-mail.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="bg-emerald-100 p-1 rounded-full text-emerald-800 shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Flexibilidade de Pagamento</h4>
                  <p className="text-[11px] text-stone-500 leading-snug">Parcelamentos facilitados no boleto ou cartão para casamentos e formaturas.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="bg-emerald-100 p-1 rounded-full text-emerald-800 shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Visita Técnica Agendada</h4>
                  <p className="text-[11px] text-stone-500 leading-snug">Agende um café conosco para conhecer as instalações físicas antes de assinar.</p>
                </div>
              </div>
            </div>

            {/* Address snippet review */}
            <div className="bg-emerald-950 p-4 rounded-2xl text-white border border-emerald-800 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">LOCAL DO SÍTIO</p>
                <p className="text-xs font-bold font-serif leading-tight">Cidade Jardim Estoril</p>
                <p className="text-[10px] text-stone-300 font-sans">Nova Iguaçu (Tinguá) - RJ</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center font-serif text-amber-300 font-extrabold text-lg shadow">
                P
              </div>
            </div>
          </div>

          {/* Submission and Form - Right Block (7 Col) */}
          <div className="lg:col-span-7 flex flex-col justify-center bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-md">
            
            {isSubmitted ? (
              // Success Screen Card
              <div className="text-center py-12 space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-inner border border-emerald-250">
                  <Check className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-serif text-stone-900 tracking-tight leading-none">
                    Solicitação Registrada!
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm font-sans max-w-md mx-auto">
                    Excelente, <strong>{createdLead?.name}</strong>. Seus dados foram guardados no sistema. Para acelerar o envio do orçamento e garantir prioridade de cotação na data solicitada, clique no botão abaixo para conversar conosco no WhatsApp agora:
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <button
                    onClick={handleOpenWhatsAppDirect}
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase tracking-wider py-4 px-8 rounded-full shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-2 transition-transform hover:scale-105 cursor-pointer"
                  >
                    <span>Falar no WhatsApp Agora</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="w-full sm:w-auto bg-stone-100 hover:bg-stone-200 border text-stone-600 font-sans text-[11px] font-bold uppercase tracking-wider py-4 px-6 rounded-full transition-colors cursor-pointer"
                  >
                    Voltar ao Formulário
                  </button>
                </div>
              </div>
            ) : (
              // Contact Entry Form
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-lg font-bold font-serif text-stone-900 border-b pb-2 mb-4">Pedir Orçamento Personalizado</h3>

                {/* Name */}
                <div>
                  <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Seu Nome Completo *</label>
                  <input 
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium"
                    placeholder="Ex: Roberta da Silva Santos"
                  />
                </div>

                {/* Grid Core info: Phone, Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Telefone WhatsApp *</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                      <input 
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium"
                        placeholder="Ex: (21) 99999-9999"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Endereço de E-mail</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                      <input 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium"
                        placeholder="Ex: seuemail@exemplo.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Grid Event details: EventType, Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* EventType */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Estilo do Evento</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium bg-white"
                    >
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date target */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Data Pretendida *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-emerald-800" />
                      <input 
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Grid Audience & Research qualifier */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Guest count */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Quantidade aproximada de pessoas *</label>
                    <input 
                      type="text"
                      required
                      value={formData.approxPeople}
                      onChange={(e) => setFormData({ ...formData, approxPeople: e.target.value })}
                      className="w-full px-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium"
                      placeholder="Ex: 100 convidados"
                    />
                  </div>

                  {/* Research Stage */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Já visitou outros sítios ou iniciando?</label>
                    <select
                      value={formData.hasVisitedOthers}
                      onChange={(e) => setFormData({ ...formData, hasVisitedOthers: e.target.value })}
                      className="w-full px-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium bg-white"
                    >
                      <option value="Estou iniciando minha pesquisa">Estou iniciando minha pesquisa</option>
                      <option value="Já visitei outros sítios">Já visitei outros sítios</option>
                    </select>
                  </div>
                </div>

                {/* Grid Decision maker & Urgency */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Decision Maker */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Responsável pela decisão final?</label>
                    <select
                      value={formData.isDecisionMaker}
                      onChange={(e) => setFormData({ ...formData, isDecisionMaker: e.target.value })}
                      className="w-full px-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium bg-white"
                    >
                      <option value="Sim">Sim, sou o responsável final</option>
                      <option value="Não, mas participo da escolha">Não, mas participo da escolha</option>
                      <option value="Estamos decidindo em família/casal">Estamos decidindo em família/casal</option>
                    </select>
                  </div>

                  {/* Reserve Intent */}
                  <div>
                    <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Caso goste, pretende reservar logo?</label>
                    <select
                      value={formData.planToReserve}
                      onChange={(e) => setFormData({ ...formData, planToReserve: e.target.value })}
                      className="w-full px-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium bg-white"
                    >
                      <option value="Sim, pretendo reservar caso goste">Sim, pretendo reservar caso goste</option>
                      <option value="Ainda estou avaliando prazos">Ainda estou avaliando prazos</option>
                      <option value="Depende de orçamento e condições">Depende de orçamento e condições</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[11px] font-extrabold text-stone-750 uppercase mb-1">Observações ou Dúvidas</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                    <textarea 
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={3}
                      className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-xs sm:text-sm font-medium"
                      placeholder="Ex: Gostaria de saber se o sítio possui acomodações para 30 pessoas pernoitarem..."
                    />
                  </div>
                </div>

                {/* Required marker note */}
                <p className="text-[10px] text-stone-400 text-right font-sans">*Campos obrigatórios de preenchimento</p>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase tracking-wider py-4 px-6 rounded-xl border border-emerald-500/20 shadow hover:scale-102 transition-all cursor-pointer"
                >
                  Enviar Solicitação de Orçamento
                </button>
              </form>
            )}

          </div>
          
        </div>

      </div>
    </section>
  );
}
