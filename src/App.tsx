import React, { useState } from 'react';
import { 
  Clock, 
  Shield, 
  Award, 
  ArrowRight, 
  Plus, 
  X,
  Smartphone,
  CheckCircle,
  Truck,
  Users,
  ChevronRight
} from 'lucide-react';

// Exact vector representation of the Pulli Kolam logo
function BrandLogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 1. BACKGROUND CAPSULES (Lime Green - Underneath Diamonds) */}
      <rect x="44" y="42" width="22" height="56" rx="11" transform="rotate(-45 55 70)" fill="#92C83E" stroke="#1A522E" strokeWidth="2.5" />
      <rect x="94" y="42" width="22" height="56" rx="11" transform="rotate(45 105 70)" fill="#92C83E" stroke="#1A522E" strokeWidth="2.5" />

      {/* 2. THE THREE OUTER DIAMONDS (Rotated Squares) */}
      <polygon points="80,30 100,50 80,70 60,50" fill="#4C9B38" stroke="#1A522E" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="60,80 80,100 60,120 40,100" fill="#1A522E" stroke="#1A522E" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="100,80 120,100 100,120 80,100" fill="#1A522E" stroke="#1A522E" strokeWidth="2.5" strokeLinejoin="round" />

      {/* 3. CENTER DIAMOND (Medium Green) - Renders on top to overlap seamlessly */}
      <polygon points="80,60 100,80 80,100 60,80" fill="#4C9B38" stroke="#1A522E" strokeWidth="2.5" strokeLinejoin="round" />

      {/* 4. THE KOLAM LOOPS (Classic Teardrop Paths) */}
      <path d="M 80 30 C 95 18, 95 6, 80 6 C 65 6, 65 18, 80 30 Z" stroke="#1A522E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M 44 80 C 32 95, 20 95, 20 80 C 20 65, 32 65, 44 80 Z" stroke="#1A522E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M 116 80 C 128 95, 140 95, 140 80 C 140 65, 128 65, 116 80 Z" stroke="#1A522E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* 5. GRID PULLIS (Dots - 10 Essential Grid Points) */}
      <circle cx="80" cy="18" r="2" fill="#1A522E" />
      <circle cx="30" cy="80" r="2" fill="#1A522E" />
      <circle cx="130" cy="80" r="2" fill="#1A522E" />
      
      <circle cx="80" cy="50" r="2" fill="#1A522E" />
      <circle cx="80" cy="80" r="2" fill="#1A522E" />
      <circle cx="60" cy="100" r="2" fill="#1A522E" />
      <circle cx="100" cy="100" r="2" fill="#1A522E" />
      
      <circle cx="60" cy="60" r="2" fill="#1A522E" />
      <circle cx="100" cy="60" r="2" fill="#1A522E" />
      <circle cx="80" cy="110" r="2" fill="#1A522E" />
    </svg>
  );
}

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [currentAppScreen, setCurrentAppScreen] = useState<'home' | 'impact'>('home');

  const timelineSteps = [
    {
      time: "04:30 AM",
      title: "Rural Sourcing",
      subtitle: "Ethical Milking",
      desc: "Sourced from high-health local homesteads in the lush rural belts of Coimbatore.",
      detail: "Our farmers draw fresh milk using sanitary, temperature-controlled methods that halt bacterial growth immediately. No preservatives, zero hormone additives.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      )
    },
    {
      time: "05:15 AM",
      title: "Cold-Chain Quality QC",
      subtitle: "Primacy of Purity",
      desc: "Tested across 24 strict parameters and rapidly chilled below 4°C to preserve micro-flora.",
      detail: "We measure natural density, SNF, and fat content on-site. The raw natural creaminess is locked in instantly without dynamic pasteurization lags.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      time: "06:00 AM",
      title: "Hyperlocal Dispatch",
      subtitle: "Coimbatore Bound",
      desc: "Our 'VillagePreneurs' load chilling crates directly into custom single-transit vans.",
      detail: "By bypassing industrial city warehouses, we compress transit cycles by 24 to 48 hours. Freshness is delivered before your morning tea is even brewed.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      time: "07:12 AM",
      title: "Doorstep Delivery",
      subtitle: "Village Fresh in Time",
      desc: "Under 162 minutes from milking, raw unadulterated milk sits safely at your home.",
      detail: "No noise, no hassle. Completely synchronized with our high-end mobile subscription app to keep you updated in real-time.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-vilgreen-cream font-sans selection:bg-vilgreen-light/20 selection:text-vilgreen-dark overflow-x-hidden">
      
      {/* STICKY HEADER */}
      <header className="sticky top-0 z-50 bg-[#fbfdf9]/95 backdrop-blur-md border-b border-stone-200/50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* BRANDING LOGO & WORDMARK */}
          <div className="flex items-center gap-3">
            <BrandLogo className="w-11 h-11" />
            <div className="flex flex-col">
              <div className="flex items-baseline leading-none">
                <span className="font-sans font-extrabold text-2xl tracking-tight text-vilgreen-dark">Vil</span>
                <span className="font-sans font-semibold text-2xl tracking-tight text-vilgreen-dark relative">
                  Fr
                  <span className="relative">e
                    {/* Floating Leaf Accent */}
                    <span className="absolute -top-[5px] left-[1px] text-[10px] select-none text-vilgreen-light">🍃</span>
                  </span>
                  sh
                </span>
              </div>
              <span className="tracking-widest text-[8px] text-stone-500 uppercase font-bold mt-1">
                Village Fresh in Time
              </span>
            </div>
          </div>

          {/* NAVIGATION LINKS */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#motto" className="text-stone-600 hover:text-vilgreen-dark font-semibold transition-colors text-sm">Our Philosophy</a>
            <a href="#about-us" className="text-stone-600 hover:text-vilgreen-dark font-semibold transition-colors text-sm">About Us</a>
            <a href="#timeline" className="text-stone-600 hover:text-vilgreen-dark font-semibold transition-colors text-sm">The 162-Min Path</a>
            <a href="#app-showcase" className="text-stone-600 hover:text-vilgreen-dark font-semibold transition-colors text-sm">Download App</a>
          </nav>

          <div>
            <a href="#app-showcase" className="bg-vilgreen-dark hover:bg-vilgreen-medium text-[#fbfdf9] font-bold text-xs md:text-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300">
              Get App
            </a>
          </div>
        </div>
      </header>

      {/* MAIN HERO & CONTENT */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-gradient-to-b from-vilgreen-cream to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Brand Pitch Column */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-[#f4f9eb] border border-vilgreen-light/20 px-4 py-2 rounded-full self-center lg:self-start">
                  <span className="flex h-2 w-2 rounded-full bg-vilgreen-light animate-pulse"></span>
                  <span className="text-vilgreen-dark font-bold tracking-wider text-xs uppercase">Empowering Coimbatore Wards</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] text-vilgreen-dark">
                  Experience Milk as <span className="underline decoration-vilgreen-light decoration-wavy decoration-2 underline-offset-8 text-vilgreen-dark">MILK</span> — Direct to Your Doorstep.
                </h1>

                <p className="text-stone-600 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Unadulterated, preservative-free morning milk and fresh organic farm essentials, sourced from rural Coimbatore homesteads and delivered to your home within <strong className="text-vilgreen-dark">162 minutes</strong>.
                </p>

                {/* Google Play and App Store Download Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  
                  {/* Play Store App Button */}
                  <a href="#app-showcase" className="w-full sm:w-auto bg-vilgreen-dark hover:bg-vilgreen-medium text-white flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border border-vilgreen-dark shadow-md transition-all duration-300 hover:scale-[1.02]">
                    <svg className="w-8 h-8 fill-current text-vilgreen-light" viewBox="0 0 24 24">
                      <path d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M17.5,12L8,6.5V17.5L17.5,12Z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[10px] text-vilgreen-light uppercase font-bold tracking-wide">Get it on</span>
                      <span className="block text-base font-extrabold font-sans">Google Play</span>
                    </div>
                  </a>

                  {/* App Store App Button */}
                  <a href="#app-showcase" className="w-full sm:w-auto bg-[#fbfdf9] hover:bg-stone-100 text-vilgreen-dark flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border border-stone-200 shadow-md transition-all duration-300 hover:scale-[1.02]">
                    <svg className="w-8 h-8 fill-current text-vilgreen-dark" viewBox="0 0 24 24">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[10px] text-stone-500 uppercase font-bold tracking-wide">Download on</span>
                      <span className="block text-base font-extrabold font-sans">App Store</span>
                    </div>
                  </a>
                </div>

                <p className="text-stone-400 text-xs tracking-wide">
                  *Join 3,000+ active subscriptions across core municipal wards of Coimbatore.
                </p>
              </div>

              {/* Simulated Mobile Mockup Column (No Unsplash or external images loaded here - pure styled DOM!) */}
              <div className="lg:col-span-5 flex justify-center relative">
                <div className="absolute -z-10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-vilgreen-light/20 blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                
                <div className="relative w-80 h-[580px] bg-vilgreen-dark rounded-[48px] p-3.5 shadow-2xl border-4 border-stone-900 transform hover:scale-[1.01] transition-transform duration-500">
                  {/* Dynamic Notch */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-32 bg-vilgreen-dark rounded-b-2xl z-20 flex items-center justify-center">
                    <div className="w-12 h-1 bg-stone-800 rounded-full"></div>
                  </div>

                  {/* Screen Wrapper */}
                  <div className="w-full h-full bg-[#fbfdf9] rounded-[36px] overflow-hidden flex flex-col justify-between relative select-none">
                    
                    {/* Simulated Top Status Bar */}
                    <div className="pt-6 px-5 flex justify-between items-center text-vilgreen-dark text-xs font-semibold">
                      <span>07:12 AM</span>
                      <div className="flex items-center gap-1.5">
                        <span>5G</span>
                        <div className="w-5 h-2.5 border border-vilgreen-dark rounded-sm p-0.5 flex items-center">
                          <div className="h-full w-4 bg-vilgreen-dark rounded-xs"></div>
                        </div>
                      </div>
                    </div>

                    {/* Screen Content */}
                    <div className="flex-grow p-4 overflow-y-auto space-y-4">
                      {/* Header inside App */}
                      <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-stone-500 uppercase tracking-wider font-semibold">Today's Batch</span>
                          <span className="text-sm font-serif font-bold text-vilgreen-dark">Thondamuthur Route</span>
                        </div>
                        <div className="bg-vilgreen-light text-vilgreen-dark text-[10px] font-bold px-2.5 py-1 rounded-full">
                          ON TIME
                        </div>
                      </div>

                      {currentAppScreen === 'home' && (
                        <div className="space-y-4 animate-fadeIn">
                          {/* Live Delivery Status Card */}
                          <div className="bg-vilgreen-dark text-[#fbfdf9] p-4 rounded-2xl shadow-md space-y-2 relative overflow-hidden">
                            <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-vilgreen-medium rounded-full opacity-45"></div>
                            <span className="text-[9px] uppercase tracking-widest text-vilgreen-light font-bold">ORDER DISPATCHED</span>
                            <h4 className="text-base font-serif font-bold">Raw Native Cow Milk</h4>
                            <div className="flex justify-between items-center pt-2 border-t border-vilgreen-medium">
                              <span className="text-[10px] text-vilgreen-light">1.5 Litres Daily</span>
                              <span className="text-sm font-bold text-[#fbfdf9]">Delivering Now</span>
                            </div>
                          </div>

                          {/* Cold Chain Chilling Status Log */}
                          <div className="bg-white p-3 rounded-xl border border-stone-200/50 shadow-sm space-y-2.5">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <span className="flex h-2 w-2 rounded-full bg-vilgreen-light"></span>
                                <span className="text-[11px] font-bold text-stone-700">TEMPERATURE LOG</span>
                              </div>
                              <span className="text-xs font-semibold text-vilgreen-dark bg-[#f4f9eb] px-1.5 py-0.5 rounded">3.8°C (Optimal)</span>
                            </div>
                            <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                              <div className="h-full w-5/6 bg-gradient-to-r from-vilgreen-medium to-vilgreen-light rounded-full"></div>
                            </div>
                            <div className="text-[10px] text-stone-500">
                              Cooled straight at the farm source to lock in pristine native micro-flora.
                            </div>
                          </div>

                          {/* App Features List preview */}
                          <div className="space-y-2">
                            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">Organic Staples Available</span>
                            
                            <div className="bg-white p-3 rounded-xl border border-stone-200/50 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">🍯</span>
                                <div className="text-left">
                                  <h5 className="text-xs font-bold text-vilgreen-dark">Wood-Churned Ghee</h5>
                                  <p className="text-[9px] text-stone-400">Pure traditional slow-cooked</p>
                                </div>
                              </div>
                              <span className="text-xs font-extrabold text-vilgreen-medium">Add +</span>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-stone-200/50 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">🍃</span>
                                <div className="text-left">
                                  <h5 className="text-xs font-bold text-vilgreen-dark">Hand-Pounded Spices</h5>
                                  <p className="text-[9px] text-stone-400">Grandmother heritage recipe</p>
                                </div>
                              </div>
                              <span className="text-xs font-extrabold text-vilgreen-medium">Add +</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {currentAppScreen === 'impact' && (
                        <div className="space-y-4 animate-fadeIn">
                          {/* Live Impact Counter */}
                          <div className="bg-[#f4f9eb] border border-vilgreen-light/20 p-4 rounded-2xl text-center space-y-1">
                            <span className="text-[10px] text-vilgreen-dark uppercase tracking-wider font-bold">Direct Cash Disbursed</span>
                            <h4 className="text-2xl font-serif font-black text-vilgreen-dark">65% Revenue</h4>
                            <p className="text-[11px] text-stone-600 leading-normal">
                              Goes directly to our local partner herders without commission middleman networks.
                            </p>
                          </div>

                          {/* Farmer Testimony */}
                          <div className="bg-white p-3 rounded-xl border border-stone-200/50 shadow-sm space-y-2">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-vilgreen-dark text-[#fbfdf9] flex items-center justify-center font-bold text-xs">
                                RM
                              </div>
                              <div className="text-left">
                                <h5 className="text-xs font-bold text-vilgreen-dark">Rangasamy M.</h5>
                                <p className="text-[9px] text-stone-400">Partner Farmer · Vennandur</p>
                              </div>
                            </div>
                            <p className="text-[10px] text-stone-600 italic">
                              &ldquo;By supplying directly to VilFresh, my family earns ₹12,000 more every month without dealing with local dairy brokers.&rdquo;
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Simulated App Navigation Bar */}
                    <div className="border-t border-stone-200 bg-white px-6 py-3 flex justify-around items-center">
                      <button 
                        onClick={() => setCurrentAppScreen('home')}
                        className={`flex flex-col items-center gap-1 focus:outline-none transition-colors ${currentAppScreen === 'home' ? 'text-vilgreen-dark font-bold' : 'text-stone-400'}`}
                      >
                        <Clock className="w-5 h-5" />
                        <span className="text-[9px]">Deliveries</span>
                      </button>
                      <button 
                        onClick={() => setCurrentAppScreen('impact')}
                        className={`flex flex-col items-center gap-1 focus:outline-none transition-colors ${currentAppScreen === 'impact' ? 'text-vilgreen-dark font-bold' : 'text-stone-400'}`}
                      >
                        <Users className="w-5 h-5" />
                        <span className="text-[9px]">Our Impact</span>
                      </button>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* MOTTO / ABOUT PHILOSOPHY SECTION */}
        <section id="motto" className="py-20 md:py-28 bg-vilgreen-dark text-[#fbfdf9] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-vilgreen-dark to-[#0f3a20] opacity-90 pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-24">
              <span className="text-vilgreen-light font-bold text-xs uppercase tracking-widest block">The Three Es Philosophy</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight leading-none text-[#fbfdf9]">
                More Than Just Fresh Dairy.
              </h2>
              <p className="text-stone-200 text-sm sm:text-base leading-relaxed">
                We built VilFresh on three core dimensions to foster a healthy, supportive ecosystem for local farmers, logistics operators, and families alike.
              </p>
            </div>

            {/* Dynamic philosophy cards using branding color system */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Philosophy 1 */}
              <div className="bg-[#154425]/70 border border-vilgreen-medium/20 rounded-3xl p-8 hover:bg-[#154425]/90 hover:border-vilgreen-light/40 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-vilgreen-light text-vilgreen-dark flex items-center justify-center font-serif font-black text-xl shadow-lg shadow-vilgreen-light/10">
                    1
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-[#fbfdf9] group-hover:text-vilgreen-light transition-colors">
                    Enriching Our Farmers
                  </h3>
                  <p className="text-[#e2ebd5] text-sm leading-relaxed font-light">
                    By cutting out complex middleman distribution networks, our partner farmers directly receive up to <strong className="text-vilgreen-light font-bold">35% higher margins</strong>. This drives micro-investments back into sustainable feed and clean cow shelter management.
                  </p>
                </div>
                <div className="border-t border-vilgreen-medium/40 pt-6 mt-8 flex justify-between items-center text-xs text-vilgreen-light">
                  <span>Direct Bank Settlements</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Philosophy 2 */}
              <div className="bg-[#154425]/70 border border-vilgreen-medium/20 rounded-3xl p-8 hover:bg-[#154425]/90 hover:border-vilgreen-light/40 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-vilgreen-light text-vilgreen-dark flex items-center justify-center font-serif font-black text-xl shadow-lg shadow-vilgreen-light/10">
                    2
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-[#fbfdf9] group-hover:text-vilgreen-light transition-colors">
                    Empowering Rural Youth
                  </h3>
                  <p className="text-[#e2ebd5] text-sm leading-relaxed font-light">
                    We nurture next-generation micro-entrepreneurs as localized <strong className="text-vilgreen-light font-bold">&ldquo;VillagePreneurs&rdquo;</strong>, equipping them with delivery vehicles and routing systems to earn professional salaries of <strong className="text-[#fbfdf9]">₹35,000+/month</strong>.
                  </p>
                </div>
                <div className="border-t border-vilgreen-medium/40 pt-6 mt-8 flex justify-between items-center text-xs text-vilgreen-light">
                  <span>Uplifting Next-Gen Careers</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Philosophy 3 */}
              <div className="bg-[#154425]/70 border border-vilgreen-medium/20 rounded-3xl p-8 hover:bg-[#154425]/90 hover:border-vilgreen-light/40 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-vilgreen-light text-vilgreen-dark flex items-center justify-center font-serif font-black text-xl shadow-lg shadow-vilgreen-light/10">
                    3
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-[#fbfdf9] group-hover:text-vilgreen-light transition-colors">
                    Exciting Urban Consumers
                  </h3>
                  <p className="text-[#e2ebd5] text-sm leading-relaxed font-light">
                    Receive authentic, nutrient-rich <strong className="text-vilgreen-light font-bold">&ldquo;Milk as Milk&rdquo;</strong> alongside traditional home-ground masalas, slow-cooked wood-churned ghee, and chemical-free whole grain batters.
                  </p>
                </div>
                <div className="border-t border-vilgreen-medium/40 pt-6 mt-8 flex justify-between items-center text-xs text-vilgreen-light">
                  <span>Primal Purity & Traceability</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT US & FOUNDERS SECTION */}
        <section id="about-us" className="py-20 md:py-28 bg-white relative overflow-hidden">
          {/* Ambient Background Details */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-vilgreen-light/5 blur-3xl -z-1"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-vilgreen-medium/5 blur-3xl -z-1"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-24">
              <span className="text-vilgreen-medium font-bold text-xs uppercase tracking-widest block">The Heart of VilFresh</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-vilgreen-dark">
                The Founders & Our Mission
              </h2>
              <div className="h-1 w-16 bg-vilgreen-light mx-auto rounded-full"></div>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                VilFresh (a proud brand of Layman Agro Ventures) is on a mission to build a highly sustainable, circular agritech ecosystem that directly connects native herders with urban homes.
              </p>
            </div>

            {/* Story & Business Model Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
              
              {/* Founder's Story Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-vilgreen-cream border border-stone-200/50 rounded-3xl p-8 md:p-10 space-y-6 shadow-sm">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-vilgreen-dark">
                    How it All Began
                  </h3>
                  <p className="text-stone-600 leading-relaxed text-sm sm:text-base font-light">
                    Our story began when our founder, <strong className="text-vilgreen-dark">Selvakumar Varadharajan</strong>, chose to leave behind a highly successful decade-long corporate financial services career. Deeply troubled by the severe economic hardships faced by small-scale dairy herders in rural Coimbatore—and the synthetic milk products flooding urban kitchens—he realized the fundamental bridge was broken. 
                  </p>
                  <p className="text-stone-600 leading-relaxed text-sm sm:text-base font-light">
                    Joined by his co-founder, <strong className="text-vilgreen-dark">Sharmila Selvakumar</strong>, they embarked on a grassroots research journey. They saw that farmers were receiving unsustainably low prices from multi-tiered industrial dairy conglomerates, while rural youth migrated to overcrowded urban hubs in search of low-wage manual labor.
                  </p>
                  <p className="text-stone-600 leading-relaxed text-sm sm:text-base font-light">
                    The vision of <strong className="text-vilgreen-dark">Layman Agro Ventures</strong> was born: bypass complex, non-value-adding middlemen altogether. By designing a high-speed logistical routing system, they could secure urban customers pristine <strong className="font-semibold text-vilgreen-dark">&ldquo;Milk as Milk&rdquo;</strong> in under three hours, redirect supreme margins back to farmers, and create stable, professional careers for next-generation rural youth.
                  </p>
                  <div className="pt-4 border-t border-stone-200/70 flex items-center gap-4">
                    <span className="text-2xl">🌱</span>
                    <p className="text-xs text-stone-500 font-medium">
                      Today, VilFresh supports over 3,000+ daily urban subscriptions, continuously uplifting agricultural livelihoods across rural Tamil Nadu.
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Model Column */}
              <div className="lg:col-span-5 space-y-6">
                <h3 className="font-serif text-2xl font-bold tracking-tight text-vilgreen-dark lg:pl-2">
                  Our Impact Business Model
                </h3>
                
                {/* Visual Step-by-Step flow */}
                <div className="space-y-4">
                  
                  {/* Step 1 */}
                  <div className="bg-white border border-stone-100 p-5 rounded-2xl shadow-xs flex gap-4 hover:border-vilgreen-light/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-vilgreen-cream text-vilgreen-dark font-serif font-black flex items-center justify-center shrink-0 border border-vilgreen-light/20">
                      01
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-vilgreen-dark">Direct Farmer Sourcing</h4>
                      <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                        We skip wholesale dairy agents, buying raw unpasteurized milk straight from small local Coimbatore homesteads.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-white border border-stone-100 p-5 rounded-2xl shadow-xs flex gap-4 hover:border-vilgreen-light/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-vilgreen-cream text-vilgreen-medium font-serif font-black flex items-center justify-center shrink-0 border border-vilgreen-light/20">
                      02
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-vilgreen-dark">35% Extra Income Backed</h4>
                      <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                        By avoiding distribution commission leakage, we pass higher margins directly to our partner farmers, funding premium fodder and care.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-white border border-stone-100 p-5 rounded-2xl shadow-xs flex gap-4 hover:border-vilgreen-light/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-vilgreen-cream text-vilgreen-light font-serif font-black flex items-center justify-center shrink-0 border border-vilgreen-light/20">
                      03
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-vilgreen-dark">Local VillagePreneurs</h4>
                      <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                        We groom rural youths as delivery business owners, training them and funding vehicles to earn professional, sustainable salaries of ₹35,000+/month.
                      </p>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-white border border-stone-100 p-5 rounded-2xl shadow-xs flex gap-4 hover:border-vilgreen-light/40 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-vilgreen-cream text-yellow-600 font-serif font-black flex items-center justify-center shrink-0 border border-vilgreen-light/20">
                      04
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-vilgreen-dark">The 162-Minute Pure Delivery</h4>
                      <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                        The milk is chilled instantly at source below 4°C, safely secured, and delivered to Coimbatore doorsteps before morning tea.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Meet the Visionaries Section */}
            <div className="border-t border-stone-200/60 pt-16">
              <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-vilgreen-dark">
                  Meet the Visionaries
                </h3>
                <p className="text-xs text-stone-500 uppercase tracking-widest font-semibold">
                  Leading laymen to extraordinary agricultural outcomes
                </p>
              </div>

              {/* Founders Bios Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                
                {/* Selvakumar Varadharajan */}
                <div className="bg-white border border-stone-200/60 rounded-3xl p-6 md:p-8 hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 items-start">
                  {/* Beautiful Custom Avatar initials container (Pure Styled DOM - No images!) */}
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-vilgreen-dark to-vilgreen-medium text-white flex flex-col items-center justify-center shrink-0 relative shadow-inner">
                    <span className="font-serif font-black text-2xl">SV</span>
                    <span className="absolute bottom-1 text-[8px] tracking-widest uppercase font-bold text-vilgreen-light">CEO</span>
                  </div>
                  <div className="space-y-3 text-left">
                    <div>
                      <h4 className="font-serif text-xl font-bold text-vilgreen-dark">Selvakumar Varadharajan</h4>
                      <p className="text-xs text-vilgreen-medium font-bold uppercase tracking-wider mt-0.5">Founder & Chief Executive Officer</p>
                    </div>
                    <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
                      An alumnus of the Karunya Institute of Technology and Sciences with an MBA in Marketing, Selvakumar possesses over 12 years of rich corporate finance and sales experience in prime insurance institutions. Guided by a profound agritech vision, he established Layman Agro Ventures to drive sustainable development across rural farming communities in Coimbatore.
                    </p>
                  </div>
                </div>

                {/* Sharmila Selvakumar */}
                <div className="bg-white border border-stone-200/60 rounded-3xl p-6 md:p-8 hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 items-start">
                  {/* Beautiful Custom Avatar initials container */}
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-vilgreen-medium to-vilgreen-light text-vilgreen-dark flex flex-col items-center justify-center shrink-0 relative shadow-inner">
                    <span className="font-serif font-black text-2xl">SS</span>
                    <span className="absolute bottom-1 text-[8px] tracking-widest uppercase font-bold text-vilgreen-dark">COO</span>
                  </div>
                  <div className="space-y-3 text-left">
                    <div>
                      <h4 className="font-serif text-xl font-bold text-vilgreen-dark">Sharmila Selvakumar</h4>
                      <p className="text-xs text-vilgreen-medium font-bold uppercase tracking-wider mt-0.5">Co-Founder & Chief Operations Officer</p>
                    </div>
                    <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed">
                      Sharmila co-founded VilFresh to champion strict cold-chain infrastructure and operational consistency. Her analytical oversight drives the proprietary 24-parameter purity checks and manages real-time logistics, guaranteeing that every customer experiences organic native milk at optimal, farm-fresh levels.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* INTERACTIVE TIMELINE SECTION */}
        <section id="timeline" className="py-20 md:py-28 bg-[#fbfdf9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
              <span className="text-vilgreen-medium font-bold text-xs uppercase tracking-widest block">Optimized Logistics Sourcing</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-vilgreen-dark">
                The 162-Minute Journey
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Our direct farm routes cut transit times to under three hours. Click each milestone below to discover our uncompromised fresh transport sequence.
              </p>
            </div>

            {/* Timeline Interactive Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
              {/* Desktop Timeline Link bar */}
              <div className="hidden lg:block absolute top-[43px] left-10 right-10 h-1 bg-gradient-to-r from-vilgreen-dark via-vilgreen-light to-vilgreen-medium -z-1"></div>

              {timelineSteps.map((step, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`relative bg-white border cursor-pointer p-6 rounded-3xl transition-all duration-300 transform select-none ${
                    activeStep === idx 
                      ? 'border-vilgreen-dark shadow-xl scale-[1.02] bg-[#fbfdf9]' 
                      : 'border-stone-200 shadow-sm hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between lg:block space-y-0 lg:space-y-4">
                    {/* Milestone status indicator */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      activeStep === idx 
                        ? 'bg-vilgreen-dark text-vilgreen-light' 
                        : 'bg-stone-100 text-stone-500'
                    }`}>
                      {step.icon}
                    </div>

                    <div className="text-right lg:text-left">
                      <span className="text-xs font-black tracking-widest text-vilgreen-medium block uppercase">
                        {step.time}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-vilgreen-dark mt-1">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-stone-500 text-xs leading-relaxed mt-4 hidden lg:block">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive timeline detail box */}
            <div className="mt-12 bg-white rounded-3xl border border-stone-200/80 p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center animate-fadeIn">
              <div className="w-full md:w-1/3 flex flex-col justify-center text-center md:text-left space-y-2">
                <span className="text-[11px] font-bold text-vilgreen-light uppercase tracking-widest bg-[#f4f9eb] px-2 py-1 rounded-full self-center md:self-start">
                  Timeline Milestone {activeStep + 1} of 4
                </span>
                <h4 className="font-serif text-3xl font-bold text-vilgreen-dark leading-tight">
                  {timelineSteps[activeStep].title}
                </h4>
                <span className="text-stone-400 font-semibold text-xs tracking-wider uppercase block">
                  {timelineSteps[activeStep].subtitle}
                </span>
              </div>
              <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-stone-200/70 pt-6 md:pt-0 md:pl-8">
                <p className="text-stone-600 leading-relaxed text-sm md:text-base">
                  {timelineSteps[activeStep].detail}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* APP PROMOTIONAL CTA FOOTER */}
        <section id="app-showcase" className="bg-vilgreen-dark text-[#fbfdf9] py-20 relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 w-96 h-96 rounded-full bg-vilgreen-medium/30 blur-3xl"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#fbfdf9]">
                Ready to Experience True Freshness?
              </h2>
              <p className="text-stone-200 leading-relaxed max-w-2xl mx-auto text-sm sm:text-base">
                Join over 3,000+ happy daily subscribing homes in Coimbatore who have eliminated ultra-processed dairy carton packets and extended distribution delays.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                
                {/* Play Store Download */}
                <a href="#" className="w-full sm:w-auto bg-vilgreen-light hover:bg-vilgreen-medium text-vilgreen-dark hover:text-white flex items-center justify-center gap-3 px-7 py-4 rounded-2xl shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                    <path d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M17.5,12L8,6.5V17.5L17.5,12Z" />
                  </svg>
                  <div className="text-left leading-none">
                    <span className="block text-[10px] uppercase font-extrabold tracking-wide">GET IT ON</span>
                    <span className="block text-base font-black font-sans">Google Play</span>
                  </div>
                </a>

                {/* App Store Download */}
                <a href="#" className="w-full sm:w-auto bg-white hover:bg-stone-50 text-vilgreen-dark flex items-center justify-center gap-3 px-7 py-4 rounded-2xl shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <svg className="w-8 h-8 fill-current text-vilgreen-dark" viewBox="0 0 24 24">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                  </svg>
                  <div className="text-left leading-none">
                    <span className="block text-[10px] text-stone-500 uppercase font-extrabold tracking-wide">DOWNLOAD ON</span>
                    <span className="block text-base font-black font-sans">App Store</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BRAND FOOTER */}
      <footer className="bg-vilgreen-dark border-t border-vilgreen-medium/20 py-12 text-center text-stone-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col items-center justify-center space-y-3">
            
            <BrandLogo className="w-10 h-10 mx-auto" />
            <div className="flex items-baseline leading-none mt-2">
              <span className="font-sans font-black text-xl tracking-tight text-[#fbfdf9]">Vil</span>
              <span className="font-sans font-medium text-xl tracking-tight text-[#fbfdf9]">Fresh</span>
            </div>
            <span className="tracking-widest text-[9px] text-vilgreen-light uppercase font-bold">
              Village Fresh in Time
            </span>
          </div>
          <p className="text-stone-300 max-w-md mx-auto leading-relaxed">
            Empowering local dairy and agritech partners with professional digital logistics infrastructure across Coimbatore, Tamil Nadu, India.
          </p>
          <div className="pt-6 border-t border-vilgreen-medium/20 text-[10px] text-stone-400">
            &copy; {new Date().getFullYear()} VilFresh Agrotech Pvt. Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
