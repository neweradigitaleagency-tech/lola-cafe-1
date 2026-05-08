import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, MapPin, Feather, Menu as MenuIcon, X, Instagram, Facebook, 
  Clock, ChevronRight, Calendar, 
  Phone, Plus, Send, CheckCircle2
} from 'lucide-react';
import { Page, MenuItem } from './types';
import { MENU_ITEMS, GALLERY_IMAGES } from './constants';
import { db, handleFirestoreError, OperationType } from './lib/firebase';
import { serverTimestamp, collection, addDoc } from 'firebase/firestore';

// --- Components ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', id: 'home' as const },
    { name: 'Menu', id: 'menu' as const },
    { name: 'Réservation', id: 'reservation' as const },
    { name: 'Galerie', id: 'gallery' as const },
    { name: 'À Propos', id: 'about' as const },
    { name: 'Contact', id: 'contact' as const },
  ];

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/30 selection:text-primary overflow-x-hidden">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 px-6 py-5 flex justify-center items-center ${
          scrolled ? 'bg-surface/90 backdrop-blur-2xl border-b border-outline/10 h-20' : 'bg-transparent h-24'
        }`}
      >
        <div
          className="absolute left-6 flex items-center gap-3 cursor-pointer group"
          onClick={() => setCurrentPage('home')}
          id="nav-logo"
        >
          <div className="w-11 h-11 rounded-full border border-primary/20 flex items-center justify-center group-hover:border-primary transition-all duration-500 bg-surface-container/30">
            <Coffee className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl tracking-[0.3em] font-serif uppercase leading-none mb-1">Lola Café</h1>
            <p className="hidden sm:block text-[9px] uppercase tracking-[0.4em] text-outline font-semibold opacity-60">Narrative Dining</p>
          </div>
        </div>

        {/* Desktop Nav - Centered */}
        <div className="hidden lg:flex gap-10 items-center">
          {navigation.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`nav-link text-[10px] ${currentPage === item.id ? 'text-primary scale-110' : 'opacity-70 hover:opacity-100'}`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden absolute right-6 items-center">
          <button 
            id="menu-trigger"
            className="text-on-surface" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-[60] bg-surface flex flex-col p-6 sm:p-12 lg:hidden h-screen"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="text-[10px] uppercase tracking-[0.5em] text-outline">Exploration</span>
              <button onClick={() => setIsMenuOpen(false)}><X className="w-8 h-8" /></button>
            </div>
            <div className="flex flex-col gap-8">
              {navigation.map((item, i) => (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`text-3xl sm:text-4xl font-serif italic text-left transition-colors flex items-center justify-between group ${currentPage === item.id ? 'text-primary' : 'hover:text-primary'}`}
                >
                  {item.name} <ChevronRight className={currentPage === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Area */}
      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <Home key="home" onExplore={() => setCurrentPage('menu')} />}
          {currentPage === 'menu' && <Menu key="menu" />}
          {currentPage === 'reservation' && <Reservation key="reservation" />}
          {currentPage === 'gallery' && <Gallery key="gallery" />}
          {currentPage === 'about' && <About key="about" />}
          {currentPage === 'contact' && <Contact key="contact" />}
        </AnimatePresence>
      </main>

      <Footer onNav={(p) => setCurrentPage(p)} />
    </div>
  );
};

// --- Page Sections ---

const Home: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative"
    >
      {/* Cinematic Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1920" 
            alt="Ambiance Lola Café"
            className="w-full h-full object-cover scale-105 animate-pulse-slow grayscale-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-surface/40 to-surface" />
        </div>

        <div className="relative z-10 px-6 text-center max-w-5xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block"
          >
            L'Avant-Garde de la Gastronomie
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-5xl sm:text-6xl md:text-9xl font-serif italic mb-6 md:mb-10 leading-[0.85]"
          >
            L'Élégance <br />
            <span className="text-white not-italic font-extralight tracking-tighter opacity-80">Redéfinie.</span>
          </motion.h2>

          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-8 sm:mt-12">
            <button onClick={onExplore} className="bg-primary text-on-primary px-8 sm:px-10 py-4 sm:py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-all duration-500 scale-100 hover:scale-105">
              Explorer la Collection
            </button>
            <button className="border border-white/20 px-8 sm:px-10 py-4 sm:py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-primary transition-all duration-500 backdrop-blur-md">
              Notre Héritage
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden sm:flex absolute bottom-12 left-1/2 -translate-x-1/2 flex-col items-center gap-4 opacity-40">
          <span className="text-[9px] uppercase tracking-[0.3em] vertical-text h-16 w-px bg-gradient-to-b from-primary/60 to-transparent mb-4" />
          <span className="text-[9px] uppercase tracking-[0.2em]">Défiler pour Descendre</span>
        </div>
      </section>

      {/* Featured Atmosphere */}
      <section className="py-20 sm:py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div>
          <span className="text-primary text-[10px] uppercase tracking-[0.4em] font-bold mb-6 block">Ambiance</span>
          <h3 className="text-3xl sm:text-4xl md:text-6xl font-serif italic mb-8 leading-tight">Un sanctuaire de <br />lumière et d'ombre.</h3>
          <p className="text-on-surface/60 text-base sm:text-lg leading-relaxed mb-10 max-w-md">
            Situé à la Riviera 3 Cap Nord, Lola Café est le point de rencontre entre l'élégance occidentale et l'hospitalité ivoirienne. Un espace conçu pour la dégustation et l'échange.
          </p>
          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <span className="text-2xl sm:text-3xl font-serif text-primary block mb-2">4.7</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50">Avis Google</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-serif text-primary block mb-2">5 Ans</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50">D'Excellence</span>
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border border-outline/20">
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
              alt="Intérieur"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 glass-card p-10 hidden md:block">
            <p className="font-serif italic text-xl mb-4 italic leading-tight text-primary">"L'expérience occidentale ultime à Abidjan."</p>
            <p className="text-[10px] uppercase tracking-widest font-bold">— Côte d'Ivoire Gastronomie</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const Menu: React.FC = () => {
  const [filter, setFilter] = useState<'all' | MenuItem['category']>('all');
  
  const categories: { id: 'all' | MenuItem['category'], label: string }[] = [
    { id: 'all', label: 'La Collection' },
    { id: 'breakfast', label: 'Petit-Déjeuner' },
    { id: 'brunch', label: 'Brunch' },
    { id: 'specials', label: 'Créations' },
    { id: 'desserts', label: 'Douceurs' },
    { id: 'drinks', label: 'Cafés' },
    { id: 'cocktails', label: 'Cocktails' },
  ];

  const filteredItems = useMemo(() => 
    filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === filter),
  [filter]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-6 min-h-screen max-w-7xl mx-auto"
    >
      <div className="text-center mb-16 sm:mb-24">
        <span className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Sélection Saisonnière</span>
        <h2 className="text-4xl sm:text-5xl md:text-8xl font-serif italic mb-8">Le Menu.</h2>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-3 sm:gap-4 mb-16 sm:mb-20 overflow-x-auto pb-2 sm:pb-0 -mx-6 px-6 sm:mx-0 sm:px-0 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`shrink-0 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-[9px] sm:text-[10px] uppercase tracking-widest font-bold transition-all duration-300 border whitespace-nowrap ${
              filter === cat.id ? 'bg-primary text-on-primary border-primary' : 'border-outline/20 hover:border-primary opacity-60 hover:opacity-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.id}
              className="glass-card overflow-hidden group border-none bg-surface-container/30 hover:bg-surface-container/60 transition-colors"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex justify-between items-end">
                  <div>
                    {item.tags?.map(t => (
                      <span key={t} className="text-[8px] uppercase tracking-widest font-bold bg-primary px-2 py-1 rounded-sm text-on-primary mb-2 inline-block mr-2">
                        {t}
                      </span>
                    ))}
                    <h4 className="text-2xl font-serif italic text-white leading-none">{item.name}</h4>
                  </div>
                  <span className="font-mono text-primary bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg text-sm">{item.price.toLocaleString()} FCFA</span>
                </div>
              </div>
              <div className="p-4 sm:p-8">
                <p className="text-on-surface/50 text-xs sm:text-sm italic mb-6 sm:mb-8 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                   <div className="flex items-center gap-4 pt-4 sm:pt-6 border-t border-outline/10">
                    <div className="flex-1 min-w-0">
                       <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-1">Alchimie</span>
                       <p className="text-[11px] truncate">{item.ingredients?.join(', ')}</p>
                    </div>
                    <span className="font-mono text-primary text-sm shrink-0">{item.price.toLocaleString()} FCFA</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

const Reservation: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    area: 'indoor',
    celebration: 'none',
    name: '',
    email: '',
    phone: ''
  });

  const areas = [
    { id: 'indoor', name: 'Salon des Alchimistes', desc: 'Ambiance feutrée près du bar.' },
    { id: 'terrace', name: 'Terrasse Atoll', desc: 'Vue sur les rues de Paris en plein air.' },
    { id: 'window', name: 'Vue sur Seine', desc: 'Places de choix côté fenêtre.' },
  ];

  const handleConfirmReservation = async () => {
    try {
      const reservationData = {
        ...formData,
        userId: null,
        status: 'confirmed',
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, 'reservations'), reservationData);
      setStep(3);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'reservations');
    }
  };

  const isStep1Valid = formData.date && formData.time;
  const isStep2Valid = formData.name && (formData.email || formData.phone) && formData.phone.length > 5;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-6 min-h-screen"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Hospitalité</span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif italic mb-8">Réservez Votre Table.</h2>
          <div className="flex justify-center gap-4 items-center">
             <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-outline/20'}`} />
             <div className="w-12 h-[1px] bg-outline/20" />
             <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-outline/20'}`} />
             <div className="w-12 h-[1px] bg-outline/20" />
             <div className={`w-2 h-2 rounded-full ${step >= 3 ? 'bg-primary' : 'bg-outline/20'}`} />
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8 md:p-16 border-outline/10 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                  <div className="space-y-3 sm:space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block">Atmosphère</label>
                    <div className="space-y-4">
                      {areas.map(area => (
                        <button
                          key={area.id}
                          onClick={() => setFormData({...formData, area: area.id})}
                          className={`w-full text-left p-4 rounded-xl border transition-all ${
                            formData.area === area.id ? 'border-primary bg-primary/5' : 'border-outline/10 hover:border-primary/40'
                          }`}
                        >
                          <p className="font-serif italic text-lg mb-1">{area.name}</p>
                          <p className="text-[10px] opacity-40">{area.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-10">
                    <div className="grid grid-cols-2 gap-4 sm:gap-8">
                       <div className="space-y-3 sm:space-y-4">
                          <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 flex items-center gap-2"><Calendar className="w-3 h-3" /> Date</label>
                          <input type="date" className="w-full bg-surface-bright/50 border border-outline/20 rounded-xl p-3 sm:p-4 focus:border-primary outline-none text-sm" 
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                          />
                       </div>
                       <div className="space-y-3 sm:space-y-4">
                          <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 flex items-center gap-2"><Clock className="w-3 h-3" /> Heure</label>
                          <select className="w-full bg-surface-bright/50 border border-outline/20 rounded-xl p-3 sm:p-4 focus:border-primary outline-none text-sm"
                            onChange={(e) => setFormData({...formData, time: e.target.value})}
                          >
                            <option value="">Choisir...</option>
                            <option>19:00</option>
                            <option>19:30</option>
                            <option>20:00</option>
                            <option>20:30</option>
                            <option>21:00</option>
                          </select>
                       </div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block">Convives</label>
                      <div className="flex gap-2 sm:gap-4">
                        {['1', '2', '3', '4', '5+'].map(n => (
                          <button
                            key={n}
                            onClick={() => setFormData({...formData, guests: n})}
                            className={`flex-1 p-4 rounded-xl border transition-all ${
                              formData.guests === n ? 'border-primary bg-primary/5 text-primary' : 'border-outline/10'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  disabled={!isStep1Valid}
                  onClick={() => setStep(2)} 
                  className={`w-full py-5 rounded-full font-bold uppercase tracking-widest text-[11px] transition-colors ${
                    isStep1Valid ? 'bg-primary text-on-primary hover:bg-white' : 'bg-outline/20 text-on-surface/40 cursor-not-allowed'
                  }`}
                >
                  Continuer vers les Coordonnées
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="space-y-6 sm:space-y-8 max-w-lg mx-auto">
                   <div className="space-y-3 sm:space-y-4">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block">Nom Complet</label>
                      <input type="text" placeholder="Elias Thorne" className="w-full bg-surface-bright/50 border border-outline/20 rounded-xl p-4 sm:p-5 focus:border-primary outline-none h-14 sm:h-16" 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                     <div className="space-y-3 sm:space-y-4">
                        <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block">Email</label>
                        <input type="email" placeholder="elias@london.com" className="w-full bg-surface-bright/50 border border-outline/20 rounded-xl p-4 sm:p-5 focus:border-primary outline-none h-14 sm:h-16" 
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                     </div>
                     <div className="space-y-3 sm:space-y-4">
                        <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block text-primary">Téléphone (Requis)</label>
                        <input type="tel" placeholder="06 12 34 56 78" className="w-full bg-surface-bright/50 border border-primary/40 rounded-xl p-4 sm:p-5 focus:border-primary outline-none h-14 sm:h-16" 
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                     </div>
                   </div>
                   <div className="space-y-3 sm:space-y-4">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block">Type de Célébration</label>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                         {['Aucune', 'Anniversaire', 'Rencontre', 'Premier Rendez-vous'].map(c => (
                            <button key={c} onClick={() => setFormData({...formData, celebration: c})} className={`p-4 rounded-xl border text-sm ${formData.celebration === c ? 'border-primary bg-primary/5' : 'border-outline/10'}`}>
                               {c}
                            </button>
                         ))}
                      </div>
                   </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 border border-outline/20 py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:border-primary transition-colors">
                    Retour
                  </button>
                  <button 
                    disabled={!isStep2Valid}
                    onClick={handleConfirmReservation} 
                    className={`flex-[2] py-5 rounded-full font-bold uppercase tracking-widest text-[11px] transition-colors ${
                      isStep2Valid ? 'bg-primary text-on-primary hover:bg-white' : 'bg-outline/20 text-on-surface/40 cursor-not-allowed'
                    }`}
                  >
                    Confirmer la Réservation
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 sm:py-20"
              >
                <div className="w-20 sm:w-24 h-20 sm:h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 sm:mb-10 text-primary animate-bounce">
                  <CheckCircle2 className="w-10 sm:w-12 h-10 sm:h-12" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-serif italic mb-6">Réservation Confirmée.</h3>
                <p className="text-on-surface/50 mb-12 max-w-sm mx-auto leading-relaxed">
                  Votre table vous attend, {formData.name.split(' ')[0]}. Une confirmation de votre expérience culinaire vous a été envoyée.
                </p>
                <div className="inline-grid p-8 rounded-2xl bg-surface-bright/30 border border-outline/10 text-left gap-4 backdrop-blur-md">
                   <div className="flex justify-between gap-12 border-b border-outline/5 pb-4">
                      <span className="text-[10px] uppercase tracking-widest opacity-40">Référence</span>
                      <span className="text-xs font-mono">#LOLA-{Math.floor(1000 + Math.random() * 9000)}</span>
                   </div>
                   <div className="flex justify-between gap-12 border-b border-outline/5 pb-4">
                      <span className="text-[10px] uppercase tracking-widest opacity-40">Convives</span>
                      <span className="text-xs font-serif italic text-primary">{formData.guests} Personnes</span>
                   </div>
                   <div className="flex justify-between gap-12">
                      <span className="text-[10px] uppercase tracking-widest opacity-40">Horaires</span>
                      <span className="text-xs font-serif italic text-primary">{formData.time} | {formData.date}</span>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};

const Gallery: React.FC = () => {
  const [activeCat, setActiveCat] = useState('all');
  const cats = [
    { id: 'all', label: 'Tout' },
    { id: 'gastronomie', label: 'Gastronomie' },
    { id: 'cocktails', label: 'Alchimie' },
    { id: 'atmosphère', label: 'Ambiance' },
    { id: 'intérieurs', label: 'Intérieurs' },
    { id: 'café', label: 'Café' }
  ];

  const filtered = activeCat === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(i => i.category === activeCat);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-6 min-h-screen max-w-7xl mx-auto"
    >
      <div className="text-center mb-16 sm:mb-24">
        <span className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Chroniques Visuelles</span>
        <h2 className="text-4xl sm:text-5xl md:text-8xl font-serif italic mb-8">La Galerie.</h2>
        
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 sm:mt-12">
          {cats.map(c => (
            <button 
              key={c.id} 
              onClick={() => setActiveCat(c.id)}
              className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${
                activeCat === c.id ? 'text-primary' : 'opacity-40 hover:opacity-100 hover:text-primary'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12 h-screen-calc">
        {filtered.map((img, i) => (
          <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            key={img.url}
            transition={{ delay: i * 0.05 }}
            className="break-inside-avoid relative group cursor-pointer"
          >
            <div className="overflow-hidden rounded-[2.5rem] border border-outline/10 p-2 glass-card">
              <img 
                src={img.url} 
                className="w-full object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-1000" 
                alt={img.title}
              />
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] flex flex-col items-center justify-center m-2 pointer-events-none text-center">
              <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold mb-2">{img.category}</span>
              <p className="text-2xl font-serif italic text-white px-4">{img.title}</p>
              <div className="mt-8 p-3 rounded-full border border-white/20">
                <Plus className="w-5 h-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

const About: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center mb-20 sm:mb-40">
           <div className="relative">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-outline/10 shadow-3xl"
              >
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200" alt="Lola" className="w-full h-full object-cover grayscale-[0.2]" />
              </motion.div>
              <div className="absolute -bottom-12 -right-12 glass-card p-12 bg-primary/10 border-primary/20 backdrop-blur-3xl hidden md:block animate-fade-in">
                 <h4 className="text-3xl font-serif italic mb-2">Notre Fondatrice</h4>
                 <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60">Lola Marie-Claire</p>
              </div>
           </div>
           <div>
              <span className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Héritage</span>
              <h2 className="text-4xl sm:text-5xl md:text-8xl font-serif italic mb-10 leading-[0.9]">L'Alchimie <br/>Abidjanaise.</h2>
              <p className="text-base sm:text-lg text-on-surface/60 leading-relaxed space-y-8 mb-12">
                L'histoire de Lola a commencé avec une vision simple : apporter une élégance culinaire occidentale au cœur d'Abidjan. Depuis 2019, nous créons des moments d'exception pour nos convives.
                 <br/><br/>
                 Établi à la Riviera 3 Cap Nord, Lola Café se veut un "Atelier des Sens" où chaque plat raconte une histoire de passion, de précision technique et de convivialité.
              </p>
              <div className="flex gap-6 sm:gap-12 py-8 border-t border-outline/10">
                 <div>
                    <span className="text-xl sm:text-3xl font-serif italic text-primary mb-1 block">2019</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Établi en</span>
                 </div>
                 <div>
                    <span className="text-xl sm:text-3xl font-serif italic text-primary mb-1 block">Abidjan</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Localisation</span>
                 </div>
                 <div>
                    <span className="text-xl sm:text-3xl font-serif italic text-primary mb-1 block">100%</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-50">Passion</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="bg-surface-container/30 rounded-[2.5rem] sm:rounded-[5rem] p-8 sm:p-12 md:p-32 text-center relative overflow-hidden border border-outline/5">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/10 blur-[120px] rounded-full" />
           <Feather className="w-16 h-16 text-primary/30 mx-auto mb-12" />
           <blockquote className="text-2xl sm:text-4xl md:text-6xl font-serif italic leading-tight mb-12 max-w-4xl mx-auto">
             "Le luxe n'est pas une question de prix. C'est la profondeur de l'histoire derrière ce que vous vivez."
           </blockquote>
           <cite className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60">— La Vision de Lola Café</cite>
        </div>
      </div>
    </motion.section>
  );
};

const Contact: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 sm:pt-40 pb-24 sm:pb-32 px-6 min-h-screen"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-24 lg:gap-32">
         <div>
            <span className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Connexion</span>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-serif italic mb-12 leading-tight">Engagez le <br/>Dialogue.</h2>
            
            <div className="space-y-8 sm:space-y-12">
               <div className="flex gap-4 sm:gap-8 group">
                  <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-2xl border border-outline/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors duration-500">
                    <MapPin className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif italic mb-2">Lola Café Cap Nord</h4>
                    <p className="text-on-surface/60 leading-relaxed text-sm">
                      Riviera 3 Cap Nord<br/>
                      Abidjan, Côte d'Ivoire
                    </p>
                  </div>
               </div>

               <div className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-2xl border border-outline/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors duration-500">
                    <Clock className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif italic mb-2">Heures d'Ouverture</h4>
                    <p className="text-on-surface/60 leading-relaxed text-sm">
                      Ouvert tous les jours<br/>
                      08:00 à 23:00
                    </p>
                  </div>
               </div>

               <div className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-2xl border border-outline/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors duration-500">
                    <Phone className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif italic mb-2">Contact</h4>
                    <p className="text-on-surface/60 leading-relaxed text-sm">
                      Conciergerie : +225 07 09 19 55 55<br/>
                      Email : Lola.restoci@gmail.com
                    </p>
                  </div>
               </div>
            </div>

            <div className="mt-20 flex gap-6">
               <a href="https://www.instagram.com/lola.cafe.resto" target="_blank" rel="noreferrer" className="p-4 rounded-full border border-outline/20 hover:border-primary hover:text-primary transition-all"><Instagram /></a>
               <a href="https://www.facebook.com/lola.cafe.resto" target="_blank" rel="noreferrer" className="p-4 rounded-full border border-outline/20 hover:border-primary hover:text-primary transition-all"><Facebook /></a>
            </div>
         </div>

         <div className="glass-card p-6 sm:p-12 border-outline/10">
            <h3 className="text-2xl sm:text-3xl font-serif italic mb-8 sm:mb-10">Envoyer un Message</h3>
            <div className="space-y-6 sm:space-y-8">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-3">
                     <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Nom</label>
                     <input type="text" className="w-full bg-surface-bright/30 border border-outline/10 rounded-xl p-4 outline-none focus:border-primary h-14" />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Sujet</label>
                     <input type="text" className="w-full bg-surface-bright/30 border border-outline/10 rounded-xl p-4 outline-none focus:border-primary h-14" />
                  </div>
               </div>
               <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Email</label>
                  <input type="email" className="w-full bg-surface-bright/30 border border-outline/10 rounded-xl p-4 outline-none focus:border-primary h-14" />
               </div>
               <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Message</label>
                  <textarea rows={5} className="w-full bg-surface-bright/30 border border-outline/10 rounded-xl p-4 outline-none focus:border-primary resize-none" />
               </div>
               <button className="w-full bg-primary text-on-primary py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-white transition-colors flex items-center justify-center gap-4 group">
                  Envoyer le Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
               </button>
            </div>
         </div>
      </div>

      <div className="mt-20 sm:mt-32 h-[300px] sm:h-[500px] w-full rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-outline/10 glass-card relative group">
          <iframe
            src="https://maps.google.com/maps?q=5.3570426,-3.9673239&z=17&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.5) invert(0.9)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lola Café - Résidence de la Paix, Abidjan"
          />
          <a
            href="https://maps.app.goo.gl/HsBWpsAevhSqV12H6"
            target="_blank"
            rel="noreferrer"
            className="absolute inset-0 z-10 cursor-pointer"
            aria-label="Ouvrir dans Google Maps"
          />
          <div className="absolute inset-x-0 bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-center text-center p-6 sm:p-12 pointer-events-none">
             <div className="p-3 sm:p-4 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-xl mb-4 sm:mb-6">
                <p className="font-serif italic text-lg sm:text-2xl text-primary">Lola Café Côte d'Ivoire</p>
             </div>
             <p className="text-on-surface/50 text-xs sm:text-sm max-w-md">Retrouvez-nous à la Résidence de la Paix pour une expérience culinaire inoubliable.</p>
          </div>
      </div>
    </motion.section>
  );
};

const Footer: React.FC<{ onNav: (p: Page) => void }> = ({ onNav }) => {
  return (
    <footer className="bg-surface-container py-20 sm:py-32 px-6 border-t border-outline/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-24">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-10">
            <Coffee className="text-primary" />
            <h3 className="text-2xl font-serif italic tracking-wide">Lola Café Narrative</h3>
          </div>
          <p className="text-on-surface/40 max-w-sm mb-12 text-lg leading-relaxed italic font-serif">
            "Un sanctuaire du goût où chaque grain est un héritage et chaque interaction une histoire partagée."
          </p>
          <div className="flex gap-12">
             <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-6">Conciergerie</h4>
                <p className="text-sm opacity-60">+225 07 09 19 55 55</p>
             </div>
             <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-6">Réseaux</h4>
                <div className="flex flex-col gap-2">
                   <a href="https://instagram.com/lola.cafe.resto" target="_blank" rel="noreferrer" className="text-sm opacity-50 hover:opacity-100 transition-opacity underline decoration-primary/0 hover:decoration-primary underline-offset-4">Instagram</a>
                   <a href="https://www.facebook.com/lola.cafe.resto" target="_blank" rel="noreferrer" className="text-sm opacity-50 hover:opacity-100 transition-opacity underline decoration-primary/0 hover:decoration-primary underline-offset-4">Facebook</a>
                </div>
             </div>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-10">Navigation</h4>
          <ul className="space-y-4">
             {[
               { id: 'home', label: 'Accueil' },
               { id: 'menu', label: 'Menu' },
               { id: 'reservation', label: 'Réservation' },
                { id: 'gallery', label: 'Galerie' },
               { id: 'about', label: 'À Propos' },
               { id: 'contact', label: 'Contact' }
             ].map(p => (
               <li key={p.id}>
                 <button onClick={() => onNav(p.id as Page)} className="text-sm opacity-60 hover:opacity-100 hover:text-primary transition-all uppercase tracking-widest text-[11px] font-bold">
                   {p.label}
                 </button>
               </li>
             ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary mb-10">Lettre d'Information</h4>
          <p className="text-xs opacity-50 mb-6 leading-relaxed">Faites partie de notre récit et recevez des invitations exclusives à des dégustations privées et des avant-premières saisonnières.</p>
          <div className="flex gap-2">
             <input type="email" placeholder="votre@email.com" className="bg-surface-bright/30 border border-outline/10 p-4 rounded-full text-xs w-full outline-none focus:border-primary" />
             <button className="bg-primary text-on-primary p-4 rounded-full hover:bg-white transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 sm:mt-32 pt-12 border-t border-outline/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.3em] text-outline font-bold">
        <p>© 2026 Lola Café Narrative. Façonné pour les connaisseurs.</p>
        <div className="flex gap-12">
          <a href="https://www.instagram.com/lola.cafe.resto" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Instagram</a>
          <a href="https://www.facebook.com/lola.cafe.resto" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Facebook</a>
        </div>
      </div>
    </footer>
  );
};

export default App;
