import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  MapPin,
  PawPrint,
  Search,
  Umbrella,
  Utensils,
  X,
} from 'lucide-react';
import { CATEGORIES, PLACES } from '../data/places';
import AnimatedSelect from './AnimatedSelect';

const DISTANCES = [1, 2, 5, 10, 20];

const DISTANCE_HINTS = {
  1: 'A pé (~12 min)',
  2: 'Caminhada leve',
  5: 'Bairro inteiro',
  10: 'Região vizinha',
  20: 'Cidade toda',
};

const PET_SIZE_OPTIONS = [
  { value: 'Todos os portes', label: 'Todos os portes' },
  { value: 'Pequeno', label: 'Porte pequeno' },
  { value: 'Médio', label: 'Porte médio' },
  { value: 'Grande', label: 'Porte grande' },
];

const LOCATION_SUGGESTIONS = [
  {
    id: 'praia-barra',
    label: 'Praia da Barra',
    meta: '2.5 km',
    icon: Umbrella,
    action: 'location',
    value: 'Praia da Barra, Florianópolis - SC',
  },
  {
    id: 'hoteis',
    label: 'Hotéis Dog-Friendly',
    meta: 'Hospedagem',
    icon: Building2,
    action: 'category',
    value: 'hospedagem',
  },
  {
    id: 'restaurantes',
    label: 'Restaurantes',
    meta: 'Com área externa',
    icon: Utensils,
    action: 'category',
    value: 'restaurante',
  },
];

