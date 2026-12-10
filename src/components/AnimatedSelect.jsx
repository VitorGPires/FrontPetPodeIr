import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';

export default function AnimatedSelect({
  id,
  value,
  options,
  onChange,
  variant = 'surface',
  align = 'left',
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState(null);
  const containerRef = useRef(null);
  const menuRef = useRef(null);

  const selectedOption =
    options.find((opt) => opt.value === value) || options[0];

  const computeCoords = useCallback(() => {
    if (!containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, 200);
    const left =
      align === 'right'
        ? Math.max(8, rect.right - menuWidth)
        : Math.min(rect.left, window.innerWidth - menuWidth - 8);

    return {
      top: rect.bottom + 8,
      left,
      width: rect.width,
    };
  }, [align]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      const inTrigger = containerRef.current?.contains(e.target);
      const inMenu = menuRef.current?.contains(e.target);
      if (!inTrigger && !inMenu) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const handleScrollOrResize = () => {
      const next = computeCoords();
      if (next) setCoords(next);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open, computeCoords]);

  const handleToggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    const next = computeCoords();
    if (next) {
      setCoords(next);
      setOpen(true);
    }
  };

  const triggerBg =
    variant === 'canvas'
      ? open
        ? 'bg-[#FFFFFF] border-[#172B24]'
        : 'bg-[#FAF7F2] border-[#E5E0D6] hover:border-[#D1C9BC]'
      : open
      ? 'bg-[#FFFFFF] border-[#172B24]'
      : 'bg-[#FFFFFF] border-[#E5E0D6] hover:border-[#172B24]';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={handleToggle}
        className={`w-full h-11 px-3 rounded-[8px] border text-[14px] font-medium text-[#172B24] flex items-center justify-between gap-2 transition-colors cursor-pointer ${triggerBg}`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#66706B] shrink-0 transition-transform duration-200 ease-out ${
            open ? 'rotate-180 text-[#172B24]' : ''
          }`}
          strokeWidth={1.75}
        />
      </button>

      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-labelledby={id}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              minWidth: `${Math.max(coords.width, 200)}px`,
            }}
            className="animate-select-in z-50 max-w-[260px] rounded-[8px] bg-[#FFFFFF] border border-[#D1C9BC] shadow-sm p-1"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-[6px] text-left text-[14px] flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F3EFE7] text-[#172B24] font-semibold'
                      : 'text-[#4B5550] hover:bg-[#FAF7F2] hover:text-[#172B24]'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <Check
                      className="w-4 h-4 text-[#D9531E] shrink-0"
                      strokeWidth={2}
                    />
                  )}
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}
