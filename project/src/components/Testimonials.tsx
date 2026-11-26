import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-margin-section py-20 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange text-sm font-semibold tracking-[0.18em] uppercase mb-4 block">Témoignages</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest leading-tight mb-4 text-balance">
            Ce que disent nos hôtes
          </h2>
          <p className="text-charcoal/50 text-sm leading-relaxed italic">
            Les avis ci-dessous sont des contenus de démonstration fictifs, présentés à titre illustratif.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <Quote className="w-10 h-10 text-orange/20 mb-4 flex-shrink-0" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-orange fill-orange" />
                ))}
              </div>
              <p className="text-charcoal/70 leading-relaxed mb-6 flex-grow italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-cream">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-serif text-forest text-base leading-tight">{t.name}</p>
                  <p className="text-charcoal/50 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
