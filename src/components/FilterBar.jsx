import {
  BadgeCheck,
  Check,
  Clock,
  Droplets,
  ShieldAlert,
  Trees,
} from 'lucide-react';
import { PET_FILTERS } from '../data/places';
import AnimatedSelect from './AnimatedSelect';

const FILTER_ICONS = {
  Check,
  Trees,
  Droplets,
  BadgeCheck,
  Clock,
  ShieldAlert,
};

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Mais recomendados' },
  { value: 'distance', label: 'Menor distância' },
  { value: 'rating', label: 'Melhor avaliados' },
  { value: 'price', label: 'Menor preço' },
];

export default function FilterBar({
  activeFilters,
  onToggleFilter,
  sortBy,
  onSortChange,
}) {
  return (
    <section aria-label="Filtros de necessidades do pet" className="pb-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
          {/* Filter Chips */}
          <div className="min-w-0 flex items-center gap-1.5 overflow-x-auto xl:overflow-visible xl:flex-wrap no-scrollbar pb-1 xl:pb-0 pr-1 xl:pr-0">
            {PET_FILTERS.map((filter) => {
              const Icon = FILTER_ICONS[filter.icon] || Check;
              const isActive = activeFilters.includes(filter.id);
              const isEmergency = filter.id === 'emergency-24h';

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onToggleFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`pet-focus-ring h-11 px-3.5 rounded-[12px] border text-[14px] inline-flex items-center gap-2 shrink-0 transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                    isActive
                      ? 'bg-[#FFF0E5] border-[#BF4616] text-[#BF4616] font-semibold shadow-xs'
                      : 'bg-[#FAF8F5] border-[#E5E0D6] text-[#172B24] font-medium hover:border-[#BF4616] hover:text-[#BF4616]'
                  }`}
                >
                  {isEmergency && !isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#BF4616] animate-pulse shrink-0" />
                  )}
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>

          {/* Custom Animated Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="sort-places"
              className="text-[14px] text-[#66706B] whitespace-nowrap"
            >
              Ordenar por:
            </label>
            <AnimatedSelect
              id="sort-places"
              value={sortBy}
              options={SORT_OPTIONS}
              onChange={onSortChange}
              variant="surface"
              align="right"
              className="w-[196px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