export default function SearchBar({
  location,
  onLocationChange,
  searchName,
  onSearchNameChange,
  onCategoryChange,
  petSize,
  onPetSizeChange,
  radiusKm,
  onRadiusChange,
  onSearch,
}) {
  const [searchMode, setSearchMode] = useState('location');
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [dogDirection, setDogDirection] = useState('right');
  const [isDogRunning, setIsDogRunning] = useState(false);
  const [runDurationMs, setRunDurationMs] = useState(380);
  const [trailSteps, setTrailSteps] = useState([]);
  const [runKey, setRunKey] = useState(0);
  const runTimerRef = useRef(null);
  const inputWrapperRef = useRef(null);

  useEffect(() => {
    if (!suggestionsOpen) return;
    const handleClickOutside = (e) => {
      if (inputWrapperRef.current && !inputWrapperRef.current.contains(e.target)) {
        setSuggestionsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setSuggestionsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [suggestionsOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuggestionsOpen(false);
    onSearch();
  };

  useEffect(() => {
    return () => {
      if (runTimerRef.current) window.clearTimeout(runTimerRef.current);
    };
  }, []);

  const handleRadiusSelect = (km) => {
    const currentIdx = DISTANCES.indexOf(radiusKm);
    const nextIdx = DISTANCES.indexOf(km);
    if (nextIdx !== currentIdx) {
      const stepsCount = Math.abs(nextIdx - currentIdx);
      const duration = Math.min(640, 280 + stepsCount * 90);
      const stepDir = nextIdx > currentIdx ? 1 : -1;

      const visited = [];
      for (let i = currentIdx; i !== nextIdx; i += stepDir) {
        visited.push({ index: i, delayMs: visited.length * 80 });
      }

      setDogDirection(stepDir > 0 ? 'right' : 'left');
      setRunDurationMs(duration);
      setTrailSteps(visited);
      setIsDogRunning(true);
      setRunKey((k) => k + 1);

      if (runTimerRef.current) window.clearTimeout(runTimerRef.current);
      runTimerRef.current = window.setTimeout(() => {
        setIsDogRunning(false);
      }, duration + 60);
    }
    onRadiusChange(km);
  };

  const handleLocateMe = () => {
    setLocating(true);
    setSearchMode('location');
    onLocationChange('Barra da Lagoa, Florianópolis - SC');
    handleRadiusSelect(2);
    window.setTimeout(() => setLocating(false), 600);
  };

  const handleSuggestionPick = (item) => {
    if (item.action === 'location') {
      onLocationChange(item.value);
      onCategoryChange('all');
    } else if (item.action === 'category') {
      onCategoryChange(item.value);
    } else if (item.action === 'place') {
      onSearchNameChange(item.label);
    }
    setSuggestionsOpen(false);
    onSearch();
  };

  const nameSuggestions = PLACES.filter((p) =>
    searchName.trim()
      ? p.name.toLowerCase().includes(searchName.trim().toLowerCase())
      : true
  )
    .slice(0, 4)
    .map((p) => ({
      id: p.id,
      label: p.name,
      meta: p.distanceLabel,
      icon: PawPrint,
      action: 'place',
      value: p.name,
    }));

  const activeSuggestions =
    searchMode === 'location' ? LOCATION_SUGGESTIONS : nameSuggestions;

  return (
    <section aria-label="Busca unificada de locais pet-friendly" className="pb-10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <form
          onSubmit={handleSubmit}
          className="pet-card overflow-visible"
        >
          {/* Top Mode Tabs */}
          <div className="px-4 md:px-6 border-b border-[#E5E0D6] flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setSearchMode('location');
                onSearchNameChange('');
              }}
              className={`relative py-3.5 inline-flex items-center gap-2 text-[14px] font-semibold transition-colors cursor-pointer ${
                searchMode === 'location'
                  ? 'text-[#172B24]'
                  : 'text-[#66706B] hover:text-[#172B24]'
              }`}
            >
              <PawPrint className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>Para onde você vai?</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#BF4616] rounded-full transition-transform duration-200 origin-left ${
                  searchMode === 'location' ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setSearchMode('name')}
              className={`relative py-3.5 inline-flex items-center gap-2 text-[14px] font-semibold transition-colors cursor-pointer ${
                searchMode === 'name'
                  ? 'text-[#172B24]'
                  : 'text-[#66706B] hover:text-[#172B24]'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>Buscar por nome</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#BF4616] rounded-full transition-transform duration-200 origin-left ${
                  searchMode === 'name' ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          </div>

          {/* Main Input + Primary & Geolocation Buttons */}
          <div className="p-4 md:p-6">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
              {/* Input with animated autocomplete dropdown */}
              <div ref={inputWrapperRef} className="relative flex-1 min-w-0">
                <div className="relative">
                  {searchMode === 'location' ? (
                    <MapPin
                      className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <Search
                      className="w-4 h-4 text-[#66706B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.75}
                    />
                  )}
                  <input
                    id="search-main-input"
                    type="text"
                    value={searchMode === 'location' ? location : searchName}
                    onFocus={() => setSuggestionsOpen(true)}
                    onChange={(e) => {
                      setSuggestionsOpen(true);
                      if (searchMode === 'location') {
                        onLocationChange(e.target.value);
                      } else {
                        onSearchNameChange(e.target.value);
                      }
                    }}
                    placeholder={
                      searchMode === 'location'
                        ? 'Barra da Lagoa, endereço ou cidade'
                        : 'Nome da pousada, restaurante ou praia'
                    }
                    className={`w-full h-12 pl-10 pr-10 rounded-[8px] border text-[16px] text-[#172B24] placeholder:text-[#66706B] transition-colors ${
                      suggestionsOpen
                        ? 'bg-[#FFFFFF] border-[#172B24]'
                        : 'bg-[#FAF7F2] border-[#E5E0D6] hover:border-[#D1C9BC]'
                    }`}
                  />
                  {(searchMode === 'location' ? location : searchName) && (
                    <button
                      type="button"
                      onClick={() => {
                        if (searchMode === 'location') onLocationChange('');
                        else onSearchNameChange('');
                      }}
                      aria-label="Limpar busca"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-[6px] text-[#66706B] hover:text-[#172B24] hover:bg-[#F3EFE7] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  )}
                </div>

                {/* Animated Suggestions Popover */}
                {suggestionsOpen && activeSuggestions.length > 0 && (
                  <div className="animate-select-in absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-[8px] bg-[#FFFFFF] border border-[#D1C9BC] shadow-sm p-1.5">
                    {activeSuggestions.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSuggestionPick(item)}
                          className="w-full px-3 py-2.5 rounded-[6px] text-left flex items-center justify-between gap-3 hover:bg-[#F3EFE7] transition-colors cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            <ItemIcon
                              className="w-4 h-4 text-[#4B5550] shrink-0"
                              strokeWidth={1.75}
                            />
                            <span className="text-[14px] font-medium text-[#172B24] truncate">
                              {item.label}
                            </span>
                          </span>
                          <span className="text-[14px] text-[#66706B] shrink-0">
                            {item.meta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Action Buttons Group */}
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleLocateMe}
                  className="group h-12 px-4 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] hover:border-[#172B24] hover:bg-[#F3EFE7] active:scale-[0.98] text-[14px] font-semibold text-[#172B24] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <PawPrint
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 group-hover:scale-115 ${
                      locating ? 'text-[#D9531E] animate-bounce' : 'text-[#172B24]'
                    }`}
                    strokeWidth={1.75}
                  />
                  <span>{locating ? 'Localizando...' : 'Estou aqui'}</span>
                </button>

                {/* SINGLE PRIMARY ACTION BUTTON ON THE SCREEN */}
                <button
                  type="submit"
                  className="pet-focus-ring h-12 px-6 rounded-[12px] bg-[#BF4616] hover:bg-[#A63A10] active:scale-[0.98] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Search className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{searchMode === 'location' ? 'Buscar ao redor' : 'Buscar local'}</span>
                </button>
              </div>
            </div>

            {/* Bottom Controls Row: Illustrated Running Dog Radius + Compact Category & Size Selects */}
            <div className="mt-4 pt-8 border-t border-[#E5E0D6] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Animated Segmented Radius Selector with Illustrated Dog, Speech Bubble & Alternating Pawprint Trail */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[14px] font-semibold text-[#172B24]">
                  Raio:
                </span>
                <div
                  className="relative grid grid-cols-5 p-1 rounded-[8px] bg-[#F3EFE7] border border-[#E5E0D6] h-11 w-[310px] sm:w-[340px]"
                  role="group"
                  aria-label="Raio de distância"
                >
                  {/* Persistent alternating pawprint trail along the top edge behind the dog */}
                  {(() => {
                    const activeIdx = Math.max(0, DISTANCES.indexOf(radiusKm));
                    const pawCount = activeIdx * 3 + 2;
                    return (
                      <div
                        className="absolute -top-1.5 left-1 right-1 h-4 pointer-events-none overflow-hidden"
                        aria-hidden="true"
                      >
                        {Array.from({ length: pawCount }).map((_, pIdx) => {
                          const maxLeftPct = activeIdx * 20 + 6;
                          const pct =
                            pawCount <= 1
                              ? 4
                              : 3 + (pIdx / Math.max(1, pawCount - 1)) * Math.max(0, maxLeftPct - 3);
                          const isUpper = pIdx % 2 === 1;
                          const opacity = 0.2 + (pIdx / Math.max(1, pawCount)) * 0.55;
                          return (
                            <PawPrint
                              key={`paw-track-${pIdx}`}
                              className="w-3 h-3 text-[#8C735B] fill-[#8C735B] absolute transition-opacity duration-300"
                              style={{
                                left: `${pct}%`,
                                top: isUpper ? '0px' : '5px',
                                opacity,
                                transform: `rotate(${isUpper ? 78 : 102}deg)`,
                              }}
                              strokeWidth={1.5}
                            />
                          );
                        })}
                      </div>
                    );
                  })()}

                  {/* Sliding active background pill + illustrated dog + floating km speech bubble */}
                  <div className="absolute inset-1 pointer-events-none">
                    <div
                      className="relative h-full w-1/5 rounded-[8px] bg-[#BF4616] will-change-transform"
                      style={{
                        transform: `translate3d(${Math.max(0, DISTANCES.indexOf(radiusKm)) * 100}%, 0, 0)`,
                        transition: `transform ${runDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                      }}
                    >
                      {/* Running dog while moving across kms, sitting dog when settled */}
                      <div
                        className={`absolute -top-[33px] left-1/2 -translate-x-1/2 z-10 ${
                          isDogRunning ? 'animate-dog-gallop' : ''
                        }`}
                      >
                        <div className="relative w-[46px] h-[38px] select-none">
                          <img
                            src="/images/running-dog-v2.png"
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className={`absolute inset-0 w-full h-full object-contain pointer-events-none transition-all duration-200 ${
                              isDogRunning ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                            }`}
                            style={{
                              transform: `${
                                dogDirection === 'left' ? 'scaleX(-1) ' : ''
                              }scale(${isDogRunning ? 1 : 0.95})`,
                            }}
                          />
                          <img
                            src="/images/sitting-dog.png"
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            className={`absolute -top-[4px] left-1/2 -translate-x-1/2 w-[38px] h-[42px] object-contain pointer-events-none transition-all duration-250 ${
                              isDogRunning ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {DISTANCES.map((km, idx) => {
                    const active = radiusKm === km;
                    const currentIdx = DISTANCES.indexOf(radiusKm);
                    return (
                      <button
                        key={km}
                        type="button"
                        onClick={() => handleRadiusSelect(km)}
                        onMouseEnter={() => {
                          if (!isDogRunning && idx !== currentIdx) {
                            setDogDirection(idx > currentIdx ? 'right' : 'left');
                          }
                        }}
                        aria-pressed={active}
                        className={`relative z-10 rounded-[6px] text-[14px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                          active
                            ? 'text-[#FFFFFF] font-semibold'
                            : 'text-[#4B5550] hover:text-[#172B24]'
                        }`}
                      >
                        {km}km
                      </button>
                    );
                  })}
                </div>

                {/* Live contextual walkability hint */}
                <span className="text-[14px] text-[#66706B] hidden sm:inline">
                  {DISTANCE_HINTS[radiusKm]}
                </span>
              </div>

              {/* Pet Size Dropdown */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor="search-size"
                  className="text-[14px] text-[#66706B] whitespace-nowrap"
                >
                  Porte do pet:
                </label>
                <AnimatedSelect
                  id="search-size"
                  value={petSize}
                  options={PET_SIZE_OPTIONS}
                  onChange={onPetSizeChange}
                  variant="surface"
                  align="right"
                  className="w-[172px]"
                />
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
