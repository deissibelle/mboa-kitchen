import { useState } from 'react';
import { menuItems } from '@/data/menu';
import { Flame } from 'lucide-react';

const categories = ['Tous', 'Entrées', 'Plats', 'Desserts'] as const;
type Category = (typeof categories)[number];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>('Tous');

  const filteredItems =
    activeCategory === 'Tous'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="scroll-margin-section py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange text-sm font-semibold tracking-[0.18em] uppercase mb-4 block">Notre carte</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest leading-tight mb-4 text-balance">
            Les plats signature de Mboa
          </h2>
          <p className="text-charcoal/60 text-lg leading-relaxed">
            Une sélection de nos créations les plus appréciées, élaborées avec des ingrédients frais et locaux.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-burgundy text-white shadow-md'
                  : 'bg-cream text-charcoal/70 hover:bg-burgundy/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1.5 bg-orange text-white text-xs font-semibold rounded-full shadow-md">
                    {item.tag === 'Signature' && <Flame className="w-3 h-3" />}
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-serif text-xl text-forest leading-tight">{item.name}</h3>
                  <span className="flex-shrink-0 font-sans font-bold text-orange whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-charcoal/60 text-sm leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center text-charcoal/40 py-12">Aucun plat dans cette catégorie pour le moment.</p>
        )}

        {/* Note */}
        <p className="text-center text-charcoal/40 text-sm mt-12">
          La carte évolue au fil des saisons. Disponible également à emporter.
        </p>
      </div>
    </section>
  );
}
