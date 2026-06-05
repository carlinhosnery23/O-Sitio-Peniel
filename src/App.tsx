import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import VideosSection from './components/VideosSection';
import SchoolProjectSection from './components/SchoolProjectSection';
import ReviewsSection from './components/ReviewsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

import { 
  DEFAULT_SETTINGS, 
  DEFAULT_VIDEOS, 
  DEFAULT_GALLERY, 
  DEFAULT_REVIEWS 
} from './data';
import { LandingSettings, VideoSettings, GalleryImage, Lead } from './types';

export default function App() {
  // State definitions with automatic LocalStorage hydrations
  const [settings, setSettings] = useState<LandingSettings>(() => {
    const saved = localStorage.getItem('sitio_peniel_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Guarantee that the Google Review URL is updated to the production URL
        if (!parsed.googleReviewUrl || parsed.googleReviewUrl.includes('writereview?placeid=')) {
          parsed.googleReviewUrl = DEFAULT_SETTINGS.googleReviewUrl;
        }
        // Guarantee that the WhatsApp number is updated to the brand new official number
        if (!parsed.whatsappNumber || parsed.whatsappNumber === '5521971485600') {
          parsed.whatsappNumber = DEFAULT_SETTINGS.whatsappNumber;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_SETTINGS;
      }
    }
    return DEFAULT_SETTINGS;
  });

  const [videos, setVideos] = useState<VideoSettings>(() => {
    const saved = localStorage.getItem('sitio_peniel_videos');
    return saved ? JSON.parse(saved) : DEFAULT_VIDEOS;
  });

  const [gallery, setGallery] = useState<GalleryImage[]>(() => {
    const saved = localStorage.getItem('sitio_peniel_gallery');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as GalleryImage[];
        const pres = parsed.filter(img => img.category !== 'recent_event');
        const recent = parsed.filter(img => img.category === 'recent_event');
        const filteredPres = pres.filter(img => !['img-13', 'img-14', 'img-15', 'img-16', 'img-17', 'img-18'].includes(img.id));
        return [...filteredPres.slice(0, 12), ...recent];
      } catch (e) {
        return DEFAULT_GALLERY;
      }
    }
    return DEFAULT_GALLERY;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('sitio_peniel_leads');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Synchronizers to write states back to local storage upon modification
  useEffect(() => {
    try {
      localStorage.setItem('sitio_peniel_settings', JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('sitio_peniel_videos', JSON.stringify(videos));
    } catch (e) {
      console.error('Failed to save videos:', e);
    }
  }, [videos]);

  useEffect(() => {
    try {
      localStorage.setItem('sitio_peniel_gallery', JSON.stringify(gallery));
    } catch (e) {
      console.error('Failed to save gallery into localStorage:', e);
    }
  }, [gallery]);

  useEffect(() => {
    try {
      localStorage.setItem('sitio_peniel_leads', JSON.stringify(leads));
    } catch (e) {
      console.error('Failed to save leads:', e);
    }
  }, [leads]);

  // Lead registration handler
  const handleAddLead = (newLeadData: Omit<Lead, 'id' | 'submittedAt'>) => {
    const fullLead: Lead = {
      ...newLeadData,
      id: `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      submittedAt: new Date().toISOString()
    };
    setLeads(prevLeads => [fullLead, ...prevLeads]);
  };

  // Clear leads handler
  const handleClearLeads = () => {
    setLeads([]);
  };

  // Smooth scroll handler for anchor buttons
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-stone-800 font-sans selection:bg-emerald-200 selection:text-emerald-900 scroll-behavior-smooth">
      
      {/* Fixed Sticky Header Navigation */}
      <Header 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        hasLeads={leads.length > 0}
      />

      {/* Main Entry layouts */}
      <main className="relative">
        {/* Hero Banner Section */}
        <Hero onOrderEstimate={handleScrollToContact} />

        {/* Informatives SEO-dense corporate description section */}
        <About />

        {/* Educational and Zoology Project Section */}
        <SchoolProjectSection />

        {/* 20 Image Lightbox Carousel Gallery */}
        <Gallery images={gallery} />

        {/* Double Ratio adaptive video displayer (16:9 + 9:16) */}
        <VideosSection videos={videos} />

        {/* Google Reviews rating score testimonial displayers */}
        <ReviewsSection settings={settings} reviews={DEFAULT_REVIEWS} />

        {/* Final Conversion submission contact lead gatherer */}
        <ContactForm 
          onAddLead={handleAddLead} 
          whatsappNumber={settings.whatsappNumber} 
        />
      </main>

      {/* Structured Google Maps footer details */}
      <Footer settings={settings} />

      {/* Private Drawer Admin configurator overlay */}
      <AdminPanel 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        settings={settings}
        onSaveSettings={setSettings}
        videos={videos}
        onSaveVideos={setVideos}
        gallery={gallery}
        onSaveGallery={setGallery}
        leads={leads}
        onClearLeads={handleClearLeads}
      />

    </div>
  );
}
