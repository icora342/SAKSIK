import React, { useState } from 'react';
import { 
  Phone, 
  Calendar, 
  MessageCircle, 
  Star, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Award, 
  Heart, 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  Sparkles, 
  Menu, 
  X, 
  Quote, 
  Send, 
  Check, 
  ArrowRight,
  Apple
} from 'lucide-react';

// Types
interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export default function App() {
  // Navigation & Modals State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<'reviews' | 'leaveReview' | 'appointment' | null>(null);

  // Interactive Rating State
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [averageRating, setAverageRating] = useState(4.9);
  const [totalRatingsCount, setTotalRatingsCount] = useState(128);

  // Reviews State
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: "Sophie M.",
      rating: 5,
      comment: "J’ai perdu 8kg sans frustration ! Un accompagnement exceptionnel, le Dr Saksik a su adapter mon rééquilibrage alimentaire à mon rythme de vie très intense. Je me sens revivre !",
      date: "Il y a 2 semaines"
    },
    {
      id: 2,
      name: "Camille R.",
      rating: 5,
      comment: "Professionnelle à l’écoute, excellent suivi. Les explications sont claires et on se sent vraiment soutenue à chaque étape. Le cabinet est en plus magnifique et très apaisant.",
      date: "Il y a 1 mois"
    },
    {
      id: 3,
      name: "Laura T.",
      rating: 5,
      comment: "Très satisfaite, je recommande. Après des années de régimes yoyo, j'ai enfin trouvé un équilibre sain grâce aux menus sur mesure et aux conseils précieux sur les aliments coupe-faim naturels.",
      date: "Il y a 2 mois"
    }
  ]);

  // New Review Form State
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', service: 'Perte de poids', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Appointment Form State
  const [appointmentForm, setAppointmentForm] = useState({ name: '', phone: '', email: '', date: '', time: '', type: 'Au cabinet (Marseille 8e)', notes: '' });
  const [appointmentSubmitted, setAppointmentSubmitted] = useState(false);

  // Handle Rating Submission
  const handleRatingClick = (rating: number) => {
    setSelectedRating(rating);
    setRatingSubmitted(true);
    setTotalRatingsCount(prev => prev + 1);
    // Slight adjustment to average for interactive feel
    const newAvg = Number(((averageRating * totalRatingsCount + rating) / (totalRatingsCount + 1)).toFixed(1));
    setAverageRating(newAvg > 5 ? 5 : newAvg);
  };

  // Handle Review Submission
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    
    const createdReview: Review = {
      id: Date.now(),
      name: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: "À l'instant"
    };

    setReviews([createdReview, ...reviews]);
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setNewReview({ name: '', rating: 5, comment: '' });
      setActiveModal('reviews');
    }, 2000);
  };

  // Handle Contact Submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', phone: '', email: '', service: 'Perte de poids', message: '' });
    }, 4000);
  };

  // Handle Appointment Submit
  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppointmentSubmitted(true);
    setTimeout(() => {
      setAppointmentSubmitted(false);
      setAppointmentForm({ name: '', phone: '', email: '', date: '', time: '', type: 'Au cabinet (Marseille 8e)', notes: '' });
      setActiveModal(null);
    }, 3000);
  };

  // Phone & WhatsApp Links
  const phoneNumber = "+33 6 23 27 19 55";
  const phoneCallUrl = "tel:+33623271955";
  const whatsappUrl = "https://wa.me/33623271955?text=Bonjour%20Dr%20Saksik,%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20consultation%20nutritionnelle.";

  // LocalBusiness Schema JSON-LD
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Dr Vanessa Saksik - Nutritionniste Marseille",
    "image": "https://example.com/images/hero.jpg",
    "@id": "https://example.com/#cabinet",
    "url": "https://example.com",
    "telephone": "+33 6 23 27 19 55",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "6 Rue Rocca",
      "addressLocality": "Marseille",
      "postalCode": "13008",
      "addressCountry": "FR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.2738,
      "longitude": 5.3881
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "19:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "13:00"
      }
    ],
    "sameAs": [
      "https://wa.me/33623271955"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": averageRating.toString(),
      "reviewCount": totalRatingsCount.toString()
    },
    "medicalSpecialty": "DietNutrition"
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2C3E35] font-['Poppins',sans-serif] relative selection:bg-[#E2E8E4] selection:text-[#2C3E35]">
      {/* Schema.org Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      {/* TOP BAR / BANNER */}
      <div className="bg-[#2C3E35] text-[#FAF9F5] py-2 px-4 text-xs sm:text-sm font-light text-center z-50 relative border-b border-[#3D5247]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
            <span>Cabinet médical ouvert • Consultations sur rendez-vous au <strong>6 Rue Rocca, 13008 Marseille</strong></span>
          </div>
          <div className="flex items-center gap-6">
            <a href={phoneCallUrl} className="flex items-center gap-1 hover:text-[#C5A059] transition-colors font-medium">
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" /> {phoneNumber}
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-1 hover:text-[#C5A059] transition-colors">
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* 1️⃣ HEADER FIXE PREMIUM */}
      <header className="sticky top-0 left-0 right-0 bg-[#FAF9F5]/95 backdrop-blur-md z-40 border-b border-[#E2E8E4] shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex flex-col group">
            <span className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#2C3E35] group-hover:text-[#C5A059] transition-colors">
              Dr Vanessa Saksik
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#718176] font-medium">
              Nutritionniste à Marseille
            </span>
          </a>

          {/* Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2C3E35]">
            <a href="#accueil" className="hover:text-[#C5A059] transition-colors py-2 border-b-2 border-transparent hover:border-b-[#C5A059]">Accueil</a>
            <a href="#services" className="hover:text-[#C5A059] transition-colors py-2 border-b-2 border-transparent hover:border-b-[#C5A059]">Services</a>
            <a href="#resultats" className="hover:text-[#C5A059] transition-colors py-2 border-b-2 border-transparent hover:border-b-[#C5A059]">Résultats</a>
            <a href="#avis" className="hover:text-[#C5A059] transition-colors py-2 border-b-2 border-transparent hover:border-b-[#C5A059]">Avis</a>
            <a href="#contact" className="hover:text-[#C5A059] transition-colors py-2 border-b-2 border-transparent hover:border-b-[#C5A059]">Contact</a>
            <button 
              onClick={() => setActiveModal('appointment')}
              className="hover:text-[#C5A059] transition-colors py-2 border-b-2 border-transparent hover:border-b-[#C5A059] cursor-pointer font-medium"
            >
              Rendez-vous
            </button>
          </nav>

          {/* CTA Header */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href={phoneCallUrl}
              className="bg-[#2C3E35] hover:bg-[#3A5246] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 border border-[#2C3E35]"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
              <span>Appeler maintenant</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a 
              href={phoneCallUrl}
              className="bg-[#2C3E35] text-white p-2.5 rounded-full shadow-md flex items-center justify-center"
              aria-label="Appeler"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#2C3E35] hover:text-[#C5A059] focus:outline-none"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF9F5] border-b border-[#E2E8E4] px-4 pt-2 pb-6 space-y-3 shadow-xl animate-fade-in">
            <a 
              href="#accueil" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C3E35] hover:bg-[#E2E8E4]/50"
            >
              Accueil
            </a>
            <a 
              href="#services" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C3E35] hover:bg-[#E2E8E4]/50"
            >
              Services
            </a>
            <a 
              href="#resultats" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C3E35] hover:bg-[#E2E8E4]/50"
            >
              Résultats
            </a>
            <a 
              href="#avis" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C3E35] hover:bg-[#E2E8E4]/50"
            >
              Avis
            </a>
            <a 
              href="#contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-[#2C3E35] hover:bg-[#E2E8E4]/50"
            >
              Contact
            </a>
            <button 
              onClick={() => { setIsMobileMenuOpen(false); setActiveModal('appointment'); }} 
              className="w-full text-left px-3 py-2 rounded-lg text-base font-medium text-[#2C3E35] hover:bg-[#E2E8E4]/50"
            >
              Rendez-vous
            </button>
            <div className="pt-4 border-t border-[#E2E8E4] flex flex-col gap-3">
              <a 
                href={phoneCallUrl}
                className="w-full bg-[#2C3E35] text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 shadow-md"
              >
                <Phone className="w-5 h-5 text-[#C5A059]" />
                <span>Appeler maintenant ({phoneNumber})</span>
              </a>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Discuter sur WhatsApp</span>
              </a>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); setActiveModal('appointment'); }} 
                className="w-full bg-[#C5A059] text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-5 h-5" />
                <span>Prendre rendez-vous en ligne</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2️⃣ HERO SECTION IMPACTANTE */}
      <section id="accueil" className="relative overflow-hidden pt-8 pb-16 lg:py-24 bg-gradient-to-b from-[#FAF9F5] via-[#F4F1E8] to-[#FAF9F5]">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#8F9E8B]/10 rounded-l-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-[#C5A059]/10 rounded-tr-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8F9E8B]/20 border border-[#8F9E8B]/30 text-[#2C3E35] text-xs sm:text-sm font-medium">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>Cabinet de Nutrition & Diététique Premium</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#2C3E35] leading-[1.15]">
                Nutritionniste à Marseille – <span className="text-[#8F9E8B] block mt-1">Programme minceur personnalisé</span> et suivi diététique
              </h1>

              <p className="text-lg sm:text-xl text-[#526358] font-light leading-relaxed max-w-2xl">
                Retrouvez votre poids idéal avec un accompagnement professionnel et humain. Une méthode scientifique, bienveillante et sans frustration pour des résultats durables.
              </p>

              {/* Trust Badges under Hero Text */}
              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-[#3D5247] font-medium">
                <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg shadow-sm border border-[#E2E8E4]">
                  <CheckCircle className="w-4 h-4 text-[#8F9E8B]" /> <span>Bilan sur mesure</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg shadow-sm border border-[#E2E8E4]">
                  <CheckCircle className="w-4 h-4 text-[#8F9E8B]" /> <span>Aliments naturels coupe-faim</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg shadow-sm border border-[#E2E8E4]">
                  <CheckCircle className="w-4 h-4 text-[#8F9E8B]" /> <span>Suivi 100% personnalisé</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <button 
                  onClick={() => setActiveModal('appointment')}
                  className="bg-[#C5A059] hover:bg-[#B38E47] text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Prendre rendez-vous</span>
                </button>

                <a 
                  href={phoneCallUrl}
                  className="bg-[#2C3E35] hover:bg-[#3A5246] text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 border border-[#2C3E35]"
                >
                  <Phone className="w-5 h-5 text-[#C5A059]" />
                  <span>Appeler maintenant</span>
                </a>

                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20BA5C] text-white px-6 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Rating Teaser */}
              <div className="pt-4 flex items-center gap-3">
                <div className="flex text-[#C5A059]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#2C3E35]">{averageRating}/5</span>
                <span className="text-xs text-[#718176]">({totalRatingsCount} avis patients certifiés)</span>
              </div>

            </div>

            {/* Right Column: Premium Hero Image & Floating Cards */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative border frame */}
                <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-[#C5A059]/40 -z-10" />
                <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-[#8F9E8B]/20 -z-10" />

                <img 
                  src="/images/hero.jpg" 
                  alt="Dr Vanessa Saksik, Nutritionniste professionnelle souriante en blouse blanche dans son cabinet moderne à Marseille" 
                  className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5] border-4 border-white"
                />

                {/* Floating Badge 1: Satisfaction */}
                <div className="absolute top-6 -left-6 sm:-left-10 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#E2E8E4] flex items-center gap-3 animate-pulse-soft">
                  <div className="w-12 h-12 rounded-full bg-[#8F9E8B]/20 flex items-center justify-center text-[#8F9E8B]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-[#2C3E35]">+95%</div>
                    <div className="text-xs text-[#718176] font-medium">Patients satisfaits</div>
                  </div>
                </div>

                {/* Floating Badge 2: Location */}
                <div className="absolute bottom-6 -right-4 sm:-right-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#E2E8E4] flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#2C3E35]">Cabinet Marseille 8e</div>
                    <div className="text-xs text-[#718176]">6 Rue Rocca, 13008</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3️⃣ SECTION TEXTE PRINCIPAL (CONSERVÉ SANS MODIFICATION + DÉCOUPÉ EN BLOCS ÉLÉGANTS) */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs sm:text-sm uppercase tracking-widest text-[#C5A059] font-bold mb-3">Notre Approche & Philosophie</h2>
            <p className="text-3xl sm:text-4xl font-serif font-bold text-[#2C3E35]">
              Un accompagnement sur mesure pour votre bien-être durable
            </p>
            <div className="w-24 h-1 bg-[#C5A059] mx-auto mt-6 rounded-full"></div>
          </div>

          {/* Block 1: Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C3E35] leading-snug">
                Nutritionniste à Marseille – Programme minceur personnalisé et suivi diététique
              </h3>
              <div className="text-base sm:text-lg text-[#4A5D50] leading-relaxed space-y-4 font-light">
                <p>
                  Vous recherchez un nutritionniste à Marseille ou un diététicien nutritionniste à Marseille et ses environs pour vous accompagner dans votre perte de poids, votre rééquilibrage alimentaire ou la mise en place d’un programme nutritionnel sur sur mesure ?
                </p>
                <p className="p-4 bg-[#FAF9F5] border-l-4 border-[#8F9E8B] rounded-r-xl font-medium text-[#2C3E35] shadow-sm">
                  Notre cabinet de nutrition à Marseille vous propose un accompagnement professionnel, humain et personnalisé pour atteindre vos objectifs de santé et de bien-être durable.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#8F9E8B]/20 to-[#C5A059]/20 rounded-3xl blur-lg -z-10" />
                <img 
                  src="/images/consultation.jpg" 
                  alt="Consultation nutritionnelle avec cliente à Marseille" 
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[16/10]"
                />
              </div>
            </div>
          </div>

          {/* Block 2: Plans alimentaires & Menus diététiques */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-[#FAF9F5] p-8 sm:p-12 rounded-3xl border border-[#E2E8E4] shadow-sm">
            <div className="lg:col-span-6">
              <div className="relative">
                <img 
                  src="/images/aliments-sains.jpg" 
                  alt="Aliments sains méditerranéens et nutrition sur mesure" 
                  className="rounded-2xl shadow-lg w-full object-cover aspect-[16/10]"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-md hidden sm:flex items-center gap-3 border border-[#E2E8E4]">
                  <Apple className="w-8 h-8 text-[#8F9E8B]" />
                  <span className="text-sm font-semibold text-[#2C3E35]">Alimentation naturelle</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <div className="text-base sm:text-lg text-[#4A5D50] leading-relaxed space-y-6 font-light">
                <p>
                  Nous élaborons des plans alimentaires personnalisés basés sur des aliments reconnus pour leurs bienfaits, validés par les recommandations des grandes institutions de santé. Chaque programme minceur est adapté à votre métabolisme, votre mode de vie et vos objectifs (perte de poids rapide, stabilisation, alimentation équilibrée, etc.).
                </p>
                
                <div>
                  <h4 className="font-serif font-bold text-xl text-[#2C3E35] mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#C5A059]" /> Nos menus diététiques sont conçus pour :
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base font-medium text-[#2C3E35]">
                    <li className="flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-xs border border-[#E2E8E4]">
                      <Check className="w-5 h-5 text-[#8F9E8B] shrink-0" />
                      <span>favoriser la perte de poids durable</span>
                    </li>
                    <li className="flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-xs border border-[#E2E8E4]">
                      <Check className="w-5 h-5 text-[#8F9E8B] shrink-0" />
                      <span>réduire les excès de calories</span>
                    </li>
                    <li className="flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-xs border border-[#E2E8E4]">
                      <Check className="w-5 h-5 text-[#8F9E8B] shrink-0" />
                      <span>limiter les fringales et le grignotage</span>
                    </li>
                    <li className="flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-xs border border-[#E2E8E4]">
                      <Check className="w-5 h-5 text-[#8F9E8B] shrink-0" />
                      <span>améliorer votre santé globale</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: Aliments naturels & Suivi */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-6">
              <div className="text-base sm:text-lg text-[#4A5D50] leading-relaxed space-y-6 font-light">
                <p className="bg-[#FAF9F5] p-6 rounded-2xl border-l-4 border-[#C5A059] shadow-sm">
                  Nous intégrons également des aliments naturels, notamment certains fruits aux propriétés coupe-faim, pour vous aider à contrôler vos envies de sucre et maintenir votre motivation.
                </p>
                <p>
                  Grâce à notre expertise en nutrition et diététique à Marseille, vous bénéficiez d’un suivi sérieux, de conseils pratiques et d’un accompagnement efficace pour retrouver une alimentation saine et un poids stable.
                </p>
                <p className="text-xl font-medium text-[#2C3E35] pt-2">
                  Faites confiance à un nutritionniste expérimenté à Marseille et rejoignez nos nombreux patients satisfaits.
                </p>
              </div>

              <div className="pt-4">
                <button 
                  onClick={() => setActiveModal('appointment')}
                  className="bg-[#2C3E35] hover:bg-[#3A5246] text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 cursor-pointer"
                >
                  <Calendar className="w-5 h-5 text-[#C5A059]" />
                  <span>Prenez rendez-vous</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 grid grid-cols-2 gap-4">
              <img 
                src="/images/fruits-coupe-faim.jpg" 
                alt="Fruits frais coupe-faim et alimentation saine" 
                className="rounded-2xl shadow-md w-full object-cover aspect-square"
              />
              <img 
                src="/images/perte-poids.jpg" 
                alt="Perte de poids avant/après symbolique et réussite" 
                className="rounded-2xl shadow-md w-full object-cover aspect-square"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 4️⃣ SECTION EXPERTISE / PROFIL */}
      <section className="py-20 bg-[#FAF9F5] border-y border-[#E2E8E4] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E2E8E4]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Doctor Photo */}
              <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full">
                <img 
                  src="/images/dr-vanessa.jpg" 
                  alt="Dr Vanessa Saksik, Nutritionniste diplômée d'État à Marseille" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                <div className="absolute bottom-6 left-6 right-6 lg:hidden text-white">
                  <h3 className="text-2xl font-serif font-bold">Dr Vanessa Saksik</h3>
                  <p className="text-sm opacity-90">Nutritionniste diplômée d'État</p>
                </div>
              </div>

              {/* Doctor Profile Text & Badges */}
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
                <div className="hidden lg:block">
                  <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">Votre Experte Santé</span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C3E35] mt-1">Dr Vanessa Saksik</h3>
                  <p className="text-lg text-[#8F9E8B] font-medium">Nutritionniste</p>
                </div>

                <div className="text-base sm:text-lg text-[#4A5D50] leading-relaxed font-light border-l-4 border-[#8F9E8B] pl-6 py-2 bg-[#FAF9F5]/50 rounded-r-xl">
                  Nutritionniste diplômée d’État, plusieurs années d’expérience, accompagnement personnalisé, nombreux clients satisfaits, approche humaine et scientifique.
                </div>

                {/* Badges Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-3 bg-[#FAF9F5] p-4 rounded-xl border border-[#E2E8E4]">
                    <div className="w-10 h-10 rounded-full bg-[#8F9E8B]/20 flex items-center justify-center text-[#8F9E8B] shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#2C3E35] text-base">✔ Diplômée d’État</span>
                  </div>

                  <div className="flex items-center gap-3 bg-[#FAF9F5] p-4 rounded-xl border border-[#E2E8E4]">
                    <div className="w-10 h-10 rounded-full bg-[#8F9E8B]/20 flex items-center justify-center text-[#8F9E8B] shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#2C3E35] text-base">✔ Expérimentée</span>
                  </div>

                  <div className="flex items-center gap-3 bg-[#FAF9F5] p-4 rounded-xl border border-[#E2E8E4]">
                    <div className="w-10 h-10 rounded-full bg-[#8F9E8B]/20 flex items-center justify-center text-[#8F9E8B] shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#2C3E35] text-base">✔ Suivi personnalisé</span>
                  </div>

                  <div className="flex items-center gap-3 bg-[#FAF9F5] p-4 rounded-xl border border-[#E2E8E4]">
                    <div className="w-10 h-10 rounded-full bg-[#8F9E8B]/20 flex items-center justify-center text-[#8F9E8B] shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#2C3E35] text-base">✔ Résultats durables</span>
                  </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center">
                  <button 
                    onClick={() => setActiveModal('appointment')}
                    className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#B38E47] text-white px-8 py-4 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Prendre rendez-vous au cabinet</span>
                  </button>
                  <a 
                    href={phoneCallUrl}
                    className="w-full sm:w-auto bg-[#FAF9F5] hover:bg-[#E2E8E4] text-[#2C3E35] border border-[#2C3E35]/20 px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5 text-[#C5A059]" />
                    <span>{phoneNumber}</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ SECTION SERVICES */}
      <section id="services" className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs sm:text-sm uppercase tracking-widest text-[#C5A059] font-bold mb-3">Nos Domaines d'Intervention</h2>
            <p className="text-3xl sm:text-4xl font-serif font-bold text-[#2C3E35]">
              Des solutions nutritionnelles adaptées à chaque objectif
            </p>
            <div className="w-24 h-1 bg-[#C5A059] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#E2E8E4]">
                  🥗
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2C3E35] mb-3 group-hover:text-[#C5A059] transition-colors">
                  Rééquilibrage alimentaire
                </h3>
                <p className="text-[#526358] font-light leading-relaxed mb-6">
                  Apprenez à manger sainement sans frustration ni privation. Retrouvez le plaisir de vous nourrir avec des aliments bruts et savoureux.
                </p>
              </div>
              <button 
                onClick={() => setActiveModal('appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C3E35] group-hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>Prendre rendez-vous</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 2 */}
            <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#E2E8E4]">
                  ⚖️
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2C3E35] mb-3 group-hover:text-[#C5A059] transition-colors">
                  Perte de poids durable
                </h3>
                <p className="text-[#526358] font-light leading-relaxed mb-6">
                  Un programme minceur sur mesure pour en finir avec l'effet yoyo. Perdez du poids à votre rythme grâce à un métabolisme relancé.
                </p>
              </div>
              <button 
                onClick={() => setActiveModal('appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C3E35] group-hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>Prendre rendez-vous</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 3 */}
            <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#E2E8E4]">
                  🍎
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2C3E35] mb-3 group-hover:text-[#C5A059] transition-colors">
                  Menus personnalisés
                </h3>
                <p className="text-[#526358] font-light leading-relaxed mb-6">
                  Des recettes et plans alimentaires adaptés à vos goûts, vos contraintes familiales et professionnelles. Intégration d'aliments coupe-faim naturels.
                </p>
              </div>
              <button 
                onClick={() => setActiveModal('appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C3E35] group-hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>Prendre rendez-vous</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 4 */}
            <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#E2E8E4]">
                  💪
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2C3E35] mb-3 group-hover:text-[#C5A059] transition-colors">
                  Motivation & suivi
                </h3>
                <p className="text-[#526358] font-light leading-relaxed mb-6">
                  Un accompagnement bienveillant et régulier pour maintenir votre cap, surmonter les obstacles et célébrer chaque victoire.
                </p>
              </div>
              <button 
                onClick={() => setActiveModal('appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C3E35] group-hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>Prendre rendez-vous</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 5 */}
            <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#E2E8E4]">
                  👩‍⚕️
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2C3E35] mb-3 group-hover:text-[#C5A059] transition-colors">
                  Conseils santé
                </h3>
                <p className="text-[#526358] font-light leading-relaxed mb-6">
                  Prise en charge diététique des troubles métaboliques (cholestérol, diabète, hypertension) en accord avec votre médecin traitant.
                </p>
              </div>
              <button 
                onClick={() => setActiveModal('appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C3E35] group-hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>Prendre rendez-vous</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 6 */}
            <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 border border-[#E2E8E4]">
                  📈
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2C3E35] mb-3 group-hover:text-[#C5A059] transition-colors">
                  Stabilisation poids
                </h3>
                <p className="text-[#526358] font-light leading-relaxed mb-6">
                  La phase clé de votre réussite : consolider votre nouveau poids sur le long terme tout en profitant d'une vie sociale épanouie.
                </p>
              </div>
              <button 
                onClick={() => setActiveModal('appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C3E35] group-hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>Prendre rendez-vous</span> <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Section bottom banner */}
          <div className="mt-16 bg-[#2C3E35] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-3 text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold">Besoin d'un plan alimentaire sur mesure ?</h3>
              <p className="text-[#FAF9F5]/80 text-base max-w-xl font-light">
                Lors de notre première consultation au cabinet de Marseille, nous réaliserons un bilan complet pour définir votre objectif personnalisé.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <button 
                onClick={() => setActiveModal('appointment')}
                className="bg-[#C5A059] hover:bg-[#B38E47] text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Prendre rendez-vous</span>
              </button>
              <a 
                href={phoneCallUrl} 
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 border border-white/20"
              >
                <Phone className="w-5 h-5 text-[#C5A059]" />
                <span>{phoneNumber}</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 6️⃣ SECTION RÉSULTATS / CONFIANCE */}
      <section id="resultats" className="py-20 bg-[#2C3E35] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs sm:text-sm uppercase tracking-widest text-[#C5A059] font-bold mb-3">L'Excellence en Chiffres</h2>
            <p className="text-3xl sm:text-4xl font-serif font-bold">
              Des résultats concrets et un suivi de haute qualité
            </p>
            <div className="w-24 h-1 bg-[#C5A059] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
            
            {/* Counter 1 */}
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] mx-auto mb-4">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-4xl sm:text-5xl font-serif font-bold text-[#C5A059] mb-2">+500</div>
              <div className="text-sm sm:text-base text-[#FAF9F5]/80 font-medium">clients accompagnés</div>
            </div>

            {/* Counter 2 */}
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] mx-auto mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <div className="text-4xl sm:text-5xl font-serif font-bold text-[#C5A059] mb-2">+95%</div>
              <div className="text-sm sm:text-base text-[#FAF9F5]/80 font-medium">satisfaction</div>
            </div>

            {/* Counter 3 */}
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] mx-auto mb-4">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-4xl sm:text-5xl font-serif font-bold text-[#C5A059] mb-2">+10 ans</div>
              <div className="text-sm sm:text-base text-[#FAF9F5]/80 font-medium">expérience</div>
            </div>

            {/* Counter 4 */}
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] mx-auto mb-4">
                <Star className="w-6 h-6" />
              </div>
              <div className="text-4xl sm:text-5xl font-serif font-bold text-[#C5A059] mb-2">{averageRating}/5</div>
              <div className="text-sm sm:text-base text-[#FAF9F5]/80 font-medium">Note moyenne</div>
            </div>

          </div>

          {/* Interactive Rating System Inside Section */}
          <div className="mt-16 bg-white text-[#2C3E35] p-8 sm:p-12 rounded-3xl shadow-2xl max-w-3xl mx-auto text-center border border-[#E2E8E4]">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-2">Que pensez-vous de notre accompagnement ?</h3>
            <p className="text-[#526358] text-sm sm:text-base mb-6 font-light">
              Votre avis est précieux pour nous aider à maintenir l'excellence de notre suivi diététique.
            </p>

            <div className="flex items-center justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingClick(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                  className="p-2 transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                  aria-label={`Noter ${star} étoiles`}
                >
                  <Star 
                    className={`w-10 h-10 sm:w-12 sm:h-12 transition-colors duration-200 ${
                      star <= (hoveredStar ?? selectedRating ?? averageRating)
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#D4DCD6]'
                    }`} 
                  />
                </button>
              ))}
            </div>

            {ratingSubmitted ? (
              <div className="bg-[#8F9E8B]/20 text-[#2C3E35] p-4 rounded-xl font-medium flex items-center justify-center gap-2 animate-fade-in border border-[#8F9E8B]/30">
                <CheckCircle className="w-5 h-5 text-[#8F9E8B]" />
                <span>Merci pour votre note de {selectedRating} étoiles ! Votre évaluation a été prise en compte.</span>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-[#718176]">
                Cliquez sur les étoiles pour attribuer votre note (Moyenne actuelle : <strong>{averageRating}/5</strong> sur {totalRatingsCount} avis)
              </p>
            )}
          </div>

        </div>
      </section>

      {/* 8️⃣ WIDGET AVIS CLIENTS AVEC FENÊTRE MODALE */}
      <section id="avis" className="py-20 lg:py-28 bg-[#FAF9F5] relative border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs sm:text-sm uppercase tracking-widest text-[#C5A059] font-bold mb-3">Témoignages Patients</h2>
            <p className="text-3xl sm:text-4xl font-serif font-bold text-[#2C3E35]">
              Ce que nos patients disent de leur transformation
            </p>
            <div className="w-24 h-1 bg-[#C5A059] mx-auto mt-6 rounded-full"></div>
          </div>

          {/* 3 Featured Reviews Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {reviews.slice(0, 3).map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-[#E2E8E4] flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
                <div>
                  <div className="flex items-center gap-1 text-[#C5A059] mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-10 h-10 text-[#8F9E8B]/20 mb-2" />
                  <p className="text-[#2C3E35] font-medium text-base sm:text-lg italic mb-6 leading-relaxed">
                    “{review.comment}”
                  </p>
                </div>
                <div className="pt-4 border-t border-[#FAF9F5] flex justify-between items-center text-sm">
                  <span className="font-bold text-[#2C3E35]">— {review.name}</span>
                  <span className="text-xs text-[#718176]">{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Trigger Button for Modal */}
          <div className="text-center">
            <button
              onClick={() => setActiveModal('reviews')}
              className="bg-[#2C3E35] hover:bg-[#3A5246] text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-3 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-[#C5A059]" />
              <span>Voir tous les avis clients ({reviews.length})</span>
            </button>
          </div>

        </div>
      </section>

      {/* SECTION CABINET MARSEILLE GALLERY */}
      <section className="py-16 bg-white border-b border-[#E2E8E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold">Un cadre prestigieux</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C3E35]">Votre cabinet de nutrition à Marseille 8e</h2>
              <p className="text-[#526358] font-light leading-relaxed">
                Situé au cœur du 8ème arrondissement de Marseille, au 6 Rue Rocca, notre cabinet vous accueille dans un espace moderne, chaleureux et confidentiel, entièrement pensé pour votre confort et votre bien-être.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2C3E35] bg-[#FAF9F5] py-2 px-4 rounded-lg border border-[#E2E8E4]">
                  <MapPin className="w-4 h-4 text-[#C5A059]" /> <span>Accès facile & Parking à proximité</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <img 
                src="/images/cabinet-marseille.jpg" 
                alt="Cabinet de nutrition moderne et luxueux à Marseille" 
                className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
              />
              <img 
                src="/images/femme-heureuse.jpg" 
                alt="Femme heureuse en bonne santé à Marseille" 
                className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9️⃣ SECTION CONTACT */}
      <section id="contact" className="py-20 lg:py-28 bg-[#FAF9F5] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs sm:text-sm uppercase tracking-widest text-[#C5A059] font-bold mb-3">Prendre Contact</h2>
            <p className="text-3xl sm:text-4xl font-serif font-bold text-[#2C3E35]">
              Démarrez votre transformation dès aujourd'hui
            </p>
            <div className="w-24 h-1 bg-[#C5A059] mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Info & Google Maps */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Info Cards */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#E2E8E4] space-y-6">
                <h3 className="font-serif font-bold text-2xl text-[#2C3E35] mb-4">Informations Pratiques</h3>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0 mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2C3E35] text-base">Adresse du cabinet</h4>
                    <p className="text-[#526358] text-sm mt-1 leading-relaxed font-light">
                      6 Rue Rocca, 13008 Marseille, France
                    </p>
                    <span className="inline-block mt-1 text-xs font-semibold text-[#8F9E8B]">Quartier Prado / Périer</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#8F9E8B]/20 flex items-center justify-center text-[#8F9E8B] shrink-0 mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2C3E35] text-base">Téléphone direct</h4>
                    <a href={phoneCallUrl} className="text-[#C5A059] font-bold text-base hover:underline block mt-1">
                      {phoneNumber}
                    </a>
                    <p className="text-xs text-[#718176] mt-0.5">Secrétariat ouvert du lundi au samedi</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0 mt-1">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#2C3E35] text-base">Horaires d'ouverture</h4>
                    <p className="text-[#526358] text-sm mt-1 space-y-1 font-light">
                      <span className="block"><strong>Lun - Ven :</strong> 9h00 - 19h30</span>
                      <span className="block"><strong>Samedi :</strong> 9h00 - 13h00</span>
                      <span className="block text-xs text-[#718176]">Consultations sur rendez-vous uniquement</span>
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8E4]">
                  <button 
                    onClick={() => setActiveModal('appointment')}
                    className="w-full bg-[#C5A059] hover:bg-[#B38E47] text-white py-4 rounded-xl font-semibold shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Prendre rendez-vous en ligne</span>
                  </button>
                </div>

              </div>

              {/* Google Maps Embed */}
              <div className="bg-white p-3 rounded-3xl shadow-sm border border-[#E2E8E4] overflow-hidden">
                <iframe 
                  title="Carte du cabinet Dr Vanessa Saksik Marseille"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2904.547146524317!2d5.385891415488583!3d43.27380197913596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9c7c4b0f0b0b1%3A0x80c0b0b0b0b0b0b0!2s6%20Rue%20Rocca%2C%2013008%20Marseille%2C%20France!5e0!3m2!1sfr!2sfr!4v1620000000000!5m2!1sfr!2sfr" 
                  width="100%" 
                  height="320" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy"
                  className="rounded-2xl"
                />
              </div>

            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-[#E2E8E4]">
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#2C3E35] mb-2">Envoyer un message</h3>
              <p className="text-[#526358] text-sm sm:text-base mb-8 font-light">
                Vous avez une question ou souhaitez être rappelé(e) ? Remplissez le formulaire ci-dessous, le Dr Saksik vous répondra dans les plus brefs délais.
              </p>

              {contactSubmitted ? (
                <div className="bg-[#8F9E8B]/20 border border-[#8F9E8B]/30 p-8 rounded-2xl text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#8F9E8B] text-white flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-[#2C3E35]">Message envoyé avec succès !</h4>
                  <p className="text-[#4A5D50] text-base font-light max-w-md mx-auto">
                    Merci pour votre message. Le Dr Vanessa Saksik a bien reçu votre demande et vous contactera très rapidement par téléphone ou email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre nom complet *</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        placeholder="ex: Marie Dubois"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre téléphone *</label>
                      <input 
                        type="tel" 
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                        placeholder="ex: 06 12 34 56 78"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre adresse email *</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        placeholder="ex: marie@gmail.com"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Motif de consultation</label>
                      <select 
                        value={contactForm.service}
                        onChange={(e) => setContactForm({...contactForm, service: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all text-[#2C3E35]"
                      >
                        <option value="Perte de poids">Perte de poids durable</option>
                        <option value="Rééquilibrage">Rééquilibrage alimentaire</option>
                        <option value="Suivi diététique">Suivi diététique médical</option>
                        <option value="Autre">Autre demande</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre message ou question *</label>
                    <textarea 
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      placeholder="Décrivez brièvement votre situation et vos objectifs..."
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all resize-none"
                    />
                  </div>

                  <div className="text-xs text-[#718176] flex items-center gap-2 font-light">
                    <ShieldCheck className="w-4 h-4 text-[#8F9E8B] shrink-0" />
                    <span>Vos données sont strictement confidentielles et protégées par le secret médical.</span>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#2C3E35] hover:bg-[#3A5246] text-white py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-5 h-5 text-[#C5A059]" />
                    <span>Envoyer ma demande</span>
                  </button>
                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* 🔟 FOOTER PREMIUM */}
      <footer className="bg-[#2C3E35] text-[#FAF9F5] pt-16 pb-24 sm:pb-16 border-t border-[#3D5247] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-[#3D5247]">
            
            {/* Col 1 */}
            <div className="space-y-4">
              <span className="font-serif text-2xl font-bold tracking-tight text-white block">
                Dr Vanessa Saksik
              </span>
              <p className="text-sm text-[#FAF9F5]/80 font-light leading-relaxed">
                Nutritionniste diplômée d'État à Marseille. Accompagnement bienveillant, programme minceur personnalisé et rééquilibrage alimentaire sur mesure.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <a href={phoneCallUrl} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A059] transition-colors text-white">
                  <Phone className="w-4 h-4" />
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors text-white">
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg text-[#C5A059]">Navigation rapide</h4>
              <ul className="space-y-2 text-sm text-[#FAF9F5]/80 font-light">
                <li><a href="#accueil" className="hover:text-[#C5A059] transition-colors">Accueil</a></li>
                <li><a href="#services" className="hover:text-[#C5A059] transition-colors">Nos Services</a></li>
                <li><a href="#resultats" className="hover:text-[#C5A059] transition-colors">Résultats & Chiffres</a></li>
                <li><a href="#avis" className="hover:text-[#C5A059] transition-colors">Avis Patients</a></li>
                <li><a href="#contact" className="hover:text-[#C5A059] transition-colors">Contact & Accès</a></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg text-[#C5A059]">Nos Spécialités</h4>
              <ul className="space-y-2 text-sm text-[#FAF9F5]/80 font-light">
                <li>Programme minceur Marseille</li>
                <li>Rééquilibrage alimentaire</li>
                <li>Perte de poids durable</li>
                <li>Suivi diététique personnalisé</li>
                <li>Aliments naturels coupe-faim</li>
              </ul>
            </div>

            {/* Col 4 */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg text-[#C5A059]">Contact & Cabinet</h4>
              <ul className="space-y-3 text-sm text-[#FAF9F5]/80 font-light">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                  <span>6 Rue Rocca, 13008 Marseille, France</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <a href={phoneCallUrl} className="hover:text-[#C5A059] transition-colors font-medium">{phoneNumber}</a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Lun - Ven : 9h - 19h30 | Sam : 9h - 13h</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Footer Info */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#FAF9F5]/60 font-light">
            <p>© {new Date().getFullYear()} Dr Vanessa Saksik - Nutritionniste Marseille. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#C5A059] transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-[#C5A059] transition-colors">Politique de confidentialité</a>
              <a href="#" className="hover:text-[#C5A059] transition-colors">Gestion des cookies</a>
            </div>
          </div>

        </div>
      </footer>

      {/* STICKY CTA MOBILE (OBLIGATOIRE) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#E2E8E4] p-3 z-40 flex items-center justify-between gap-2 shadow-2xl animate-fade-in">
        <a 
          href={phoneCallUrl}
          className="flex-1 bg-[#2C3E35] text-white py-3 px-3 rounded-xl font-medium text-center text-xs flex items-center justify-center gap-1.5 shadow-md"
        >
          <Phone className="w-4 h-4 text-[#C5A059]" />
          <span>Appeler</span>
        </a>
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 bg-[#25D366] text-white py-3 px-3 rounded-xl font-medium text-center text-xs flex items-center justify-center gap-1.5 shadow-md"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <button 
          onClick={() => setActiveModal('appointment')}
          className="flex-1 bg-[#C5A059] text-white py-3 px-3 rounded-xl font-medium text-center text-xs flex items-center justify-center gap-1.5 shadow-md"
        >
          <Calendar className="w-4 h-4" />
          <span>Rdv</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* MODALE 1: WIDGET AVIS CLIENTS */}
      {/* ========================================================================= */}
      {activeModal === 'reviews' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-[#E2E8E4] overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 sm:p-8 bg-[#FAF9F5] border-b border-[#E2E8E4] flex justify-between items-center">
              <div>
                <h3 className="font-serif font-bold text-2xl text-[#2C3E35]">Avis Patients Certifiés</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex text-[#C5A059]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-[#2C3E35]">{averageRating}/5</span>
                  <span className="text-xs text-[#718176]">({reviews.length} avis affichés)</span>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full bg-white border border-[#E2E8E4] flex items-center justify-center text-[#2C3E35] hover:bg-[#E2E8E4] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Reviews List */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
              {reviews.map((review) => (
                <div key={review.id} className="bg-[#FAF9F5] p-6 rounded-2xl border border-[#E2E8E4]">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-[#2C3E35] text-base">{review.name}</h4>
                      <span className="text-xs text-[#718176]">{review.date}</span>
                    </div>
                    <div className="flex text-[#C5A059]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#4A5D50] text-sm sm:text-base font-light leading-relaxed italic">
                    “{review.comment}”
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-[#FAF9F5] border-t border-[#E2E8E4] flex flex-col sm:flex-row justify-between items-center gap-4">
              <button 
                onClick={() => setActiveModal('leaveReview')}
                className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#B38E47] text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Star className="w-4 h-4" />
                <span>Laisser un avis</span>
              </button>
              <button 
                onClick={() => setActiveModal(null)}
                className="w-full sm:w-auto bg-[#2C3E35] hover:bg-[#3A5246] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all"
              >
                Fermer la fenêtre
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODALE 2: LAISSER UN AVIS */}
      {/* ========================================================================= */}
      {activeModal === 'leaveReview' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-[#E2E8E4] overflow-hidden">
            
            <div className="p-6 bg-[#FAF9F5] border-b border-[#E2E8E4] flex justify-between items-center">
              <h3 className="font-serif font-bold text-2xl text-[#2C3E35]">Partager votre expérience</h3>
              <button 
                onClick={() => setActiveModal('reviews')}
                className="w-10 h-10 rounded-full bg-white border border-[#E2E8E4] flex items-center justify-center text-[#2C3E35] hover:bg-[#E2E8E4] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {reviewSubmitted ? (
                <div className="text-center py-8 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#8F9E8B] text-white flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-[#2C3E35]">Merci pour votre témoignage !</h4>
                  <p className="text-[#4A5D50] text-sm font-light">Votre avis a été ajouté avec succès à notre livre d'or.</p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre Prénom et Initiale *</label>
                    <input 
                      type="text" 
                      required
                      value={newReview.name}
                      onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                      placeholder="ex: Sophie M."
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre Note sur 5 *</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({...newReview, rating: star})}
                          className="p-1 focus:outline-none cursor-pointer"
                        >
                          <Star className={`w-8 h-8 ${star <= newReview.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#D4DCD6]'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre Commentaire *</label>
                    <textarea 
                      rows={4} 
                      required
                      value={newReview.comment}
                      onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                      placeholder="Racontez votre perte de poids, le suivi, l'accueil au cabinet..."
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all resize-none"
                    />
                  </div>

                  <div className="flex gap-4 pt-2">
                    <button 
                      type="button"
                      onClick={() => setActiveModal('reviews')}
                      className="flex-1 bg-[#FAF9F5] hover:bg-[#E2E8E4] text-[#2C3E35] py-3.5 rounded-xl font-semibold border border-[#D4DCD6] transition-all"
                    >
                      Annuler
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-[#C5A059] hover:bg-[#B38E47] text-white py-3.5 rounded-xl font-semibold shadow-md transition-all"
                    >
                      Publier mon avis
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODALE 3: PRENDRE RENDEZ-VOUS */}
      {/* ========================================================================= */}
      {activeModal === 'appointment' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#E2E8E4] overflow-hidden">
            
            <div className="p-6 bg-[#FAF9F5] border-b border-[#E2E8E4] flex justify-between items-center">
              <div>
                <h3 className="font-serif font-bold text-2xl text-[#2C3E35]">Prendre Rendez-vous</h3>
                <p className="text-xs text-[#718176] mt-0.5">Cabinet du Dr Vanessa Saksik • Marseille 8e</p>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full bg-white border border-[#E2E8E4] flex items-center justify-center text-[#2C3E35] hover:bg-[#E2E8E4] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex-1 custom-scrollbar">
              {appointmentSubmitted ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#8F9E8B] text-white flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-[#2C3E35]">Demande de RDV confirmée !</h4>
                  <p className="text-[#4A5D50] text-base font-light max-w-md mx-auto leading-relaxed">
                    Merci <strong>{appointmentForm.name}</strong>. Votre demande de rendez-vous pour le <strong>{appointmentForm.date}</strong> à <strong>{appointmentForm.time}</strong> a bien été enregistrée. Un SMS de confirmation vous sera envoyé sur votre mobile ({appointmentForm.phone}).
                  </p>
                </div>
              ) : (
                <form onSubmit={handleAppointmentSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre nom complet *</label>
                    <input 
                      type="text" 
                      required
                      value={appointmentForm.name}
                      onChange={(e) => setAppointmentForm({...appointmentForm, name: e.target.value})}
                      placeholder="ex: Thomas Bernard"
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre téléphone *</label>
                      <input 
                        type="tel" 
                        required
                        value={appointmentForm.phone}
                        onChange={(e) => setAppointmentForm({...appointmentForm, phone: e.target.value})}
                        placeholder="ex: 06 23 45 67 89"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Votre email *</label>
                      <input 
                        type="email" 
                        required
                        value={appointmentForm.email}
                        onChange={(e) => setAppointmentForm({...appointmentForm, email: e.target.value})}
                        placeholder="ex: thomas@gmail.com"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Date souhaitée *</label>
                      <input 
                        type="date" 
                        required
                        value={appointmentForm.date}
                        onChange={(e) => setAppointmentForm({...appointmentForm, date: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all text-[#2C3E35]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C3E35] mb-2">Créneau horaire *</label>
                      <select 
                        value={appointmentForm.time}
                        onChange={(e) => setAppointmentForm({...appointmentForm, time: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all text-[#2C3E35]"
                      >
                        <option value="Matin (9h00 - 12h00)">Matin (9h00 - 12h00)</option>
                        <option value="Début d'après-midi (13h30 - 16h00)">Début d'après-midi (13h30 - 16h00)</option>
                        <option value="Fin d'après-midi (16h00 - 19h30)">Fin d'après-midi (16h00 - 19h30)</option>
                        <option value="Samedi matin (9h00 - 13h00)">Samedi matin (9h00 - 13h00)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Lieu de consultation</label>
                    <select 
                      value={appointmentForm.type}
                      onChange={(e) => setAppointmentForm({...appointmentForm, type: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all text-[#2C3E35]"
                    >
                      <option value="Au cabinet (Marseille 8e)">Au cabinet - 6 Rue Rocca, 13008 Marseille</option>
                      <option value="En téléconsultation (Vidéo)">En téléconsultation (Vidéo / WhatsApp)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C3E35] mb-2">Remarques ou objectifs spécifiques</label>
                    <textarea 
                      rows={3}
                      value={appointmentForm.notes}
                      onChange={(e) => setAppointmentForm({...appointmentForm, notes: e.target.value})}
                      placeholder="Précisez si c'est une première consultation ou un suivi..."
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4DCD6] bg-[#FAF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#C5A059] hover:bg-[#B38E47] text-white py-4 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Valider ma demande de rendez-vous</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
