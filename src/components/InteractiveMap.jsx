import { useState } from 'react';
import {
  BedDouble,
  Compass,
  Home,
  Info,
  LocateFixed,
  Minus,
  Navigation,
  PawPrint,
  Plus,
  Share2,
  Star,
  Stethoscope,
  Trees,
  Utensils,
} from 'lucide-react';

const CATEGORY_PIN_ICONS = {
  hospedagem: BedDouble,
  restaurante: Utensils,
  passeios: Trees,
  'onde-deixar': Home,
  veterinaria: Stethoscope,
};

export default function InteractiveMap({
  places,
  selectedPlaceId,
  onSelectPlace,
  onOpenDetails,
}) {
  const [zoom, setZoom] = useState(1);
  const [copiedId, setCopiedId] = useState(null);

  const selectedPlace = selectedPlaceId
    ? places.find((p) => p.id === selectedPlaceId) || null
    : null;

  const handleZoomIn = () =>
    setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () =>
    setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleReset = () => setZoom(1);

  return (
    <div
      onClick={() => {
        if (selectedPlace) onSelectPlace(null);
      }}
      className="relative w-full h-[500px] lg:h-[640px] rounded-[8px] border border-[#E5E0D6] bg-[#EFECE4] overflow-hidden select-none"
    >
      {/* Editorial Coastal Map of Barra da Lagoa */}
      <div
        className="w-full h-full transition-transform duration-300 ease-out origin-center relative"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox="0 0 540 640"
          className="map-svg w-full h-full object-cover transition-[filter] duration-400"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Mapa interativo de Barra da Lagoa, Florianópolis"
        >
          {/* Atlantic Ocean */}
          <rect width="540" height="640" fill="#CDE3EC" />

          {/* Landmass — Barra da Lagoa */}
          <path
            d="M 0,0 L 455,0 C 472,95 495,185 515,275 C 530,345 535,415 518,495 C 500,565 478,615 455,640 L 0,640 Z"
            fill="#F8F5EE"
          />

          {/* Beach Sand Strip along Praia da Barra */}
          <path
            d="M 442,0 C 460,95 482,188 502,278 C 516,342 522,410 505,488 L 520,495 C 538,415 530,342 515,272 C 495,182 472,92 456,0 Z"
            fill="#F0E2C6"
          />

          {/* Parque da Lagoa (top-left green area) */}
          <path
            d="M 0,0 L 290,0 C 335,45 340,125 300,175 C 255,225 140,235 0,205 Z"
            fill="#DCE7D8"
          />

          {/* Prainha green hill (bottom-right) */}
          <path
            d="M 415,470 C 465,450 512,455 540,495 L 540,640 L 395,640 C 385,585 385,495 415,470 Z"
            fill="#DCE7D8"
          />

          {/* Canal da Barra waterway */}
          <path
            d="M 0,435 C 95,452 175,478 265,480 C 345,482 410,446 472,418 C 500,405 520,398 540,394 L 540,432 C 520,436 500,444 472,456 C 408,486 342,520 262,518 C 172,516 92,490 0,474 Z"
            fill="#BBDCE8"
          />
          {/* Subtle water ripples inside canal */}
          <g stroke="#E3F2F7" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85">
            <path d="M 28,456 Q 55,450 82,458 T 136,462" />
            <path d="M 185,496 Q 218,488 250,498 T 315,500" />
            <path d="M 360,472 Q 392,462 424,468 T 480,448" />
          </g>

          {/* Secondary Streets with crisp white fill + subtle border */}
          <g stroke="#DFD8CA" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 0,255 L 445,175" />
            <path d="M 75,345 L 480,275 L 505,360" />
            <path d="M 215,95 L 285,490" />
            <path d="M 335,195 L 378,465" />
            <path d="M 412,185 L 468,455" />
            <path d="M 165,450 C 190,405 235,392 285,402" />
          </g>
          <g stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 0,255 L 445,175" />
            <path d="M 75,345 L 480,275 L 505,360" />
            <path d="M 215,95 L 285,490" />
            <path d="M 335,195 L 378,465" />
            <path d="M 412,185 L 468,455" />
            <path d="M 165,450 C 190,405 235,392 285,402" />
          </g>

          {/* Main Road: Rod. João Gualberto Soares */}
          <path
            d="M 0,510 C 105,408 215,322 315,208 C 375,140 398,70 416,0"
            stroke="#DFD8CA"
            strokeWidth="15"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 0,510 C 105,408 215,322 315,208 C 375,140 398,70 416,0"
            stroke="#FFFFFF"
            strokeWidth="11"
            fill="none"
            strokeLinecap="round"
          />

          {/* Pedestrian bridge over Canal da Barra */}
          <path
            d="M 442,412 L 468,468"
            stroke="#B6AA99"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 442,412 L 468,468"
            stroke="#EFECE4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Cartographic Labels — safely inside the 540x640 viewport */}
          <g fill="#5B6B63" fontSize="14" fontFamily="Figtree, sans-serif" fontWeight="600">
            <text x="18" y="88">Parque da Lagoa</text>
            <text x="415" y="102">Praia da Barra</text>
            <text x="24" y="476">Canal da Barra</text>
            <text x="435" y="555">Prainha</text>
          </g>
          <g fill="#7A766D" fontSize="11.5" fontFamily="Figtree, sans-serif" fontWeight="500">
            <text x="95" y="392" transform="rotate(-34 95 392)">Rod. João Gualberto Soares</text>
            <text x="275" y="312" transform="rotate(-9 275 312)">R. Amaro Coelho</text>
          </g>
        </svg>

        {/* Interactive Teardrop Map Pins */}
        {places.map((place) => {
          const isSelected = selectedPlace?.id === place.id;
          const PinIcon = CATEGORY_PIN_ICONS[place.category] || PawPrint;

          // Smart tooltip placement: avoid neighbor pins and map edges
          const hasPinAbove = places.some(
            (other) =>
              other.id !== place.id &&
              Math.abs(other.mapPos.x - place.mapPos.x) < 18 &&
              other.mapPos.y < place.mapPos.y &&
              place.mapPos.y - other.mapPos.y < 18
          );
          const placeBelow = hasPinAbove || place.mapPos.y < 26;
          const alignRight = place.mapPos.x > 72;
          const alignLeft = place.mapPos.x < 26;

          const tooltipPosClass = placeBelow
            ? 'top-[calc(100%+12px)]'
            : 'bottom-[calc(100%+14px)]';
          const tooltipAlignClass = alignRight
            ? 'right-0'
            : alignLeft
            ? 'left-0'
            : 'left-1/2 -translate-x-1/2';
          const arrowAlignClass = alignRight
            ? 'right-3.5'
            : alignLeft
            ? 'left-3.5'
            : 'left-1/2 -translate-x-1/2';

          return (
            <div
              key={place.id}
              style={{
                left: `${place.mapPos.x}%`,
                top: `${place.mapPos.y}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-full ${
                isSelected ? 'z-20' : 'z-10'
              }`}
            >
              {/* Smart Collision-Aware Floating Tooltip above/below Active Pin */}
              {isSelected && (
                <div
                  className={`absolute ${tooltipPosClass} ${tooltipAlignClass} z-30 pointer-events-none`}
                >
                  <div className="relative w-[156px] px-2.5 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] shadow-sm text-center leading-tight">
                    <p className="text-[13px] font-bold text-[#172B24] line-clamp-2">
                      {place.name}{' '}
                      <span className="inline-flex items-center gap-0.5 font-semibold text-[#4B5550]">
                        <Star className="w-3 h-3 fill-[#172B24] text-[#172B24] inline" />
                        {place.rating.toFixed(1)}
                      </span>
                    </p>
                    <span
                      className={`absolute ${arrowAlignClass} w-2.5 h-2.5 rotate-45 bg-[#FFFFFF] ${
                        placeBelow
                          ? '-top-[5px] border-l border-t border-[#E5E0D6]'
                          : '-bottom-[5px] border-r border-b border-[#E5E0D6]'
                      }`}
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPlace(isSelected ? null : place.id);
                }}
                aria-label={`Ver ${place.name} no mapa`}
                aria-pressed={isSelected}
                className="relative flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
              >
                {/* Pulsing concentric halo on selected pin */}
                {isSelected && (
                  <>
                    <span className="absolute -inset-3 rounded-full bg-[#D9531E]/18 animate-pulse" />
                    <span className="absolute -inset-5 rounded-full border border-[#D9531E]/25" />
                  </>
                )}

                {/* Teardrop Pin Shape */}
                <div
                  className={`relative w-10 h-10 rounded-full rounded-br-[4px] rotate-45 border-2 border-[#FFFFFF] shadow-sm flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#D9531E] text-[#FFFFFF]'
                      : 'bg-[#172B24] text-[#FFFFFF] hover:bg-[#233E34]'
                  }`}
                >
                  <PinIcon
                    className="w-4 h-4 -rotate-45"
                    strokeWidth={1.85}
                  />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Top-Right Map Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-3 right-3 z-20 flex flex-col gap-2"
      >
        <div className="flex flex-col bg-[#FFFFFF] border border-[#E5E0D6] rounded-[8px] overflow-hidden shadow-xs">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Aproximar mapa"
            className="w-9 h-9 flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] border-b border-[#E5E0D6] cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Afastar mapa"
            className="w-9 h-9 flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
          >
            <Minus className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Centralizar mapa"
          className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] shadow-xs flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
        >
          <LocateFixed className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Orientação norte"
          className="w-9 h-9 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] shadow-xs flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
        >
          <Compass className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>

      {/* Scale indicator (bottom-left) */}
      <div
        className="absolute bottom-2 left-3 z-10 pointer-events-none flex flex-col items-start"
        aria-hidden="true"
      >
        <span className="text-[12px] font-medium text-[#5B6B63] leading-none mb-0.5">
          100 m
        </span>
        <div className="w-16 h-1.5 border-b border-l border-r border-[#5B6B63]" />
      </div>

      {/* Compact Floating Bottom Preview Card (cleanly fits all buttons inside) */}
      {selectedPlace && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-8 left-3 right-3 sm:right-auto sm:w-[396px] z-20 bg-[#FAF7F2]/95 backdrop-blur-sm border border-[#D1C9BC] rounded-[8px] shadow-sm p-2.5 flex items-center gap-3"
        >
          <div className="relative w-20 h-20 rounded-[8px] overflow-hidden border border-[#E5E0D6] shrink-0 bg-[#F3EFE7]">
            <img
              src={selectedPlace.images[0]}
              alt={selectedPlace.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[13px] text-[#66706B] leading-none truncate">
              {selectedPlace.categoryLabel} · {selectedPlace.distanceLabel}
            </p>
            <p className="mt-1 font-heading text-[16px] font-bold text-[#172B24] leading-tight truncate">
              {selectedPlace.name}
            </p>
            <p className="mt-0.5 text-[13px] text-[#4B5550] flex items-center gap-1 truncate">
              <Star className="w-3.5 h-3.5 fill-[#172B24] text-[#172B24] shrink-0" />
              <span className="font-semibold text-[#172B24]">
                {selectedPlace.rating.toFixed(1)}
              </span>
              <span className="text-[#66706B]">
                ({selectedPlace.reviewsCount} avaliações)
              </span>
              <span>·</span>
              <span className="font-medium text-[#172B24]">
                {selectedPlace.priceTier}
              </span>
            </p>

            {/* Compact Action Row: Como chegar (same style as modal) + Ver regras + Share */}
            <div className="mt-2 flex items-center gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.coords.lat},${selectedPlace.coords.lng}`}
                target="_blank"
                rel="noreferrer"
                className="h-8 px-1 text-[#D9531E] text-[14px] font-semibold inline-flex items-center gap-1 hover:underline transition-colors shrink-0"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                Como chegar
              </a>

              <button
                type="button"
                onClick={() => onOpenDetails(selectedPlace)}
                className="h-8 px-2.5 rounded-[8px] border border-[#D1C9BC] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[#172B24] text-[13px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
              >
                <Info className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                Ver regras
              </button>

              <button
                type="button"
                onClick={() => {
                  setCopiedId(selectedPlace.id);
                  window.setTimeout(() => setCopiedId(null), 1500);
                }}
                aria-label="Compartilhar local"
                title={copiedId === selectedPlace.id ? 'Link copiado!' : 'Compartilhar'}
                className="w-8 h-8 rounded-[8px] border border-[#D1C9BC] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[#172B24] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
