import React, { useState, useRef, useEffect } from 'react';
import { 
  Settings, X, Save, Upload, Download, Trash, Check, 
  Layers, Image as ImageIcon, Video, Star, Users, Phone, Mail, 
  ExternalLink, FileSpreadsheet, Lock, Sparkles, RefreshCw
} from 'lucide-react';
import { LandingSettings, VideoSettings, GalleryImage, Lead } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: LandingSettings;
  onSaveSettings: (settings: LandingSettings) => void;
  videos: VideoSettings;
  onSaveVideos: (videos: VideoSettings) => void;
  gallery: GalleryImage[];
  onSaveGallery: (gallery: GalleryImage[]) => void;
  leads: Lead[];
  onClearLeads: () => void;
}

// Helper function to resize and compress uploaded images to prevent exceeding localStorage quota size limits
const compressAndResizeImage = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        // Max dimension limit is 800px (ideal for crystal clear web slider resolution yet lightweight)
        const MAX_DIM = 800;
        if (width > height) {
          if (width > MAX_DIM) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          }
        } else {
          if (height > MAX_DIM) {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target?.result as string); // fallback to raw string if 2d context not available
          return;
        }
        
        ctx.drawImage(img, 0, 0, width, height);
        // Compress as JPEG to highly efficient quality 0.5 (very lightweight ~25kb, pristine retina resolution)
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.5);
        resolve(compressedBase64);
      };
      img.onerror = () => {
        resolve(event.target?.result as string); // fallback to raw reader results
      };
    };
    reader.onerror = () => {
      resolve('');
    };
    reader.readAsDataURL(file);
  });
};

