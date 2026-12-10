import { CATEGORIES } from '../data/places';
import { CategoryIcon } from './CategoryIcons';

const CARD_THEMES = {
  all: {
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#E5E0D6] hover:border-[#172B24]',
  },
  hospedagem: {
    bg: 'bg-[#FAF0E1]',
    border: 'border-[#EBD9BE] hover:border-[#C8AA88]',
  },
  restaurante: {
    bg: 'bg-[#FBE5D8]',
    border: 'border-[#F2CEBA] hover:border-[#D99B78]',
  },
  praia: {
    bg: 'bg-[#E5F1F6]',
    border: 'border-[#CBE0EA] hover:border-[#82B5CA]',
  },
  passeios: {
    bg: 'bg-[#E6F2E5]',
    border: 'border-[#CBE2C9] hover:border-[#77A67B]',
  },
  'onde-deixar': {
    bg: 'bg-[#FDF0CB]',
    border: 'border-[#F3DF9F] hover:border-[#D4B052]',
  },
  veterinaria: {
    bg: 'bg-[#DFF0EC]',
    border: 'border-[#C1E0D9] hover:border-[#6EA89C]',
  },
};

export default function CategoryStrip({ activeCategory, onSelectCategory }) {
  return (
    <section aria-label="Categorias de locais" className="pb-6">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="flex lg:grid lg:grid-cols-7 gap-3 overflow-x-auto no-scrollbar pb-2 pt-1">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const theme = CARD_THEMES[cat.id] || CARD_THEMES.all;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isActive}
                className={`group min-w-[148px] lg:min-w-0 flex flex-col items-start justify-between text-left px-3.5 py-3.5 rounded-[8px] border transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 active:scale-[0.97] cursor-pointer shrink-0 ${
                  isActive
                    ? 'icon-active bg-[#172B24] border-[#172B24] text-[#FFFFFF] ring-2 ring-[#172B24]/20'
                    : `${theme.bg} ${theme.border} text-[#172B24]`
                }`}
              >
                <div className="w-full flex items-center justify-center mb-2 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
                  <CategoryIcon id={cat.id} active={isActive} />
                </div>

                <div className="w-full">
                  <span className="block text-[14px] font-bold leading-tight">
                    {cat.label}
                  </span>
                  <span
                    className={`block text-[14px] mt-0.5 ${
                      isActive ? 'text-[#E5E0D6]' : 'text-[#4B5550]'
                    }`}
                  >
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
