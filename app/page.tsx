"use client";

import React, { useState, useRef } from "react";
import { 
  Upload, 
  Image as ImageIcon, 
  Sparkles, 
  Download, 
  Share2, 
  RefreshCw, 
  Lightbulb, 
  Send,
  Link2
} from "lucide-react";
// Importation pour le vrai téléchargement
import { toJpeg } from "html-to-image";

export default function EventCardPage() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Gestion du clic sur le bouton d'upload ou de la zone de drop
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImageSrc(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Réinitialiser la carte
  const handleReset = () => {
    setImageSrc(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // VRAI TÉLÉCHARGEMENT DE L'IMAGE
  const handleDownload = async () => {
    if (!imageSrc) {
      alert("Veuillez d'abord ajouter une photo !");
      return;
    }

    if (cardRef.current === null) return;

    try {
      // Convertit le composant HTML en image JPEG haute qualité
      const dataUrl = await toJpeg(cardRef.current, { quality: 0.95, pixelRatio: 2 });
      
      const link = document.createElement("a");
      link.download = "ma-carte-tournoi-2026.jpg";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Erreur lors de la génération de l'image :", error);
      alert("Une erreur est survenue lors du téléchargement.");
    }
  };

  // Partager ou copier le lien
  const handleShare = (platform: string) => {
    alert(`Partage sur ${platform} bientôt disponible !`);
  };

  // Scroll fluide vers la section de création
  const scrollToCreate = () => {
    document.getElementById("create-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F9FAFC] text-slate-800 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* 1. NAVIGATION BAR */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-indigo-900">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <Sparkles className="w-5 h-5 fill-white" />
          </div>
          <span>EventCard</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-indigo-600 transition-colors">Accueil</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">À propos</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Exemples</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">FAQ</a>
        </div>
        <button 
          onClick={scrollToCreate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-indigo-200 transition-all hover:scale-105"
        >
          Créer ma carte
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="max-w-7xl mx-auto px-6 pt-12 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Événement 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Créez votre carte <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r stream-text bg-indigo-600">officielle</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl leading-relaxed">
            Ajoutez votre photo et obtenez votre carte personnalisée en quelques secondes. Téléchargez et partagez-la avec vos proches !
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={scrollToCreate}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-xl font-medium shadow-lg shadow-indigo-200 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4 fill-white" /> Créer ma carte
            </button>
          </div>
        </div>

        {/* Hero Visual - Petite carte décorative à droite */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="w-[280px] h-[390px] rounded-3xl shadow-2xl p-6 flex flex-col justify-between text-white relative transform rotate-3 overflow-hidden border-4 border-white bg-cover bg-center"
               style={{ backgroundImage: "url('/affiche.jpg')" }}>
             {/* Aperçu décoratif simple */}
          </div>
        </div>
      </header>

      {/* 3. HOW IT WORKS SECTION */}
      <section className="bg-white py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-12">Comment ça marche ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
            <div className="flex flex-col items-center text-center space-y-3 z-10">
              <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm">
                <ImageIcon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">1. Choisissez votre photo</h4>
              <p className="text-xs text-slate-400 max-w-[200px]">Importez votre photo depuis votre appareil.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 z-10">
              <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">2. Votre carte est générée</h4>
              <p className="text-xs text-slate-400 max-w-[200px]">Notre système intègre votre photo à l'affiche.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 z-10">
              <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm">
                <Upload className="w-6 h-6 rotate-180" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">3. Téléchargez & partagez</h4>
              <p className="text-xs text-slate-400 max-w-[200px]">Téléchargez votre carte finale instantanément.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CREATION / APP WORKSPACE */}
      <main id="create-section" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Créez votre carte</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column : Upload */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                  <span className="text-indigo-600 font-extrabold">1.</span> Ajoutez votre photo
                </h3>
                
                <div 
                  onClick={triggerFileInput}
                  className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all min-h-[260px] text-center ${
                    imageSrc ? 'border-indigo-400 bg-indigo-50/20' : 'border-slate-200 hover:border-indigo-400 bg-slate-50'
                  }`}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload} 
                    accept="image/*" 
                    className="hidden" 
                  />
                  
                  {imageSrc ? (
                    <div className="space-y-3">
                      <div className="bg-emerald-100 text-emerald-600 p-3 rounded-full inline-block mx-auto">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-semibold text-slate-700">Photo chargée avec succès !</p>
                      <button 
                        type="button" 
                        onClick={(e) => { e.stopPropagation(); triggerFileInput(); }}
                        className="text-xs text-indigo-600 font-medium underline"
                      >
                        Changer la photo
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-slate-400 flex justify-center">
                        <Upload className="w-10 h-10 stroke-[1.5]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">Glissez votre photo ici</p>
                        <p className="text-xs text-slate-400 my-1">ou</p>
                      </div>
                      <button 
                        type="button"
                        className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md shadow-indigo-100"
                      >
                        Choisir une image
                      </button>
                      <p className="text-[10px] text-slate-400">Formats acceptés : JPG, PNG, JPEG</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-indigo-50/50 rounded-2xl p-4 flex gap-3 items-start border border-indigo-100/50">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-xl shrink-0">
                  <Lightbulb className="w-4 h-4 fill-indigo-600 text-indigo-100" />
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  <strong className="text-indigo-900 font-bold">Conseil :</strong> Centrez bien votre visage pour un résultat optimal dans le cadre.
                </p>
              </div>
            </div>

            {/* Right Column : L'affiche avec la photo intégrée */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                  <span className="text-indigo-600 font-extrabold">2.</span> Aperçu de votre carte
                </h3>
                
                {/* ZONE DE L'AFFICHE OFFICIELLE */}
                <div className="flex justify-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div 
                    ref={cardRef}
                    className="w-[350px] h-[540px] relative bg-cover bg-center overflow-hidden shadow-2xl"
                    style={{ backgroundImage: "url('/flyers.jpeg')" }} // Ton image d'affiche en fond
                  >
                    {/* ZONE DE POSITIONNEMENT ABSOLU SUR LE RECTANGLE NOIR */}
                    <div 
                      className="absolute top-[24.5%] left-[25.5%] w-[51%] h-[29%] overflow-hidden flex items-center justify-center transform rotate-[-6deg]"
                      style={{ zIndex: 1 }}
                    >
                      {imageSrc ? (
                        <img 
                          src={imageSrc} 
                          alt="Votre photo" 
                          className="w-full h-full object-cover scale-105" 
                        />
                      ) : (
                        <div className="text-center p-2 bg-black/40 w-full h-full flex flex-col items-center justify-center text-white">
                          <ImageIcon className="w-8 h-8 text-white/70 mb-1 animate-pulse" />
                          <p className="text-[10px] text-white/60">Ajoutez votre photo</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <h3 className="font-bold text-indigo-900 text-sm flex items-center gap-2">
                  <span className="text-indigo-600 font-extrabold">3.</span> Téléchargez ou partagez votre carte
                </h3>
                
                <div className="flex flex-wrap gap-3 items-center">
                  <button 
                    onClick={handleDownload}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-md shadow-indigo-100 transition-colors"
                  >
                    <Download className="w-4 h-4" /> Télécharger mon affiche
                  </button>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleShare('WhatsApp')} 
                      className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors border border-emerald-100"
                      title="Partager sur WhatsApp"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleShare('Facebook')} 
                      className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors border border-blue-100"
                      title="Partager sur Facebook"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
                    </button>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Lien de la page copié !");
                      }} 
                      className="w-10 h-10 rounded-full bg-slate-50 text-slate-600 flex items-center justify-center hover:bg-slate-100 transition-colors border border-slate-200"
                      title="Copier le lien"
                    >
                      <Link2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button 
                    onClick={handleReset}
                    className="ml-auto flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Recommencer
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* 5. FOOTER */}
      <footer className="bg-white border-t border-slate-100 pt-16 pb-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-400">
          © 2026 <span className="font-medium text-slate-600">EventCard</span>. Tous droits réservés.
        </div>
      </footer>

    </div>
  );
}