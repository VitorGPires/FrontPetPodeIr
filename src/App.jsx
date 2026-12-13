import { useMemo, useState } from 'react';
import { List, Map as MapIcon, PawPrint } from 'lucide-react';
import CategoryStrip from './components/CategoryStrip';
import FilterBar from './components/FilterBar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InteractiveMap from './components/InteractiveMap';
import PlaceCard from './components/PlaceCard';
import PlaceDetailDrawer from './components/PlaceDetailDrawer';
import PlansPage from './components/PlansPage';
import VitrinePage from './components/VitrinePage';
import VetsPage from './components/VetsPage';
import LoginPage from './components/LoginPage';
import SiteBackground from './components/SiteBackground';
import RevealOnScroll from './components/RevealOnScroll';
import SearchBar from './components/SearchBar';
import {
  EmptyResultsState,
  ErrorResultsState,
  RegisterPlaceModal,
  ResultsSkeleton,
} from './components/StatesViews';
import { PLACES } from './data/places';

const VIEW_STATES = [
  { id: 'default', label: 'Resultados' },
  { id: 'loading', label: 'Carregando' },
  { id: 'empty', label: 'Vazio' },
  { id: 'error', label: 'Erro' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('explore');
  const [location, setLocation] = useState('');
  const [searchName, setSearchName] = useState('');
  const [category, setCategory] = useState('all');
  const [petSize, setPetSize] = useState('Todos os portes');
  const [radiusKm, setRadiusKm] = useState(5);
  const [activeFilters, setActiveFilters] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');

  const [selectedPlaceId, setSelectedPlaceId] = useState(PLACES[0].id);
  const [drawerPlace, setDrawerPlace] = useState(null);
  const [drawerBookingFocus, setDrawerBookingFocus] = useState(false);

  const [savedIds, setSavedIds] = useState(['pousada-capharas']);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [mobileView, setMobileView] = useState('list');
  const [viewState, setViewState] = useState('default');
  const [registerOpen, setRegisterOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState('login');
  const [authModeSeq, setAuthModeSeq] = useState(0);
  const [pendingIntent, setPendingIntent] = useState(null); // null | 'register-place'
  const [returnPage, setReturnPage] = useState('explore');

  const handleOpenRegisterPlace = () => {
    if (isAuthenticated) {
      setRegisterOpen(true);
      return;
    }
    if (currentPage !== 'login') setReturnPage(currentPage);
    setPendingIntent('register-place');
    setAuthInitialMode('register');
    setAuthModeSeq((n) => n + 1);
    setCurrentPage('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLogin = () => {
    if (currentPage !== 'login') setReturnPage(currentPage);
    setPendingIntent(null);
    setAuthInitialMode('login');
    setAuthModeSeq((n) => n + 1);
    setCurrentPage('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthComplete = () => {
    const hadRegisterIntent = pendingIntent === 'register-place';
    setIsAuthenticated(true);
    setPendingIntent(null);
    setCurrentPage(returnPage || 'explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (hadRegisterIntent) {
      setRegisterOpen(true);
    }
  };

  const handleToggleFilter = (filterId) => {
    setViewState('default');
    setActiveFilters((prev) =>
      prev.includes(filterId)
        ? prev.filter((id) => id !== filterId)
        : [...prev, filterId]
    );
  };

  const handleToggleSave = (placeId) => {
    setSavedIds((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  };

  const handleSearch = () => {
    setViewState('loading');
    window.setTimeout(() => {
      setViewState('default');
    }, 450);
  };

  const handleQuickSearch = (term) => {
    setViewState('default');
    if (term === 'Restaurantes Dog-friendly') {
      setCategory('restaurante');
      setActiveFilters(['large-dogs']);
    } else if (term === 'Praia da Barra') {
      setLocation('Praia da Barra, Florianópolis - SC');
      setCategory('all');
    } else {
      setLocation('Barra da Lagoa, Florianópolis - SC');
      setRadiusKm(2);
    }
  };

  const handleResetFilters = () => {
    setCategory('all');
    setSearchName('');
    setPetSize('Todos os portes');
    setRadiusKm(20);
    setActiveFilters([]);
    setShowSavedOnly(false);
    setViewState('default');
  };

  const filteredPlaces = useMemo(() => {
    const list = PLACES.filter((place) => {
      if (showSavedOnly && !savedIds.includes(place.id)) return false;
      if (
        searchName.trim() &&
        !place.name.toLowerCase().includes(searchName.trim().toLowerCase())
      ) {
        return false;
      }
      if (category !== 'all' && place.category !== category) return false;
      if (petSize !== 'Todos os portes' && !place.petSizes.includes(petSize)) {
        return false;
      }
      if (place.distanceKm > radiusKm) return false;
      if (
        activeFilters.length > 0 &&
        !activeFilters.every((f) => place.filters.includes(f))
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'distance') {
      sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price') {
      sorted.sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    return sorted;
  }, [category, searchName, petSize, radiusKm, activeFilters, sortBy, showSavedOnly, savedIds]);

  const effectiveState =
    viewState === 'default' && filteredPlaces.length === 0 ? 'empty' : viewState;

  const displayRegion = location.split(',')[0]?.trim() || 'Barra da Lagoa';
  const totalHeadlineCount =
    category === 'all' && activeFilters.length === 0 && !showSavedOnly && radiusKm >= 5
      ? 30
      : filteredPlaces.length;

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FAF7F2] text-[#172B24] overflow-x-clip">
      <SiteBackground />
      <Header
        currentPage={currentPage}
        authMode={authInitialMode}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenRegisterModal={handleOpenRegisterPlace}
        onOpenLogin={handleOpenLogin}
      />

      <main className="relative z-10 flex-1">
        {currentPage === 'plans' ? (
          <PlansPage
            onBackToExplore={() => {
              setCurrentPage('explore');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : currentPage === 'vitrine' ? (
          <VitrinePage
            onBackToExplore={() => {
              setCurrentPage('explore');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPlans={() => {
              setCurrentPage('plans');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : currentPage === 'medicos' ? (
          <VetsPage
            onBackToExplore={() => {
              setCurrentPage('explore');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPlans={() => {
              setCurrentPage('plans');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : currentPage === 'login' ? (
          <LoginPage
            initialMode={authInitialMode}
            requestedMode={authInitialMode}
            requestedModeSeq={authModeSeq}
            onModeChange={setAuthInitialMode}
            onAuthComplete={handleAuthComplete}
            onBackToExplore={() => {
              setCurrentPage(returnPage || 'explore');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <>
            <HeroSection />

        <RevealOnScroll delay={60}>
          <SearchBar
            location={location}
            onLocationChange={setLocation}
            searchName={searchName}
            onSearchNameChange={(val) => {
              setViewState('default');
              setSearchName(val);
            }}
            category={category}
            onCategoryChange={(val) => {
              setViewState('default');
              setCategory(val);
            }}
            petSize={petSize}
            onPetSizeChange={(val) => {
              setViewState('default');
              setPetSize(val);
            }}
            radiusKm={radiusKm}
            onRadiusChange={(km) => {
              setViewState('default');
              setRadiusKm(km);
            }}
            onSearch={handleSearch}
          />
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <CategoryStrip
            activeCategory={category}
            onSelectCategory={(cat) => {
              setViewState('default');
              setCategory(cat);
            }}
          />
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <FilterBar
            activeFilters={activeFilters}
            onToggleFilter={handleToggleFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </RevealOnScroll>

        {/* Results & Map Section */}
        <section aria-label="Resultados encontrados" className="pb-16">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            {/* Results Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-heading text-[28px] font-bold leading-tight text-[#172B24]">
                  {totalHeadlineCount}{' '}
                  {totalHeadlineCount === 1
                    ? 'local pet-friendly encontrado'
                    : 'locais pet-friendly encontrados'}{' '}
                  em {displayRegion}
                </h2>
                <p className="mt-1 text-[16px] text-[#4B5550]">
                  Os lugares que você cadastrar aparecem em tempo real
                </p>
              </div>

              {/* Right Controls: Mobile List/Map toggle */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Mobile View Toggle */}
                <div
                  className="inline-flex lg:hidden p-1 rounded-[8px] bg-[#F3EFE7] border border-[#E5E0D6]"
                  role="group"
                  aria-label="Alternar visualização entre lista e mapa"
                >
                  <button
                    type="button"
                    onClick={() => setMobileView('list')}
                    className={`h-9 px-3 rounded-[6px] text-[14px] font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                      mobileView === 'list'
                        ? 'bg-[#172B24] text-[#FFFFFF]'
                        : 'text-[#4B5550]'
                    }`}
                  >
                    <List className="w-4 h-4" strokeWidth={1.75} />
                    Lista
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileView('map')}
                    className={`h-9 px-3 rounded-[6px] text-[14px] font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                      mobileView === 'map'
                        ? 'bg-[#172B24] text-[#FFFFFF]'
                        : 'text-[#4B5550]'
                    }`}
                  >
                    <MapIcon className="w-4 h-4" strokeWidth={1.75} />
                    Mapa
                  </button>
                </div>
              </div>
            </div>

            {/* Active State Rendering */}
            {effectiveState === 'loading' && <ResultsSkeleton />}

            {effectiveState === 'empty' && (
              <EmptyResultsState
                location={displayRegion}
                onResetFilters={handleResetFilters}
              />
            )}

            {effectiveState === 'error' && (
              <ErrorResultsState onRetry={handleSearch} />
            )}

            {effectiveState === 'default' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Cards List */}
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    mobileView === 'map' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  {filteredPlaces.map((place, idx) => (
                    <RevealOnScroll key={place.id} delay={Math.min(idx * 70, 280)}>
                      <PlaceCard
                        place={place}
                        index={idx}
                        isSelected={selectedPlaceId === place.id}
                        isSaved={savedIds.includes(place.id)}
                        onSelect={setSelectedPlaceId}
                        onToggleSave={handleToggleSave}
                        onOpenDetails={(item, focusBooking = false) => {
                          setDrawerPlace(item);
                          setDrawerBookingFocus(focusBooking);
                        }}
                      />
                    </RevealOnScroll>
                  ))}
                </div>

                {/* Right Synchronized Map */}
                <div
                  className={`lg:col-span-5 lg:sticky lg:top-24 ${
                    mobileView === 'list' ? 'hidden lg:block' : 'block'
                  }`}
                >
                  <RevealOnScroll delay={120}>
                    <InteractiveMap
                      places={filteredPlaces}
                      selectedPlaceId={selectedPlaceId}
                      savedIds={savedIds}
                      onSelectPlace={setSelectedPlaceId}
                      onToggleSave={handleToggleSave}
                      onOpenDetails={(item) => {
                        setDrawerPlace(item);
                        setDrawerBookingFocus(false);
                      }}
                    />
                  </RevealOnScroll>
                </div>
              </div>
            )}
          </div>
        </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E0D6] bg-[#FFFFFF] py-12">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-[#172B24] text-[#FFFFFF] flex items-center justify-center">
              <PawPrint className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <p className="font-heading text-[16px] font-bold text-[#172B24]">
                PetPodeIr
              </p>
              <p className="text-[14px] text-[#66706B]">
                Regras pet-friendly verificadas em todo o Brasil.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#4B5550]">
            <a href="#explorar" className="hover:text-[#D9531E]">
              Explorar locais
            </a>
            <a href="#como-funciona" className="hover:text-[#D9531E]">
              Como verificamos as regras
            </a>
            <button
              type="button"
              onClick={() => setRegisterOpen(true)}
              className="text-[#D9531E] font-semibold hover:underline cursor-pointer"
            >
              Cadastrar estabelecimento
            </button>
          </div>
        </div>

        {/* Discreet State Review Bar in Footer */}
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-8 pt-6 border-t border-[#E5E0D6] flex flex-wrap items-center justify-between gap-4">
          <span className="text-[14px] text-[#66706B]">
            Pré-visualizar estados da lista:
          </span>
          <div
            className="inline-flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Visualizar estados da interface"
          >
            {VIEW_STATES.map((st) => {
              const active = effectiveState === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setViewState(st.id);
                    document
                      .querySelector('section[aria-label="Resultados encontrados"]')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`h-9 px-3 rounded-[8px] border text-[14px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]'
                      : 'bg-[#FAF7F2] border-[#E5E0D6] text-[#4B5550] hover:border-[#172B24]'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      {/* Place Rules Slide-Over Drawer */}
      <PlaceDetailDrawer
        key={drawerPlace?.id || 'drawer-closed'}
        place={drawerPlace}
        initialBookingFocus={drawerBookingFocus}
        onClose={() => setDrawerPlace(null)}
        onOpenVets={() => {
          setCurrentPage('medicos');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Register Place Modal */}
      <RegisterPlaceModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
