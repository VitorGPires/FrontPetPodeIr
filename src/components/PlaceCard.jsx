import { useRef, useState } from 'react';
import {
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  Fence,
  PawPrint,
  ShieldAlert,
  ShieldCheck,
  Star,
  Stethoscope,
  Trees,
} from 'lucide-react';

const RULE_ICONS = {
  Check,
  Fence,
  Droplets,
  Trees,
  PawPrint,
  BadgeCheck,
  ShieldCheck,
  Clock,
  ShieldAlert,
  Stethoscope,
};

export default function PlaceCard({
  place,
  isSelected,
  isSaved,
  onSelect,
  onToggleSave,
  onOpenDetails,
}) {
  const [imageIndex, setImageIndex] = useState(0);
  const touchStartX = useRef(null);

  const totalImages = place.images.length;
  const hasMultipleImages = totalImages > 1;

  const goPrev = () => {
    setImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const goNext = () => {
    setImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    goPrev();
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    goNext();
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !hasMultipleImages) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 36) {
      if (deltaX > 0) goPrev();
      else goNext();
    }
  };

  return (
    <article
      onClick={() => onSelect(place.id)}
      className={`rounded-[8px] border p-4 transition-colors cursor-pointer ${
        isSelected
          ? 'bg-[#FFFFFF] border-[#172B24]'
          : 'bg-[#FFFFFF] border-[#E5E0D6] hover:border-[#D1C9BC]'
      }`}
    >
      <div className="flex flex-col sm:flex-row gap-4">
        {/* User-Controlled Animated Image Carousel Frame */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-[8px] overflow-hidden border border-[#E5E0D6] bg-[#F3EFE7] shrink-0 group w-full sm:w-[196px] h-[180px] sm:h-[164px]"
        >
          {/* Sliding Track — animates only when user clicks/swipes */}
          <div
            className="flex w-full h-full will-change-transform"
            style={{
              transform: `translate3d(-${imageIndex * 100}%, 0, 0)`,
              transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {place.images.map((src, idx) => (
              <div
                key={`${place.id}-slide-${idx}`}
                className="w-full h-full shrink-0 basis-full overflow-hidden"
              >
                <img
                  src={src}
                  alt={`${place.name} — foto ${idx + 1} de ${totalImages}`}
                  draggable={false}
                  className="w-full h-full object-cover select-none transition-transform duration-500 ease-out"
                  style={{
                    transform: idx === imageIndex ? 'scale(1)' : 'scale(1.05)',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Image Carousel Controls */}
          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Foto anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-[8px] bg-[#FFFFFF]/90 border border-[#E5E0D6] text-[#172B24] flex items-center justify-center hover:bg-[#FFFFFF] active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Próxima foto"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-[8px] bg-[#FFFFFF]/90 border border-[#E5E0D6] text-[#172B24] flex items-center justify-center hover:bg-[#FFFFFF] active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>

              {/* Clickable Slide Indicators */}
              <div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-[8px] bg-[#172B24]/65"
                role="tablist"
                aria-label={`Fotos de ${place.name}`}
              >
                {place.images.map((_, idx) => {
                  const active = idx === imageIndex;
                  return (
                    <button
                      key={`${place.id}-dot-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Ver foto ${idx + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setImageIndex(idx);
                      }}
                      className={`h-1.5 rounded-[4px] transition-all duration-300 cursor-pointer ${
                        active ? 'w-5 bg-[#FFFFFF]' : 'w-1.5 bg-[#FFFFFF]/55 hover:bg-[#FFFFFF]/80'
                      }`}
                    />
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Content Column */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
          <div>
            {/* Top Header Row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-heading text-[20px] font-bold text-[#172B24] leading-snug">
                  {place.name}
                </h3>
                <p className="text-[14px] text-[#4B5550] mt-1">
                  {place.neighborhood} · {place.distanceLabel}
                </p>
              </div>

              {/* Rating */}
              <div className="text-right shrink-0">
                <div className="inline-flex items-center gap-1 text-[16px] font-bold text-[#172B24]">
                  <span>{place.rating.toFixed(1)}</span>
                  <Star
                    className="w-4 h-4 fill-[#172B24] text-[#172B24]"
                    strokeWidth={1.75}
                  />
                </div>
                <p className="text-[14px] text-[#66706B]">
                  ({place.reviewsCount} avaliações)
                </p>
              </div>
            </div>

            {/* Explicit Pet Rules Tags */}
            <div className="mt-3 flex flex-wrap gap-2">
              {place.rulesSummary.map((rule) => {
                const RuleIcon = RULE_ICONS[rule.icon] || Check;
                return (
                  <span
                    key={rule.text}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[#F3EFE7] text-[#172B24] text-[14px] font-medium"
                  >
                    <RuleIcon className="w-4 h-4 text-[#4B5550] shrink-0" strokeWidth={1.75} />
                    <span>{rule.text}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Bottom Price & Actions Row */}
          <div className="pt-3 border-t border-[#E5E0D6] flex flex-wrap items-center justify-between gap-3">
            <span className="text-[16px] font-bold text-[#172B24]">
              {place.priceTier}
            </span>

            <div className="flex items-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetails(place);
                }}
                className={`h-10 px-4 rounded-[8px] border text-[14px] font-semibold transition-colors cursor-pointer ${
                  place.category === 'veterinaria'
                    ? 'border-[#FECDCA] bg-[#FEF3F2] hover:border-[#B42318] text-[#B42318]'
                    : 'border-[#E5E0D6] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[#172B24]'
                }`}
              >
                Ver mais informações
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
