import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Clock, 
  MapPin, 
  Star, 
  Scissors, 
  UserCheck, 
  Calendar, 
  Smartphone, 
  Menu, 
  X, 
  ChevronRight,
  Instagram,
  Facebook
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Data ---

const REVIEWS = [
  {
    id: 1,
    text: "Mi sono trasferito a Saronno e cercavo un nuovo barbiere di fiducia. Direi che questo è stato il primo e anche l’ultimo che ho provato. Mi sono trovato subito bene e ho testato tutti e 3 i ragazzi che sono molto molto bravi. Ho sempre prenotato tramite app, molto pratica e veloce. Da poco hanno creato una loro App personale ‘IMMOBARBERSHOP’ che è ancora più intuitiva e pratica. Direi super consigliato!",
    author: "Epifanio M.",
    rating: 5
  },
  {
    id: 2,
    text: "Taglio sempre impeccabile. Gentili e precisi, ci vado già da qualche anno e mi trovo sempre alla grande. Consigliatissimo se vuoi uscire dal barbiere soddisfatto!",
    author: "Diego A.",
    rating: 5
  },
  {
    id: 3,
    text: "Sono ormai cliente da anni, ogni settimana passo a ritoccare il taglio con Davide, personale super gentile e molto professionale, super consigliato sia per ragazzi che per persone adulte!",
    author: "Andre B.",
    rating: 5
  },
  {
    id: 4,
    text: "Ottimo barber shop! Personale gentile e professionale, taglio perfetto e attenzione ai dettagli. Ambiente accogliente e curato. Consigliatissimo!",
    author: "Andrea V.",
    rating: 5
  },
  {
    id: 5,
    text: "Ottima Barberia, grandi tutti e 3 soprattutto Marco, ragazzi top.",
    author: "Simone T.",
    rating: 5
  },
  {
    id: 6,
    text: "Taglio perfetto ogni volta! Ambiente accogliente e grande attenzione ai dettagli. Il mio punto di riferimento per un look sempre al top!",
    author: "Simone G.",
    rating: 5
  }
];

const GALLERY = [
  { id: 1, url: "/gallery-1.jpg", title: "V-Shape Design & Fade" },
  { id: 2, url: "/gallery-2.jpg", title: "Side Fade con Hair Tattoo" },
  { id: 3, url: "/gallery-3.jpg", title: "Textured Crop & High Fade" },
  { id: 4, url: "/gallery-4.jpg", title: "Slicked Back Texture" }
];

const SERVICE_CATEGORIES = [
  {
    title: "Taglio",
    items: [
      { name: "Taglio capelli", price: "20,00€" },
      { name: "Taglio studente UNDER 20", price: "17,00€", badge: "Promo" },
      { name: "Taglio bambino 0-9 anni", price: "15,00€" },
      { name: "Rasatura totale macchinetta", price: "10,00€" },
    ]
  },
  {
    title: "Barba",
    items: [
      { name: "Barba macchinetta", price: "10,00€" },
      { name: "Barba lunga", price: "15,00€" },
      { name: "Barba all’italiana", price: "12,00€" },
    ]
  },
  {
    title: "Combo",
    items: [
      { name: "Taglio capelli + barba a macchinetta", price: "30,00€" },
      { name: "Taglio capelli + barba a forbice", price: "35,00€" },
      { name: "Taglio capelli + barba Luxury", price: "38,00€" },
    ]
  }
];

const HOURS = [
  { day: "Lunedì", time: "Chiuso" },
  { day: "Martedì", time: "08:30–12:00 / 14:30–19:30" },
  { day: "Mercoledì", time: "08:30–12:00 / 14:30–19:30" },
  { day: "Giovedì", time: "08:30–12:00 / 14:30–19:30" },
  { day: "Venerdì", time: "08:30–19:00" },
  { day: "Sabato", time: "08:30–19:00" },
  { day: "Domenica", time: "Chiuso" }
];

// --- Components ---