export default function AdminPanel({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  videos,
  onSaveVideos,
  gallery,
  onSaveGallery,
  leads,
  onClearLeads
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'gallery' | 'videos' | 'leads'>('general');
  const [gallerySubTab, setGallerySubTab] = useState<'presentation' | 'recent_event'>('presentation');
  const [tempSettings, setTempSettings] = useState<LandingSettings>({ ...settings });
  const [tempVideos, setTempVideos] = useState<VideoSettings>({ ...videos });
  const [tempGallery, setTempGallery] = useState<GalleryImage[]>([...gallery]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [editImageIndex, setEditImageIndex] = useState<number | null>(null);
  const [selectedImageIds, setSelectedImageIds] = useState<string[]>([]);
  const [newlyAddedIds, setNewlyAddedIds] = useState<string[]>([]);

  // Synchronize internal states whenever the AdminPanel drawer opens or the underlying props update
  useEffect(() => {
    if (isOpen) {
      setTempSettings({ ...settings });
      setTempVideos({ ...videos });
      setTempGallery([...gallery]);
      setEditImageIndex(null);
      setSelectedImageIds([]);
      setNewlyAddedIds([]);
      setGallerySubTab('presentation');
    }
  }, [isOpen, settings, videos, gallery]);

  // File upload refs
  const galleryFileInputRef = useRef<HTMLInputElement>(null);
  const videoHorizontalRef = useRef<HTMLInputElement>(null);
  const videoVerticalRef = useRef<HTMLInputElement>(null);
  const newImageInputRef = useRef<HTMLInputElement>(null);
  const recentSlotFileInputRef = useRef<HTMLInputElement>(null);

  const [activeRecentSlotIndex, setActiveRecentSlotIndex] = useState<number | null>(null);

  const handleRecentSlotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeRecentSlotIndex !== null) {
      try {
        const compressedUrl = await compressAndResizeImage(file);
        if (compressedUrl) {
          const slotId = `recent-${activeRecentSlotIndex + 1}`;
          setTempGallery(prev => {
            const exists = prev.some(img => img.id === slotId);
            if (exists) {
              return prev.map(img => 
                img.id === slotId 
                  ? { ...img, url: compressedUrl, category: 'recent_event' } 
                  : img
              );
            } else {
              return [
                ...prev,
                {
                  id: slotId,
                  url: compressedUrl,
                  caption: file.name.split('.')[0]?.replace(/[_-]/g, ' ') || 'Novo Evento no Sítio Peniel',
                  alt: 'novo evento casamento ou retiro realizado no sitio peniel rj',
                  category: 'recent_event'
                }
              ];
            }
          });
        }
      } catch (err) {
        console.error("Erro ao subir imagem no slot:", err);
      }
    }
  };

  const updateSlotImage = (slotId: string, fields: Partial<GalleryImage>) => {
    setTempGallery(prev => {
      const exists = prev.some(item => item.id === slotId);
      if (exists) {
        return prev.map(img => img.id === slotId ? { ...img, ...fields } : img);
      } else {
        return [
          ...prev,
          {
            id: slotId,
            url: fields.url || '',
            caption: fields.caption || 'Novo Evento no Sítio Peniel',
            alt: fields.alt || 'novo evento casamento ou retiro realizado no sitio peniel rj',
            category: 'recent_event'
          }
        ];
      }
    });
  };

  const clearSlotImage = (slotId: string) => {
    setTempGallery(prev => prev.filter(img => img.id !== slotId));
  };

  const handleAddNewImage = () => {
    newImageInputRef.current?.click();
  };

  const handleAddNewImageFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileList = Array.from(files) as File[];
      const addedIds: string[] = [];
      const currentLength = tempGallery.length;
      
      // Process files sequentially to ensure clean base64 image generation
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        try {
          const compressedUrl = await compressAndResizeImage(file);
          if (compressedUrl) {
            const newId = `img-upload-${Date.now()}-${i}-${Math.floor(Math.random() * 1000)}`;
            const newImg: GalleryImage = {
              id: newId,
              url: compressedUrl,
              caption: file.name.split('.')[0]?.replace(/[_-]/g, ' ') || 'Foto do Sítio Peniel',
              alt: 'sitio com espaco para eventos nova iguacu',
              category: gallerySubTab
            };
            
            addedIds.push(newId);
            
            setTempGallery(prev => [...prev, newImg]);
          }
        } catch (err) {
          console.error("Erro ao compactar imagem:", err);
        }
      }

      if (addedIds.length > 0) {
        setNewlyAddedIds(prev => [...prev, ...addedIds]);
        // Set the active editing index to the first newly added image
        setEditImageIndex(currentLength);
      }
    }
  };

  if (!isOpen) return null;

  const handleSaveAll = () => {
    onSaveSettings(tempSettings);
    onSaveVideos(tempVideos);
    onSaveGallery(tempGallery);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
    }, 3000);
  };

  // Helper to standard format file loading (base64 with lightweight compression)
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedUrl = await compressAndResizeImage(file);
        if (compressedUrl) {
          setTempGallery(prev => {
            const newGallery = [...prev];
            if (newGallery[index]) {
              newGallery[index] = {
                ...newGallery[index],
                url: compressedUrl,
              };
            }
            return newGallery;
          });
        }
      } catch (err) {
        console.error("Erro ao subir imagem:", err);
      }
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'horizontal' | 'vertical') => {
    const file = e.target.files?.[0];
    if (file) {
      const videoURL = URL.createObjectURL(file);
      if (type === 'horizontal') {
        setTempVideos({
          ...tempVideos,
          horizontalType: 'file',
          horizontalFileUrl: videoURL,
        });
      } else {
        setTempVideos({
          ...tempVideos,
          verticalType: 'file',
          verticalFileUrl: videoURL,
        });
      }
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm('Deseja realmente restaurar todas as configurações originais do site?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleExportCSV = () => {
    if (leads.length === 0) return;
    
    // Create CSV content (handling Portuguese special characters)
    const headers = [
      'Id', 
      'Nome', 
      'Telefone', 
      'Email', 
      'Data Solicitada', 
      'Tipo Evento', 
      'Quantidade Pessoas', 
      'Pesquisa Outros Sitios', 
      'Responsavel Decisao', 
      'Pretende Reservar', 
      'Mensagem', 
      'Data Submissao'
    ];
    const csvRows = [
      headers.join(';'), // Use semi-colon for direct opening in Brazilian Excel
      ...leads.map(lead => [
        lead.id,
        `"${lead.name.replace(/"/g, '""')}"`,
        `"${lead.phone}"`,
        `"${lead.email}"`,
        `"${lead.date}"`,
        `"${lead.eventType}"`,
        `"${(lead.approxPeople || '').replace(/"/g, '""')}"`,
        `"${(lead.hasVisitedOthers || '').replace(/"/g, '""')}"`,
        `"${(lead.isDecisionMaker || '').replace(/"/g, '""')}"`,
        `"${(lead.planToReserve || '').replace(/"/g, '""')}"`,
        `"${(lead.message || '').replace(/"/g, '""')}"`,
        `"${lead.submittedAt}"`
      ].join(';'))
    ];
    
    const csvContent = '\ufeff' + csvRows.join('\n'); // Add BOM for Excel UTF-8 representation
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `leads_sitio_peniel_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="admin-panel-overlay">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Slide-over Content */}
      <div className="relative w-full max-w-4xl bg-white h-full shadow-2xl flex flex-col z-10 transition-transform-300">
        {/* Header */}
        <div className="p-6 bg-emerald-900 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-800 p-2 rounded-lg">
              <Settings className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">Ajustes & Administração</h2>
              <p className="text-xs text-stone-300">Personalize o conteúdo do Sítio Peniel em tempo real</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-emerald-800 rounded-full text-stone-200 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-emerald-100 border-b border-emerald-200 py-3 px-6 text-emerald-800 flex items-center gap-2 text-sm justify-between transition-all">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-200 p-1 rounded-full"><Check className="w-4 h-4 text-emerald-700" /></div>
              <span><strong>Sucesso:</strong> Alterações gravadas e salvas no navegador!</span>
            </div>
          </div>
        )}

        {/* Content Layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar Tabs */}
          <div className="w-64 bg-stone-50 border-r border-stone-200 flex flex-col justify-between">
            <div className="p-4 space-y-1">
              <button 
                onClick={() => setActiveTab('general')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 text-sm font-medium transition-all ${
                  activeTab === 'general' 
                    ? 'bg-emerald-50 text-emerald-950 border-l-4 border-emerald-800 shadow-sm' 
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Layers className="w-4 h-4" />
                Dados Gerais
              </button>
              <button 
                onClick={() => setActiveTab('gallery')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 text-sm font-medium transition-all ${
                  activeTab === 'gallery' 
                    ? 'bg-emerald-50 text-emerald-950 border-l-4 border-emerald-800 shadow-sm' 
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                Galeria ({tempGallery.length} {tempGallery.length === 1 ? 'foto' : 'fotos'})
              </button>
              <button 
                onClick={() => setActiveTab('videos')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 text-sm font-medium transition-all ${
                  activeTab === 'videos' 
                    ? 'bg-emerald-50 text-emerald-950 border-l-4 border-emerald-800 shadow-sm' 
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Video className="w-4 h-4" />
                Vídeos (horizontal/vertical)
              </button>
              <button 
                onClick={() => setActiveTab('leads')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between text-sm font-medium transition-all ${
                  activeTab === 'leads' 
                    ? 'bg-emerald-50 text-emerald-950 border-l-4 border-emerald-800 shadow-sm' 
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Users className="w-4 h-4" />
                  Leads & Central
                </span>
                {leads.length > 0 && (
                  <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                    {leads.length}
                  </span>
                )}
              </button>
            </div>

            {/* Reset Factory */}
            <div className="p-4 border-t border-stone-200">
              <button 
                onClick={handleResetDefaults}
                className="w-full py-2 px-3 hover:bg-red-50 text-red-650 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 border border-red-200 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Restaurar Padrão de Fábrica
              </button>
              <p className="text-[10px] text-stone-400 text-center mt-2">Apaga o localStorage local</p>
            </div>
          </div>

          {/* Form Fields Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 border-b pb-2 mb-4">Informações de Contato e Sociais</h3>
                  
                  {/* WhatsApp */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">Número de WhatsApp (destinatário leads)</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                      <input 
                        type="text" 
                        value={tempSettings.whatsappNumber} 
                        onChange={(e) => setTempSettings({ ...tempSettings, whatsappNumber: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-sm font-medium"
                        placeholder="Ex: 5521971485600 (Código país + DD + Número)"
                      />
                    </div>
                    <p className="text-[11px] text-stone-400 mt-1">Insira apenas números com 55 (Brasil) + DDD. Ex: 5521971485600.</p>
                  </div>

                  {/* Instagram Links */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">Endereço Perfil Instagram</label>
                    <div className="relative">
                      <ExternalLink className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                      <input 
                        type="text" 
                        value={tempSettings.instagramUrl} 
                        onChange={(e) => setTempSettings({ ...tempSettings, instagramUrl: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-sm font-medium"
                        placeholder="Ex: https://instagram.com/sitiopeniel_ni"
                      />
                    </div>
                  </div>

                  {/* Google Reviews */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">Link de Avaliações Google (para escrever avaliação)</label>
                    <div className="relative">
                      <Star className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                      <input 
                        type="text" 
                        value={tempSettings.googleReviewUrl} 
                        onChange={(e) => setTempSettings({ ...tempSettings, googleReviewUrl: e.target.value })}
                        className="w-full pl-9 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none text-sm font-medium"
                        placeholder="Ex: https://search.google.com/local/writereview?placeid=..."
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-stone-900 border-b pb-2 mb-4">Métricas do Google Meu Negócio</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">Nota Estrelas (0.0 a 5.0)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        min="1" 
                        max="5"
                        value={tempSettings.googleRatingStars} 
                        onChange={(e) => setTempSettings({ ...tempSettings, googleRatingStars: parseFloat(e.target.value) || 5.0 })}
                        className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 outline-none text-sm font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">Quantidade de Avaliações</label>
                      <input 
                        type="number" 
                        value={tempSettings.googleReviewCount} 
                        onChange={(e) => setTempSettings({ ...tempSettings, googleReviewCount: parseInt(e.target.value) || 1 })}
                        className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 outline-none text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                  <div className="flex gap-2 text-amber-800 text-xs font-semibold items-center mb-1">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>DICA DE CONVERSÃO:</span>
                  </div>
                  <p className="text-xs text-amber-900">
                    Insira o link correto do seu Google Meu Negócio para capturar os depoimentos reais de seus clientes. Quanto mais próximo de 5 estrelas e quanto mais depoimentos o site mostrar, maior será a conversão de novos contatos!
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'gallery' && (
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 mb-4 gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">
                      {gallerySubTab === 'presentation' 
                        ? `Gerenciar Fotos de Apresentação (${tempGallery.filter(img => img.category !== 'recent_event').length})` 
                        : 'Configuração dos Eventos Recentes (6 Campos Fixos)'}
                    </h3>
                    <p className="text-xs text-stone-500">
                      {gallerySubTab === 'presentation' 
                        ? 'Envie ou insira fotos para a galeria geral de Infraestrutura e Lazer (máximo de 12 exibidas).' 
                        : 'Escolha exatamente onde posicionar as imagens de eventos/novidades nas 6 vagas da tela principal.'}
                    </p>
                  </div>
                  {gallerySubTab === 'presentation' && (
                    <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                      <input 
                        type="file" 
                        accept="image/*"
                        multiple
                        ref={newImageInputRef}
                        onChange={handleAddNewImageFiles}
                        className="hidden"
                      />
                      <button 
                        type="button"
                        onClick={handleAddNewImage}
                        className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Upload className="w-4 h-4 text-emerald-300" />
                        Incluir Fotos (PC/Celular)
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          const newId = `img-url-${Date.now()}`;
                          const newImg: GalleryImage = {
                            id: newId,
                            url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
                            caption: 'Lagoa, Jardins ou Piscina do Sítio',
                            alt: 'Lazer completo sitio para alugar nova iguacu',
                            category: 'presentation'
                          };
                          setTempGallery(prev => {
                            const updated = [...prev, newImg];
                            setEditImageIndex(updated.length - 1);
                            return updated;
                          });
                          setNewlyAddedIds(prev => [...prev, newId]);
                        }}
                        className="w-full sm:w-auto bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        Incluir por Link URL
                      </button>
                    </div>
                  )}
                </div>

                {/* Subtabs for separate galleries */}
                <div className="flex border-b border-stone-200 mb-6 bg-stone-105 p-1.5 rounded-xl gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setGallerySubTab('presentation');
                      setEditImageIndex(null);
                      setSelectedImageIds([]);
                    }}
                    className={`flex-1 py-3 px-4 rounded-lg font-sans text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${
                      gallerySubTab === 'presentation'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      gallerySubTab === 'presentation' ? 'bg-emerald-800 text-emerald-100' : 'bg-stone-200 text-stone-600'
                    }`}>
                      {tempGallery.filter(img => img.category !== 'recent_event').length}
                    </span>
                    Apresentação Geral (Máx 12)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGallerySubTab('recent_event');
                      setEditImageIndex(null);
                      setSelectedImageIds([]);
                    }}
                    className={`flex-1 py-3 px-4 rounded-lg font-sans text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${
                      gallerySubTab === 'recent_event'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      gallerySubTab === 'recent_event' ? 'bg-emerald-800 text-emerald-100' : 'bg-stone-200 text-stone-600'
                    }`}>
                      {tempGallery.filter(img => img.category === 'recent_event').length}
                    </span>
                    Eventos Recentes / Novidades (Máx 6)
                  </button>
                </div>

                {/* Presentation Subtab View */}
                {gallerySubTab === 'presentation' && (
                  <div>
                    {/* Limits warning banners */}
                    {tempGallery.filter(img => img.category !== 'recent_event').length > 12 && (
                      <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-center gap-1.5 font-medium">
                        <span>⚠️ Você tem {tempGallery.filter(img => img.category !== 'recent_event').length} fotos de apresentação cadastradas, mas apenas as 12 primeiras serão exibidas na galeria de apresentação. As demais ficarão guardadas.</span>
                      </div>
                    )}

                    {/* Newly Added Highlight Helper Banner */}
                    {newlyAddedIds.length > 0 && (
                      <div className="mb-4 bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="flex items-center gap-2">
                          <div className="bg-emerald-500 text-white rounded-full p-1 animate-pulse">
                            <Check className="w-4 h-4" strokeWidth={3} />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-emerald-950 uppercase">Você incluiu {newlyAddedIds.length} novas fotos!</h4>
                            <p className="text-[11px] text-emerald-800 font-medium">Veja o destaque abaixo nas fotos. Selecione qualquer miniatura para personalizar os textos ou SEO.</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const firstNewIdx = tempGallery.findIndex(img => newlyAddedIds.includes(img.id));
                              if (firstNewIdx !== -1) {
                                setEditImageIndex(firstNewIdx);
                              }
                            }}
                            className="text-[11px] font-bold bg-emerald-700 hover:bg-emerald-800 text-white py-1.5 px-3 rounded-lg transition-colors cursor-pointer"
                          >
                            Editar Recém-Incluídas
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewlyAddedIds([])}
                            className="text-[11px] font-semibold text-stone-500 hover:text-stone-700 py-1.5 px-2 transition-colors cursor-pointer"
                          >
                            Dispensar Destacados
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Bulk Actions Console */}
                    {(() => {
                      const visibleInSubTab = tempGallery.filter(img => img.category !== 'recent_event');
                      const visibleIds = visibleInSubTab.map(img => img.id);
                      const selectedVisibleIds = selectedImageIds.filter(id => visibleIds.includes(id));
                      const isAllSelected = visibleIds.length > 0 && visibleIds.every(id => selectedImageIds.includes(id));

                      return (
                        <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-50 border border-stone-200/80 rounded-xl p-3 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">Ações em Massa (Aprovação):</span>
                            {selectedVisibleIds.length > 0 ? (
                              <span className="bg-red-50 text-red-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-red-200 animate-pulse">
                                {selectedVisibleIds.length} selecionadas para excluir
                              </span>
                            ) : (
                              <span className="text-stone-500 text-xs font-medium">Nenhuma foto de apresentação marcada. Use os círculos para marcar.</span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (isAllSelected) {
                                  setSelectedImageIds(prev => prev.filter(id => !visibleIds.includes(id)));
                                } else {
                                  setSelectedImageIds(prev => {
                                    const distinct = new Set([...prev, ...visibleIds]);
                                    return Array.from(distinct);
                                  });
                                }
                              }}
                              className="bg-white hover:bg-stone-100 border border-stone-250 text-stone-700 text-xs font-bold py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                            >
                              {isAllSelected ? 'Desmarcar Todas' : 'Selecionar Todas'}
                            </button>
                            
                            {selectedVisibleIds.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (window.confirm(`Tem certeza que deseja excluir as ${selectedVisibleIds.length} fotos selecionadas simultaneamente?`)) {
                                    const updated = tempGallery.filter(img => !selectedVisibleIds.includes(img.id));
                                    setTempGallery(updated);
                                    setNewlyAddedIds(prev => prev.filter(id => updated.some(img => img.id === id)));
                                    setSelectedImageIds(prev => prev.filter(id => !selectedVisibleIds.includes(id)));
                                    setEditImageIndex(null);
                                  }
                                }}
                                className="bg-red-650 hover:bg-red-750 text-white text-xs font-bold py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                              >
                                <Trash className="w-3.5 h-3.5 text-red-200" />
                                Excluir Selecionadas ({selectedVisibleIds.length})
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Grid filtered by category !== 'recent_event' */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {tempGallery.map((img, index) => {
                        const isRecent = img.category === 'recent_event';
                        if (isRecent) return null;

                        const isSelected = selectedImageIds.includes(img.id);
                        const isNewlyAdded = newlyAddedIds.includes(img.id);
                        return (
                          <div 
                            key={img.id} 
                            onClick={() => setEditImageIndex(index === editImageIndex ? null : index)}
                            className={`relative aspect-square rounded-xl border-2 overflow-hidden cursor-pointer group transition-all select-none ${
                              editImageIndex === index 
                                ? 'border-emerald-600 ring-2 ring-emerald-500/20' 
                                : isSelected
                                  ? 'border-red-500 ring-2 ring-red-500/10 shadow-md'
                                  : isNewlyAdded 
                                    ? 'border-emerald-500 ring-2 ring-emerald-400/20 shadow-md animate-pulse'
                                    : 'border-stone-200 hover:border-stone-400'
                            }`}
                          >
                            <img 
                              src={img.url} 
                              alt={img.caption || ''} 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Circle selection checkbox */}
                            <div 
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImageIds(prev => 
                                  prev.includes(img.id) ? prev.filter(id => id !== img.id) : [...prev, img.id]
                                );
                              }}
                              className={`absolute top-2.5 left-2.5 w-6 h-6 rounded-full flex items-center justify-center border transition-all z-20 ${
                                isSelected 
                                  ? 'bg-red-600 border-red-700 text-white shadow font-medium' 
                                  : 'bg-white/70 backdrop-blur-xs border-stone-300 group-hover:bg-white text-transparent group-hover:border-stone-400'
                              }`}
                            >
                              <Check className={`w-3.5 h-3.5 stroke-[3] ${isSelected ? 'text-white' : 'text-stone-400 group-hover:text-stone-300'}`} />
                            </div>

                            {/* Individual direct delete button float */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (window.confirm(`Tem certeza que deseja excluir permanentemente esta foto? Esta alteração será confirmada ao clicar em 'Salvar Alterações' no rodapé do painel.`)) {
                                  const updated = tempGallery.filter(item => item.id !== img.id);
                                  setTempGallery(updated);
                                  setNewlyAddedIds(prev => prev.filter(id => id !== img.id));
                                  setSelectedImageIds(prev => prev.filter(id => id !== img.id));
                                  if (editImageIndex === index) {
                                    setEditImageIndex(null);
                                  } else if (editImageIndex !== null && editImageIndex > index) {
                                    setEditImageIndex(editImageIndex - 1);
                                  }
                                }
                              }}
                              className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-red-50 hover:bg-red-650 text-red-650 hover:text-white border border-red-200 hover:border-red-700 flex items-center justify-center transition-all z-20 shadow-xs cursor-pointer hover:scale-105"
                              title="Excluir imagem imediatamente"
                            >
                              <Trash className="w-3.5 h-3.5" />
                            </button>

                            {/* Config trigger transparent layer */}
                            <div className="absolute inset-x-0 bottom-0 top-0 bg-stone-900/35 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold font-sans transition-opacity z-10">
                              <span>Editar Foto</span>
                            </div>

                            {/* Photo Number and New Status Badge */}
                            <div className="absolute bottom-2 right-2 flex items-center gap-1 z-20">
                              {isNewlyAdded && (
                                <span className="bg-emerald-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded font-sans tracking-wide shadow-xs uppercase">
                                  Nova
                                </span>
                              )}
                              <span className="bg-black/60 text-white text-[9px] px-1.5 py-1 rounded font-mono shadow-xs">
                                #{index + 1}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Empty state */}
                    {tempGallery.filter(img => img.category !== 'recent_event').length === 0 && (
                      <div className="py-12 border-2 border-dashed border-stone-200 text-center rounded-2xl bg-stone-50">
                        <p className="text-stone-500 text-xs font-semibold">Nenhuma foto de apresentação foi cadastrada.</p>
                        <p className="text-[11px] text-stone-400 mt-1">Carregue ou inclua por link URL no topo para preencher a galeria.</p>
                      </div>
                    )}

                    {/* Edit Form for selected image slot */}
                    {editImageIndex !== null && tempGallery[editImageIndex] && (
                      <div className="mt-6 bg-stone-50 p-5 rounded-xl border border-stone-200">
                        <div className="flex justify-between items-center mb-4 pb-2 border-b border-stone-200/80">
                          <h4 className="text-sm font-bold text-stone-900 uppercase flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                            Configurar Foto de Apresentação
                          </h4>
                          <div className="flex items-center gap-2">
                            <button 
                              type="button"
                              onClick={() => {
                                if (window.confirm('Tem certeza que deseja excluir permanentemente esta foto da galeria? Esta alteração será efetuada ao salvar.')) {
                                  const imgToDelete = tempGallery[editImageIndex];
                                  if (imgToDelete) {
                                    const newGallery = tempGallery.filter(img => img.id !== imgToDelete.id);
                                    setTempGallery(newGallery);
                                    setEditImageIndex(null);
                                    setSelectedImageIds(prev => prev.filter(id => id !== imgToDelete.id));
                                    setNewlyAddedIds(prev => prev.filter(id => id !== imgToDelete.id));
                                  }
                                }
                              }}
                              className="py-1 px-3 bg-red-50 hover:bg-red-100 text-red-650 hover:text-red-750 text-xs font-bold rounded-lg flex items-center gap-1.5 border border-red-200 transition-colors cursor-pointer"
                            >
                              <Trash className="w-3.5 h-3.5" />
                              Excluir esta Foto
                            </button>
                            <button 
                              type="button"
                              onClick={() => setEditImageIndex(null)}
                              className="p-1 px-2.5 bg-stone-200/55 hover:bg-stone-200 rounded-lg text-stone-600 hover:text-stone-800 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              Fechar
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Image Preview Large */}
                          <div className="flex items-center gap-4 flex-col sm:flex-row">
                            <div className="w-24 h-24 rounded-lg bg-stone-200 overflow-hidden shrink-0 border border-stone-300 relative group-hover:border-emerald-500">
                              <img 
                                src={tempGallery[editImageIndex].url} 
                                alt="preview" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="space-y-2 w-full">
                              <label className="block text-xs font-bold text-stone-750">Substituir Imagem (Upload)</label>
                              <input 
                                type="file" 
                                accept="image/*"
                                ref={galleryFileInputRef}
                                onChange={(e) => handleImageUpload(e, editImageIndex)}
                                className="hidden"
                              />
                              <button 
                                type="button"
                                onClick={() => galleryFileInputRef.current?.click()}
                                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                Escolher Arquivo do PC/Celular
                              </button>
                            </div>
                          </div>

                          {/* URL input and Caption */}
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs font-bold text-stone-700 mb-1">Ou Insira Link Externo (HTTP/HTTPS)</label>
                              <input 
                                type="text"
                                value={tempGallery[editImageIndex].url}
                                onChange={(e) => {
                                  const newGallery = [...tempGallery];
                                  newGallery[editImageIndex].url = e.target.value;
                                  setTempGallery(newGallery);
                                }}
                                className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs font-medium focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                                placeholder="https://exemplo.com/imagem.jpg"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-stone-700 mb-1">Título de Imagem (Aparece no clique)</label>
                              <input 
                                type="text"
                                value={tempGallery[editImageIndex].caption}
                                onChange={(e) => {
                                  const newGallery = [...tempGallery];
                                  newGallery[editImageIndex].caption = e.target.value;
                                  setTempGallery(newGallery);
                                }}
                                className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs font-medium focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                                placeholder="Legenda da Foto"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-stone-700 mb-1">Frase SEO Alt (Palavra chave de busca Google)</label>
                              <input 
                                type="text"
                                value={tempGallery[editImageIndex].alt}
                                onChange={(e) => {
                                  const newGallery = [...tempGallery];
                                  newGallery[editImageIndex].alt = e.target.value;
                                  setTempGallery(newGallery);
                                }}
                                className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs font-medium text-emerald-950 bg-emerald-50/50 focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                                placeholder="palavra-chave SEO para busca"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-stone-700 mb-1">Grupo / Destinação da Foto</label>
                              <select 
                                value={tempGallery[editImageIndex].category || 'presentation'}
                                onChange={(e) => {
                                  const newGallery = [...tempGallery];
                                  newGallery[editImageIndex].category = e.target.value as 'presentation' | 'recent_event';
                                  setTempGallery(newGallery);
                                }}
                                className="w-full px-3 py-1.5 border border-stone-300 rounded-lg text-xs font-medium text-stone-900 bg-white focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                              >
                                <option value="presentation">Foto de Apresentação Principal (Máx 12 exibidas)</option>
                                <option value="recent_event">Foto de Evento Recente (Exibida nos 6 campos aos visitantes)</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Recent Event 6-Slots Fixed Configuration View */}
                {gallerySubTab === 'recent_event' && (
                  <div className="space-y-6">
                    {/* Hidden input for slot uploads */}
                    <input 
                      type="file" 
                      accept="image/*"
                      ref={recentSlotFileInputRef}
                      onChange={handleRecentSlotUpload}
                      className="hidden"
                    />

                    <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-800 font-sans leading-relaxed">
                      💡 <strong>Como funcionam os slots:</strong> Cada uma das 6 caixas abaixo corresponde diretamente a uma posição na seção de &quot;Eventos Recentes&quot; na página principal. Você pode fazer o upload diretamente para o slot selecionado ou configurar um link externo para atualizar o Sítio no mesmo instante!
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Array.from({ length: 6 }).map((_, slotIdx) => {
                        const slotId = `recent-${slotIdx + 1}`;
                        const slotImg = tempGallery.find(img => img.id === slotId);

                        return (
                          <div 
                            key={slotId} 
                            className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-emerald-500/40 transition-all shadow-xs relative group"
                          >
                            {/* Slot header */}
                            <div className="flex justify-between items-center mb-3">
                              <span className="text-xs font-bold font-mono text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                Campo #{slotIdx + 1}
                              </span>
                              {slotImg ? (
                                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-250 px-2 py-0.5 rounded-md">
                                  Configurado
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold text-stone-400 bg-stone-105 border border-stone-200 px-2 py-0.5 rounded-md">
                                  Vazio
                                </span>
                              )}
                            </div>

                            {/* Slot preview + buttons */}
                            <div className="flex gap-4">
                              {/* Left side: design preview */}
                              <div className="w-28 h-24 rounded-lg bg-stone-100 border border-stone-200 overflow-hidden shrink-0 relative flex items-center justify-center">
                                {slotImg?.url ? (
                                  <img 
                                    src={slotImg.url} 
                                    alt="Preview" 
                                    className="w-full h-full object-cover" 
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <div className="text-stone-400 text-center flex flex-col items-center justify-center text-[10px] font-bold uppercase tracking-wider">
                                    Vazio
                                  </div>
                                )}
                              </div>

                              {/* Right side: quick action and guidelines */}
                              <div className="w-full flex flex-col justify-center">
                                <div className="space-y-2">
                                  <div className="flex flex-wrap gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActiveRecentSlotIndex(slotIdx);
                                        setTimeout(() => {
                                          recentSlotFileInputRef.current?.click();
                                        }, 50);
                                      }}
                                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                                    >
                                      <Upload className="w-3 h-3 text-emerald-300" />
                                      {slotImg ? 'Alterar Foto' : 'Anexar Foto (PC/Celular)'}
                                    </button>

                                    {slotImg && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (window.confirm(`Tem certeza que deseja limpar as fotos e textos do Campo #${slotIdx + 1}?`)) {
                                            clearSlotImage(slotId);
                                          }
                                        }}
                                        className="bg-red-50 hover:bg-red-100 text-red-650 text-[10px] font-semibold py-1.5 px-2 rounded-lg transition-all border border-red-200 flex items-center gap-1 cursor-pointer"
                                      >
                                        <Trash className="w-3 h-3" />
                                        Limpar Vaga
                                      </button>
                                    )}
                                  </div>

                                  {!slotImg && (
                                    <div className="text-[10px] text-stone-500 italic mt-1 font-medium leading-normal">
                                      Carregue uma imagem ou digite a URL e textos nos campos abaixo.
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Detailed inline parameters per slot */}
                            <div className="mt-4 pt-3 border-t border-stone-100 space-y-2.5">
                              <div>
                                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                                  Link URL da Foto
                                </label>
                                <input 
                                  type="text"
                                  value={slotImg?.url || ''}
                                  onChange={(e) => {
                                    updateSlotImage(slotId, { url: e.target.value });
                                  }}
                                  className="w-full px-2.5 py-1.5 border border-stone-250 rounded-lg text-xs font-medium focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                                  placeholder="Cole o link da foto de evento aqui..."
                                />
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                                    Título / Legenda do Evento
                                  </label>
                                  <input 
                                    type="text"
                                    value={slotImg?.caption || ''}
                                    onChange={(e) => {
                                      updateSlotImage(slotId, { caption: e.target.value });
                                    }}
                                    className="w-full px-2.5 py-1.5 border border-stone-250 rounded-lg text-xs font-medium focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                                    placeholder="Ex: Lindo Casamento de Outono"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                                    SEO Palavra-Chave (Alt)
                                  </label>
                                  <input 
                                    type="text"
                                    value={slotImg?.alt || ''}
                                    onChange={(e) => {
                                      updateSlotImage(slotId, { alt: e.target.value });
                                    }}
                                    className="w-full px-2.5 py-1.5 border border-stone-250 rounded-lg text-xs font-medium bg-emerald-50/15 focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 outline-none"
                                    placeholder="Ex: sitio para casamentos rj"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'videos' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 border-b pb-2 mb-4">Configurar Vídeos da Página</h3>
                  <p className="text-xs text-stone-500 mb-6 font-medium">Você pode colar links para incorporar vídeos do YouTube, Vimeo, Instagram Reels ou carregar arquivos direto do seu computador/celular.</p>
                </div>

                {/* Video 16:9 */}
                <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-emerald-100 p-1.5 rounded text-emerald-800 font-bold text-xs">16:9</div>
                    <h4 className="text-sm font-bold text-stone-900">Vídeo Horizontal (Ideal para Computador/TV/YouTube)</h4>
                  </div>

                  <div className="space-y-4">
                    {/* Select Type */}
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                        <input 
                          type="radio" 
                          name="videoHorizontalType" 
                          checked={tempVideos.horizontalType === 'url'} 
                          onChange={() => setTempVideos({ ...tempVideos, horizontalType: 'url' })}
                          className="text-emerald-700 focus:ring-emerald-500"
                        />
                        Link Incorporado (YouTube / Reels)
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                        <input 
                          type="radio" 
                          name="videoHorizontalType" 
                          checked={tempVideos.horizontalType === 'file'} 
                          onChange={() => setTempVideos({ ...tempVideos, horizontalType: 'file' })}
                          className="text-emerald-700 focus:ring-emerald-500"
                        />
                        Upload Arquivo Local del PC/Móvil
                      </label>
                    </div>

                    {tempVideos.horizontalType === 'url' ? (
                      <div>
                        <label className="block text-xs font-bold text-stone-600 mb-1">Link do Vídeo Horizontal (YouTube ou outro)</label>
                        <input 
                          type="text"
                          value={tempVideos.videoHorizontalUrl}
                          onChange={(e) => setTempVideos({ ...tempVideos, videoHorizontalUrl: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                          placeholder="Ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                        />
                        <p className="text-[10px] text-stone-400 mt-1">O sistema aceita links convencionais do YouTube (inclusive Shorts) ou Instagram e os converte automaticamente para visualização.</p>
                      </div>
                    ) : (
                      <div className="p-3 bg-white rounded-lg border border-dashed border-stone-300 text-center">
                        <input 
                          type="file" 
                          accept="video/*"
                          ref={videoHorizontalRef}
                          onChange={(e) => handleVideoUpload(e, 'horizontal')}
                          className="hidden"
                        />
                        {tempVideos.horizontalFileUrl ? (
                          <div className="text-xs text-emerald-800 font-medium">
                            <span className="block mb-2 text-stone-750">✓ Vídeo carregado com sucesso</span>
                            <button 
                              type="button" 
                              onClick={() => videoHorizontalRef.current?.click()}
                              className="text-emerald-700 underline text-[11px]"
                            >
                              Substituir arquivo de vídeo
                            </button>
                          </div>
                        ) : (
                          <button 
                            type="button" 
                            onClick={() => videoHorizontalRef.current?.click()}
                            className="mx-auto bg-stone-100 hover:bg-stone-200 border text-stone-600 text-xs font-bold py-2 px-4 rounded flex items-center gap-2 cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Importar Vídeo 16:9
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Video 9:19 / 9:16 */}
                <div className="bg-stone-50 p-6 rounded-xl border border-stone-200">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-amber-100 p-1.5 rounded text-amber-800 font-bold text-xs">9:16</div>
                    <h4 className="text-sm font-bold text-stone-900">Vídeo Vertical (Ideal para Celulares/Instagram Reels)</h4>
                  </div>

                  <div className="space-y-4">
                    {/* Select Type */}
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                        <input 
                          type="radio" 
                          name="videoVerticalType" 
                          checked={tempVideos.verticalType === 'url'} 
                          onChange={() => setTempVideos({ ...tempVideos, verticalType: 'url' })}
                          className="text-emerald-700 focus:ring-emerald-500"
                        />
                        Link Incorporado (YouTube / Reels)
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                        <input 
                          type="radio" 
                          name="videoVerticalType" 
                          checked={tempVideos.verticalType === 'file'} 
                          onChange={() => setTempVideos({ ...tempVideos, verticalType: 'file' })}
                          className="text-emerald-700 focus:ring-emerald-500"
                        />
                        Upload de Vídeo Local
                      </label>
                    </div>

                    {tempVideos.verticalType === 'url' ? (
                      <div>
                        <label className="block text-xs font-bold text-stone-600 mb-1">URL de Vídeo do Instagram Reels</label>
                        <input 
                          type="text"
                          value={tempVideos.videoVerticalUrl}
                          onChange={(e) => setTempVideos({ ...tempVideos, videoVerticalUrl: e.target.value })}
                          className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                          placeholder="Ex: https://www.instagram.com/reel/C8C8a2DoxXx/"
                        />
                        <p className="text-[10px] text-stone-400 mt-1">O sistema aceita links diretos/de compartilhamento do Instagram Reels ou publicações comuns e os prepara para exibição imediata.</p>
                      </div>
                    ) : (
                      <div className="p-3 bg-white rounded-lg border border-dashed border-stone-300 text-center">
                        <input 
                          type="file" 
                          accept="video/*"
                          ref={videoVerticalRef}
                          onChange={(e) => handleVideoUpload(e, 'vertical')}
                          className="hidden"
                        />
                        {tempVideos.verticalFileUrl ? (
                          <div className="text-xs text-emerald-800 font-medium">
                            <span className="block mb-2 text-stone-750">✓ Vídeo carregado com sucesso</span>
                            <button 
                              type="button" 
                              onClick={() => videoVerticalRef.current?.click()}
                              className="text-emerald-700 underline text-[11px]"
                            >
                              Substituir arquivo de vídeo
                            </button>
                          </div>
                        ) : (
                          <button 
                            type="button" 
                            onClick={() => videoVerticalRef.current?.click()}
                            className="mx-auto bg-stone-100 hover:bg-stone-200 border text-stone-600 text-xs font-bold py-2 px-4 rounded flex items-center gap-2 cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Importar Vídeo Vertical
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Leads submissions tab */}
            {activeTab === 'leads' && (
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 mb-6 gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <Users className="w-5 h-5 text-emerald-800" />
                      Central de Solicitações Recebidas
                    </h3>
                    <p className="text-xs text-stone-500 font-medium">Consulte e contacte os leads interessados no Sítio Peniel</p>
                  </div>
                  
                  {leads.length > 0 && (
                    <div className="flex gap-2">
                      <button 
                        onClick={handleExportCSV}
                        className="py-2 px-3 border border-stone-300 rounded-lg text-xs font-semibold bg-white hover:bg-stone-50 text-stone-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                        Exportar Excel/CSV
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm('Tem certeza que deseja apagar permanentemente todas as solicitações recebidas?')) {
                            onClearLeads();
                          }
                        }}
                        className="py-2 px-3 border border-rose-200 rounded-lg text-xs font-semibold bg-white hover:bg-rose-50 text-rose-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash className="w-4 h-4" />
                        Excluir Todos
                      </button>
                    </div>
                  )}
                </div>

                {leads.length === 0 ? (
                  <div className="text-center py-16 bg-stone-50 rounded-xl border border-dashed border-stone-300">
                    <div className="mx-auto w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
                      <Users className="w-6 h-6" />
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 mb-1">Nenhuma solicitação cadastrada</h4>
                    <p className="text-xs text-stone-500 max-w-xs mx-auto">
                      Os leads preenchidos no formulário de contato do site aparecerão e ficarão armazenados de forma privada aqui neste painel.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {leads.map((lead, idx) => {
                      // Generate pre-filled WhatsApp message for owner to easily tap and answer!
                      const wppText = `Olá, ${lead.name}! Recebi sua solicitação de orçamento para o Sítio Peniel. Você selecionou a data ${lead.date} para o evento do tipo (${lead.eventType}). Vamos organizar seu orçamento?`;
                      const wppUrl = `https://wa.me/${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(wppText)}`;

                      return (
                        <div key={lead.id} className="bg-white p-5 rounded-xl border border-stone-200 hover:border-emerald-300 shadow-sm transition-all relative">
                          <span className="absolute top-4 right-4 bg-stone-100 text-stone-600 font-mono text-[9px] py-0.5 px-2 rounded-full">
                            #{leads.length - idx}
                          </span>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* User details */}
                            <div className="space-y-1">
                              <h4 className="font-bold text-sm text-stone-950 font-serif">{lead.name}</h4>
                              <p className="text-xs text-stone-500 flex items-center gap-1">
                                <Phone className="w-3 h-3 text-stone-405" />
                                {lead.phone}
                              </p>
                              <p className="text-xs text-stone-500 flex items-center gap-1 breakout">
                                <Mail className="w-3 h-3 text-stone-405" />
                                {lead.email}
                              </p>
                            </div>

                            {/* Event details */}
                            <div className="space-y-1 bg-stone-50/50 p-2.5 rounded-lg border border-stone-102">
                              <p className="text-xs text-stone-500 font-medium font-sans">
                                <span className="font-bold text-stone-750">Tipo de Evento:</span> {lead.eventType}
                              </p>
                              <p className="text-xs text-indigo-900 font-bold font-sans">
                                📅 Data Pretendida: {lead.date}
                              </p>
                              {lead.approxPeople && (
                                <p className="text-xs text-emerald-900 font-semibold font-sans">
                                  👥 Pessoas: {lead.approxPeople}
                                </p>
                              )}
                              {lead.hasVisitedOthers && (
                                <p className="text-[11px] text-stone-605 font-sans">
                                  🔍 Pesquisa: {lead.hasVisitedOthers}
                                </p>
                              )}
                              {lead.isDecisionMaker && (
                                <p className="text-[11px] text-stone-605 font-sans">
                                  👑 Decisor: {lead.isDecisionMaker}
                                </p>
                              )}
                              {lead.planToReserve && (
                                <p className="text-[11px] text-stone-605 font-sans">
                                  ⚡ Fechar logo: {lead.planToReserve}
                                </p>
                              )}
                              <p className="text-[10px] text-stone-400 pt-1">
                                Recebido em: {new Date(lead.submittedAt).toLocaleDateString('pt-BR')} às {new Date(lead.submittedAt).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
                              </p>
                            </div>

                            {/* Action Buttons and message description */}
                            <div className="flex flex-col justify-between items-end gap-2">
                              {lead.message && (
                                <p className="text-xs text-stone-600 bg-emerald-50/20 p-2 border border-emerald-100 rounded italic w-full text-left font-sans mb-1 text-ellipsis overflow-hidden max-h-12">
                                  "{lead.message}"
                                </p>
                              )}
                              <a 
                                href={wppUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto mt-auto py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <ExternalLink className="w-3 h-3" />
                                Responder no WhatsApp
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Bottom Bar */}
        <div className="p-6 border-t border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] text-stone-450 font-bold uppercase">
            <Lock className="w-3.5 h-3.5 text-amber-500" />
            <span>Painel Restrito</span>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="py-2 px-4 border border-stone-300 hover:bg-stone-150 rounded-lg text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSaveAll}
              className="py-2 px-5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4 text-emerald-300" />
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
