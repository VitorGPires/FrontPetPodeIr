import { useEffect, useState } from 'react';
import { MapPin, Menu, PawPrint, User, X } from 'lucide-react';
import PetThemeToggle from './PetThemeToggle';

const NAV_ITEMS = [
  { id: 'explore', label: 'Explorar', href: '#explorar' },
  { id: 'plans', label: 'Planos', href: '#planos' },
  { id: 'vitrine', label: 'Vitrine', href: '#vitrine' },
  { id: 'medicos', label: 'Médicos Veterinários', href: '#medicos' },
];

export default function Header({ currentPage = 'explore', onNavigate, onOpenRegisterModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-sm border-[#D1C9BC]'
          : 'bg-[#FFFFFF] border-[#E5E0D6]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#explorar"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('explore');
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="w-10 h-10 rounded-[8px] bg-[#172B24] text-[#FFFFFF] flex items-center justify-center relative">
            <PawPrint className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#172B24]">
              PetPodeIr
            </span>
            <span className="text-[14px] text-[#66706B] mt-1 hidden sm:block">
              Viaje com seu pet
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.id === 'explore' && currentPage === 'explore') ||
              (item.id === 'plans' && currentPage === 'plans') ||
              (item.id === 'vitrine' && currentPage === 'vitrine') ||
              (item.id === 'medicos' && currentPage === 'medicos');
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (
                    item.id === 'explore' ||
                    item.id === 'plans' ||
                    item.id === 'vitrine' ||
                    item.id === 'medicos'
                  ) {
                    e.preventDefault();
                    onNavigate?.(item.id);
                  }
                }}
                className={`text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#172B24] font-semibold'
                    : 'text-[#4B5550] hover:text-[#D9531E]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <PetThemeToggle />

          <button
            type="button"
            onClick={() => onNavigate?.('login')}
            aria-label="Conta de vendedor ou loja"
            className={`hidden sm:flex w-10 h-10 rounded-[8px] border items-center justify-center transition-colors cursor-pointer ${
              currentPage === 'login'
                ? 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]'
                : 'bg-[#F3EFE7] border-[#E5E0D6] text-[#172B24] hover:border-[#D1C9BC]'
            }`}
          >
            <User className="w-5 h-5" strokeWidth={1.75} />
          </button>

          {/* Secondary Action — does NOT compete with the single primary CTA on screen */}
          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="hidden md:inline-flex items-center justify-center h-10 px-4 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] text-[#172B24] text-[14px] font-semibold hover:bg-[#F3EFE7] transition-colors cursor-pointer"
          >
            Cadastrar meu lugar
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden w-10 h-10 rounded-[8px] border border-[#E5E0D6] flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E0D6] bg-[#FFFFFF] px-4 py-4">
          <nav className="flex flex-col gap-2" aria-label="Navegação mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded-[8px] text-[16px] font-medium text-[#172B24] hover:bg-[#F3EFE7]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-[#E5E0D6]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegisterModal();
                }}
                className="w-full h-11 px-4 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] text-[#172B24] text-[14px] font-semibold flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" strokeWidth={1.75} />
                Cadastrar meu lugar
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
