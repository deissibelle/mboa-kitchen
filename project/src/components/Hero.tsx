import { ChevronDown, UtensilsCrossed } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3822749/pexels-photo-3822749.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Salle de restaurant Mboa Kitchen, ambiance chaleureuse"
          className="w-full h-full object-cover animate-slow-zoom"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-forest/55 to-charcoal/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center pt-20 pb-16">
        <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/20 mb-8">
          <UtensilsCrossed className="w-4 h-4 text-orange" />
          <span className="text-cream/90 text-xs tracking-[0.18em] uppercase font-medium">Yaoundé · Cameroun</span>
        </div>

        <h1 className="animate-fade-up text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] text-balance mb-6">
          Les saveurs du Cameroun,
          <span className="block italic text-orange-light mt-2">autrement.</span>
        </h1>

        <p className="animate-fade-up text-lg sm:text-xl text-cream/80 max-w-2xl mx-auto leading-relaxed mb-10" style={{ animationDelay: '0.15s' }}>
          Une cuisine moderne ancrée dans la tradition. Des plats authentiques revisités avec passion, dans un cadre élégant au cœur de Yaoundé.
        </p>

        <div className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: '0.3s' }}>
          <a
            href="#reservation"
            className="inline-flex items-center justify-center px-8 py-4 bg-orange text-white font-semibold rounded-full hover:bg-orange-dark transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            Réserver une table
          </a>
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-4 bg-cream/10 backdrop-blur-sm border border-cream/30 text-cream font-semibold rounded-full hover:bg-cream/20 transition-all duration-200"
          >
            Découvrir le menu
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-cream/60 hover:text-cream transition-colors animate-bounce"
        aria-label="Défiler vers le bas"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