const NavItem = ({ href, children, onClick, scrolled }: { href: string; children: React.ReactNode; onClick?: () => void; scrolled: boolean }) => (
  <a 
    href={href} 
    onClick={onClick}
    className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 py-2 border-b-2 border-transparent hover:border-brand-accent ${scrolled ? 'text-brand-dark' : 'text-white'}`}
  >
    {children}
  </a>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [appLink, setAppLink] = useState("https://play.google.com/store/apps/details?id=com.cutapp.immormino&pcampaignid=web_share");

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    if (/android/i.test(userAgent)) {
      setAppLink("https://play.google.com/store/apps/details?id=com.cutapp.immormino&pcampaignid=web_share");
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      setAppLink("https://apps.apple.com/it/app/immo-barbershop/id6754630950");
    }
  }, []);

  const phoneNumber = "+393381728747";
  const formattedPhone = "338 172 8747";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-header py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center relative">
              <img 
                src="/logo.png" 
                alt="Immo Barber Shop Logo" 
                className={`w-full h-full object-contain transition-all duration-500 ${scrolled ? '' : 'brightness-0 invert'}`}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center">
                <Scissors className="text-white w-5 h-5" />
              </div>
            </div>
            <span className={`font-display font-black text-lg md:text-xl tracking-tighter uppercase transition-colors duration-500 ${scrolled ? 'text-brand-dark' : 'text-white'}`}>
              Immo <span className="text-brand-accent">Barber</span> Shop
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavItem href="#chi-siamo" scrolled={scrolled}>Chi Siamo</NavItem>
            <NavItem href="#servizi" scrolled={scrolled}>Servizi</NavItem>
            <NavItem href="#recensioni" scrolled={scrolled}>Recensioni</NavItem>
            <NavItem href="#contatti" scrolled={scrolled}>Contatti</NavItem>
            <a 
              href={`tel:${phoneNumber}`} 
              className="bg-brand-accent text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-accent-dark transition-all shadow-lg hover:shadow-brand-accent/20 btn-premium"
            >
              Chiama Ora
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-brand-dark bg-gray-100' : 'text-white bg-white/10'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-dark md:hidden flex flex-col"
          >
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <span className="font-display font-black text-xl text-white uppercase tracking-tighter">
                Immo <span className="text-brand-accent">Barber</span> Shop
              </span>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 text-white bg-white/10 rounded-lg">
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col gap-2 p-8 items-center justify-center flex-grow">
              {['Chi Siamo', 'Servizi', 'Recensioni', 'Contatti'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-display font-bold text-white hover:text-brand-accent transition-colors py-4 w-full text-center"
                >
                  {item}
                </a>
              ))}
              <div className="mt-12 w-full space-y-4">
                <a 
                  href={`tel:${phoneNumber}`} 
                  target="_parent"
                  className="flex items-center justify-center gap-3 bg-brand-accent text-white py-5 rounded-2xl text-xl font-bold w-full shadow-xl"
                >
                  <Phone size={24} />
                  Chiama Ora
                </a>
                <div className="flex justify-center gap-6 pt-8">
                  <a href="https://www.instagram.com/immo.barbershop" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-brand-accent transition-colors">
                    <Instagram size={32} />
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-dark text-white">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
              alt="Barber Shop Interior" 
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 bg-brand-accent/20 backdrop-blur-md border border-brand-accent/30 px-4 py-1.5 rounded-full mb-8"
              >
                <Star className="w-4 h-4 text-brand-accent fill-brand-accent" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Il miglior Barber Shop a Saronno</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.95] mb-8 tracking-tighter">
                L'ARTE DEL <br />
                <span className="text-gradient">TAGLIO.</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-gray-300 mb-12 max-w-xl leading-relaxed font-medium">
                Professionalità, precisione e uno stile moderno nel cuore di Saronno. <span className="text-white">Definiamo il tuo look, eleviamo la tua fiducia.</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-5">
                <a 
                  href="#prenota" 
                  className="bg-brand-accent text-white px-10 py-5 rounded-2xl font-black text-lg text-center hover:bg-brand-accent-dark transition-all flex items-center justify-center gap-3 shadow-2xl shadow-brand-accent/20 btn-premium"
                >
                  <Phone size={22} />
                  PRENOTA ORA
                </a>
                <a 
                  href="#servizi" 
                  className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-2xl font-black text-lg text-center hover:bg-white/10 transition-all"
                >
                  SCOPRI I SERVIZI
                </a>
              </div>
            </motion.div>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/30"
          >
            <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
          </motion.div>
        </section>

        {/* Strength Points */}
        <section className="py-16 bg-brand-dark border-y border-white/5">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
              {[
                { icon: Scissors, title: "Taglio Preciso", desc: "Dettagli curati" },
                { icon: UserCheck, title: "Professionisti", desc: "Team esperto" },
                { icon: Smartphone, title: "App Pratica", desc: "Prenota veloce" },
                { icon: Clock, title: "Sempre Puntuali", desc: "Zero attese" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-muted rounded-2xl flex items-center justify-center mb-4 text-brand-accent border border-white/5 group-hover:border-brand-accent/50 transition-all duration-500 group-hover:-translate-y-1">
                    <item.icon size={28} />
                  </div>
                  <h3 className="font-display font-bold text-white text-sm md:text-lg mb-1 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-xs text-gray-500 font-medium">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Presentation Section */}
        <section id="chi-siamo" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="w-full lg:w-1/2">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="flex flex-col gap-8"
                >
                  <div className="relative rounded-[2rem] overflow-hidden aspect-square md:aspect-[4/5] shadow-2xl group">
                    <img 
                      src="/foto-barberia.jpg" 
                      alt="Immo Barber Shop - Il Locale" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent"></div>
                  </div>
                  <div className="bg-brand-light p-8 rounded-2xl border-l-4 border-brand-accent shadow-sm">
                    <p className="text-brand-dark font-display font-medium italic text-lg leading-relaxed">
                      "Un ambiente dove la cura del dettaglio incontra l'accoglienza di casa. Ogni cliente è un ospite d'onore."
                    </p>
                  </div>
                </motion.div>
              </div>
              <div className="w-full lg:w-1/2">
                <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-xs mb-6 block">Tradizione & Innovazione</span>
                <h2 className="text-4xl md:text-6xl mb-8 leading-[1.1] tracking-tighter">
                  Professionalità e stile <br /> <span className="text-brand-accent">nel cuore di Saronno.</span>
                </h2>
                <p className="text-gray-600 text-lg md:text-xl mb-10 leading-relaxed">
                  Immo Barber Shop non è solo un posto dove tagliare i capelli. È un punto di riferimento dove ordine, pulizia e competenza si fondono per offrirti un'esperienza superiore.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {[
                    "Ambiente moderno e curato",
                    "Team di 3 professionisti",
                    "Prodotti premium",
                    "Prenotazione via App"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 bg-brand-light p-4 rounded-xl border border-gray-100">
                      <div className="bg-brand-accent/10 p-2 rounded-lg">
                        <ChevronRight className="w-4 h-4 text-brand-accent" />
                      </div>
                      <span className="text-brand-dark font-bold text-sm uppercase tracking-tight">{text}</span>
                    </div>
                  ))}
                </div>
                <a 
                  href="#prenota" 
                  className="inline-flex items-center gap-3 bg-brand-dark text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-brand-accent transition-all shadow-xl btn-premium"
                >
                  PRENOTA IL TUO POSTO
                  <ChevronRight size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servizi" className="py-24 bg-brand-light">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-xs mb-6 block">Menu dei Servizi</span>
              <h2 className="text-4xl md:text-6xl mb-6 tracking-tighter uppercase">Listino <span className="text-brand-accent">Prezzi</span></h2>
              <p className="text-gray-500 text-lg font-medium">Scegli il trattamento perfetto per il tuo stile. Qualità e precisione garantite su ogni servizio.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {SERVICE_CATEGORIES.map((category, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 bg-brand-dark rounded-xl flex items-center justify-center text-brand-accent group-hover:scale-110 transition-transform">
                      <Scissors size={24} />
                    </div>
                    <h3 className="text-2xl font-display font-black uppercase tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  <div className="space-y-8">
                    {category.items.map((item, i) => (
                      <div key={i} className="group/item">
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-black text-brand-dark group-hover/item:text-brand-accent transition-colors leading-tight uppercase tracking-tight">
                                {item.name}
                              </span>
                              {item.badge && (
                                <span className="bg-brand-accent text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                          </div>
                          <span className="font-black text-brand-accent text-xl">{item.price}</span>
                        </div>
                        <div className="h-0.5 w-full bg-gray-100 group-hover/item:bg-brand-accent/20 transition-colors"></div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-20 text-center">
              <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-10">
                * Consulenza e prodotti professionali inclusi
              </p>
              <a 
                href="#prenota" 
                className="inline-flex items-center gap-3 bg-brand-accent text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-brand-accent-dark transition-all shadow-2xl shadow-brand-accent/30 btn-premium"
              >
                PRENOTA APPUNTAMENTO
              </a>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="lavori" className="py-24 bg-brand-dark text-white overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-xs mb-6 block">Portfolio</span>
              <h2 className="text-4xl md:text-6xl mb-6 tracking-tighter uppercase">I Nostri <span className="text-gradient">Lavori</span></h2>
              <p className="text-gray-400 text-lg font-medium">Alcuni dei nostri tagli eseguiti in salone. Precisione millimetrica.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {GALLERY.map((item, i) => (
                <motion.div
                  key={`gal-${item.id}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative rounded-3xl overflow-hidden group aspect-square shadow-2xl"
                >
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="recensioni" className="py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-20 gap-8">
              <div className="max-w-xl text-center md:text-left">
                <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-xs mb-6 block">Testimonianze</span>
                <h2 className="text-4xl md:text-6xl text-brand-dark tracking-tighter uppercase">Dicono <span className="text-brand-accent">Di Noi.</span></h2>
              </div>
              <div className="flex items-center gap-4 bg-brand-dark text-white px-8 py-4 rounded-2xl shadow-xl">
                <div className="flex text-brand-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-current" />)}
                </div>
                <span className="font-black text-2xl">4.9<span className="text-brand-accent">/</span>5</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {REVIEWS.map((review, i) => (
                <motion.div 
                  key={`rev-${review.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-brand-light border border-gray-100 p-10 rounded-[2rem] flex flex-col shadow-sm hover:shadow-xl transition-all duration-500 group"
                >
                  <div className="flex text-brand-accent mb-8">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} className="fill-current" />)}
                  </div>
                  <p className="text-gray-600 italic mb-10 leading-relaxed flex-grow text-lg font-medium">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-4 pt-8 border-t border-gray-200">
                    <div className="w-12 h-12 bg-brand-dark text-brand-accent rounded-xl flex items-center justify-center font-black text-xl group-hover:bg-brand-accent group-hover:text-white transition-colors">
                      {review.author[0]}
                    </div>
                    <span className="font-black text-sm text-brand-dark uppercase tracking-widest">{review.author}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking & Hours */}
        <section id="contatti" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              {/* Hours */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-brand-dark p-10 md:p-16 rounded-[3rem] text-white shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-12 h-12 bg-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent">
                    <Clock size={24} />
                  </div>
                  <h2 className="text-3xl md:text-4xl uppercase tracking-tighter">Orari <span className="text-brand-accent">Apertura</span></h2>
                </div>
                <div className="space-y-6">
                  {HOURS.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0 group">
                      <span className={`font-black uppercase tracking-widest text-xs ${item.time === 'Chiuso' ? 'text-white/30' : 'text-white/70 group-hover:text-brand-accent transition-colors'}`}>{item.day}</span>
                      <span className={`font-black text-sm md:text-base ${item.time === 'Chiuso' ? 'text-red-500/70' : 'text-white'}`}>{item.time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Booking CTA */}
              <motion.div 
                id="prenota"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col justify-center scroll-mt-24"
              >
                <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-xs mb-6 block">Prenota Ora</span>
                <h2 className="text-4xl md:text-6xl mb-8 tracking-tighter uppercase">Semplice, veloce, <br /><span className="text-brand-accent">professionale.</span></h2>
                <p className="text-gray-600 text-lg md:text-xl mb-12 leading-relaxed font-medium">
                  Prenotare il tuo taglio non è mai stato così facile. Puoi chiamarci direttamente o utilizzare la nostra App ufficiale **IMMOBARBERSHOP** per gestire i tuoi appuntamenti in totale autonomia.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <a 
                    href={`tel:${phoneNumber}`} 
                    className="flex flex-col gap-4 p-8 bg-brand-dark text-white rounded-3xl hover:bg-brand-accent transition-all group shadow-xl btn-premium"
                  >
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <Phone size={28} />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/50 uppercase font-black tracking-[0.2em] mb-2">Chiamata Diretta</p>
                      <p className="text-2xl font-black tracking-tighter">{formattedPhone}</p>
                    </div>
                  </a>

                  <a 
                    href={appLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col gap-4 p-8 bg-brand-light border-2 border-gray-100 rounded-3xl hover:border-brand-accent transition-all group shadow-sm"
                  >
                    <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                      <Smartphone size={28} className="text-brand-accent" />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mb-2">App Personale</p>
                      <p className="text-2xl font-black tracking-tighter text-brand-dark">IMMOBARBERSHOP</p>
                    </div>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-24 bg-brand-light">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-1/3 p-10 md:p-16 flex flex-col justify-center bg-brand-dark text-white relative overflow-hidden">
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand-accent/5 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                  <div className="w-14 h-14 bg-brand-accent rounded-2xl flex items-center justify-center mb-10 shadow-lg shadow-brand-accent/20">
                    <MapPin size={28} />
                  </div>
                  <h2 className="text-4xl mb-6 uppercase tracking-tighter">Vieni a <br /><span className="text-brand-accent">Trovarci</span></h2>
                  <p className="text-gray-400 mb-12 font-medium text-lg leading-relaxed">
                    Ci trovi nel cuore di Saronno, pronti ad accoglierti in un ambiente moderno e professionale.
                  </p>
                  <div className="space-y-4 mb-12">
                    <p className="font-black text-xl uppercase tracking-tighter">Immo Barber Shop</p>
                    <p className="text-brand-accent font-bold">Saronno (VA), Italia</p>
                  </div>
                  <a 
                    href="https://www.google.com/maps/search/Immo+Barber+Shop+Saronno" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-white text-brand-dark px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all shadow-xl"
                  >
                    Google Maps <ChevronRight size={18} />
                  </a>
                </div>
                <div className="w-full lg:w-2/3 h-[450px] lg:h-auto relative grayscale hover:grayscale-0 transition-all duration-1000">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2790.173469309193!2d9.036235!3d45.6272514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478691c1d942c021%3A0x8d4eb265d71d5861!2sImmo%20Barber%20Shop!5e0!3m2!1sit!2sit!4v1775134419868!5m2!1sit!2sit" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Immo Barber Shop Location"
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark text-white pt-24 pb-40 md:pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent"></div>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 relative">
                  <img 
                    src="/logo.png" 
                    alt="Immo Barber Shop Logo" 
                    className="w-full h-full object-contain brightness-0 invert"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-display font-black text-3xl tracking-tighter uppercase">
                  Immo <span className="text-brand-accent">Barber</span> Shop
                </span>
              </div>
              <p className="text-gray-400 max-w-md mb-10 leading-relaxed text-lg font-medium">
                Il punto di riferimento a Saronno per chi cerca professionalità, precisione e uno stile moderno. Taglio uomo e cura della barba con passione.
              </p>
              <div className="flex gap-5">
                <a 
                  href="https://www.instagram.com/immo.barbershop" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl hover:bg-brand-accent transition-all group"
                >
                  <Instagram size={24} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm uppercase tracking-widest">Il nostro Instagram</span>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-black mb-8 uppercase tracking-[0.2em] text-xs text-brand-accent">Esplora</h4>
              <ul className="space-y-5 text-gray-400 font-bold text-sm uppercase tracking-widest">
                <li><a href="#chi-siamo" className="hover:text-brand-accent transition-colors">Chi Siamo</a></li>
                <li><a href="#servizi" className="hover:text-brand-accent transition-colors">Servizi</a></li>
                <li><a href="#lavori" className="hover:text-brand-accent transition-colors">Portfolio</a></li>
                <li><a href="#recensioni" className="hover:text-brand-accent transition-colors">Recensioni</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black mb-8 uppercase tracking-[0.2em] text-xs text-brand-accent">Contatti</h4>
              <ul className="space-y-6 text-gray-400 font-bold text-sm uppercase tracking-widest">
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-accent">
                    <Phone size={18} />
                  </div>
                  <a href={`tel:${phoneNumber}`} className="hover:text-white transition-colors">{formattedPhone}</a>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-accent">
                    <MapPin size={18} />
                  </div>
                  <span>Saronno (VA), Italia</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 text-center text-gray-500 text-xs font-bold uppercase tracking-[0.3em]">
            <p>© {new Date().getFullYear()} Immo Barber Shop Saronno. <span className="text-brand-accent/50">Crafted for Excellence.</span></p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-6 bg-brand-dark/80 backdrop-blur-xl mobile-cta-shadow border-t border-white/5">
        <a 
          href={`tel:${phoneNumber}`} 
          className="flex items-center justify-center gap-4 bg-brand-accent text-white w-full py-5 rounded-[1.5rem] font-black text-xl shadow-2xl shadow-brand-accent/30 active:scale-95 transition-all btn-premium"
        >
          <Phone size={24} />
          CHIAMA ORA
        </a>
      </div>
    </div>
  );
}
