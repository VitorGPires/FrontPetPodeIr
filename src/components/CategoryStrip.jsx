import { CATEGORIES } from '../data/places';
import { CategoryIcon } from './CategoryIcons';

export default function CategoryStrip({ activeCategory, onSelectCategory }) {
  return (
    <section aria-label="Categorias de locais" className="pb-6">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto no-scrollbar pb-3 pt-1">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isActive}
                className={`group pet-card pet-card-hover pet-focus-ring min-w-[152px] lg:min-w-0 min-h-[44px] flex flex-col items-start justify-between text-left p-3.5 cursor-pointer shrink-0 ${
                  isActive ? 'icon-active pet-card-active' : 'text-[#172B24]'
                }`}
              >
                <div className="w-full py-2 rounded-[14px] pet-surface-soft flex items-center justify-center mb-2.5 transition-transform duration-200 group-hover:scale-[1.04] motion-reduce:transition-none">
                  <CategoryIcon id={cat.id} active={isActive} />
                </div>

                <div className="w-full">
                  <span
                    className={`block font-heading text-[15px] font-bold leading-tight ${
                      isActive ? 'text-[#BF4616]' : 'text-[#172B24]'
                    }`}
                  >
                    {cat.label}
                  </span>
                  <span className="block text-[13.5px] mt-0.5 text-[#4B5550]">
                    {cat.count} locais
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
