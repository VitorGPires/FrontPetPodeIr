import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  PawPrint,
  Phone,
  Share2,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';

export default function PlaceDetailDrawer({ place, initialBookingFocus, onClose, onOpenVets }) {
  const [requested, setRequested] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    if (!place) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [place, onClose]);

  if (!place) return null;

  const totalImages = place.images.length;
  const goPrev = () => setImageIndex((i) => (i === 0 ? totalImages - 1 : i - 1));
  const goNext = () => setImageIndex((i) => (i === totalImages - 1 ? 0 : i + 1));

  const sizeTags = place.fullRules.sizeTags || ['Pequeno', 'Médio', 'Grande'];
  const allowedTags = place.fullRules.allowedTags || [place.fullRules.allowedAreas];
  const restrictedTags = place.fullRules.restrictedTags || [place.fullRules.restrictedAreas];
  const requirementsList = place.fullRules.requirementsList || [place.fullRules.requirements];
  const amenities = place.fullRules.amenities || [];
  const feeHeadline = place.fullRules.feeHeadline || place.fullRules.petFee;
  const feeSubtext = place.fullRules.feeSubtext || '';

  const isVet = place.category === 'veterinaria';
  const isBookingType =
    initialBookingFocus ||
    place.category === 'hospedagem' ||
    place.category === 'onde-deixar';

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#172B24]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-place-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[1040px] max-h-[94vh] bg-[#FFFFFF] rounded-[8px] border border-[#D1C9BC] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#FFFFFF] border-b border-[#E5E0D6] px-5 sm:px-6 py-3 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[14px] text-[#66706B]">
              <span className="font-medium text-[#4B5550]">{place.categoryLabel}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E6F2EB] text-[#172B24] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#349B6B]" strokeWidth={2} />
                {place.verifiedLabel}
              </span>
              <span>·</span>
              <span className="font-semibold text-[#172B24]">{place.priceTier}</span>
            </div>

            <h2
              id="modal-place-title"
              className="mt-1 font-heading text-[24px] sm:text-[28px] font-bold text-[#172B24] leading-tight truncate"
            >
              {place.name}
            </h2>
            {isVet && place.fullRules.subtitle && (
              <p className="mt-0.5 text-[14px] text-[#66706B] truncate">
                {place.fullRules.subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Clean integrated confirmation status in header */}
            <div className="hidden lg:flex items-center gap-2.5 pr-4 border-r border-[#E5E0D6]">
              <div className="w-9 h-9 rounded-[8px] bg-[#E6F2EB] border border-[#B8E6CE] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#2E7D5B]" strokeWidth={2} />
              </div>
              <div className="leading-tight">
                <p className="font-heading text-[14px] font-bold text-[#172B24]">
                  {isVet
                    ? 'Pronto-Atendimento Confirmado'
                    : 'Regras Pet-Friendly Confirmadas'}
                </p>
                <p className="text-[14px] text-[#66706B]">
                  {isVet ? 'Atendimento 24h sem hora marcada' : 'Atualizado hoje'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
              }}
              aria-label="Compartilhar local"
              className="w-10 h-10 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] text-[#4B5550] hover:bg-[#F3EFE7] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="w-10 h-10 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] hover:bg-[#F3EFE7] flex items-center justify-center text-[#172B24] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
            </div>
          </div>
        </div>

        {/* Scrollable 2-Column Body (fits without scroll on desktop) */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 bg-[#FAF7F2]">
          {copied && (
            <div className="mb-3 rounded-[8px] bg-[#E6F2EB] border border-[#B8E6CE] px-3 py-2 text-[14px] font-medium text-[#172B24]">
              Link de {place.name} copiado para compartilhar.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Left Column: Gallery + Thumbnails + Team + Address/WhatsApp */}
            <div
              className="animate-hero-fade-up md:col-span-6 space-y-3"
              style={{ animationDelay: '70ms' }}
            >
              {/* Main Photo — slightly taller on non-vet modals to balance left/right column heights */}
              <div
                className={`relative rounded-[8px] overflow-hidden border border-[#E5E0D6] bg-[#F3EFE7] ${
                  isVet ? 'h-[196px] sm:h-[210px]' : 'h-[220px] sm:h-[268px]'
                }`}
              >
                <div
                  className="flex h-full transition-transform duration-300 ease-out will-change-transform"
                  style={{ transform: `translateX(-${imageIndex * 100}%)` }}
                >
                  {place.images.map((src, idx) => (
                    <img
                      key={`${place.id}-modal-img-${idx}`}
                      src={src}
                      alt={`${place.name} — foto ${idx + 1} de ${totalImages}`}
                      className="w-full h-full object-cover shrink-0"
                    />
                  ))}
                </div>
                {totalImages > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] bg-[#FFFFFF]/90 border border-[#E5E0D6] text-[#172B24] flex items-center justify-center hover:bg-[#FFFFFF] active:scale-95 transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Próxima foto"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] bg-[#FFFFFF]/90 border border-[#E5E0D6] text-[#172B24] flex items-center justify-center hover:bg-[#FFFFFF] active:scale-95 transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-[6px] bg-[#172B24]/75 text-[#FFFFFF] text-[14px] font-medium leading-none tabular-nums">
                      {imageIndex + 1} / {totalImages}
                    </span>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {totalImages > 1 && (
                <div className="grid grid-cols-3 gap-2">
                  {place.images.map((src, idx) => {
                    const active = idx === imageIndex;
                    return (
                      <button
                        key={`${place.id}-thumb-${idx}`}
                        type="button"
                        onClick={() => setImageIndex(idx)}
                        className={`rounded-[8px] overflow-hidden border h-12 sm:h-14 transition-all cursor-pointer ${
                          active
                            ? 'border-[#172B24] ring-2 ring-[#172B24]/25'
                            : 'border-[#E5E0D6] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Medical Team Card for Veterinary Clinics */}
              {isVet && place.fullRules.medicalTeam && (
                <div className="bg-[#FFFFFF] border border-[#E5E0D6] rounded-[8px] p-3.5 space-y-2.5">
                  <h3 className="font-heading text-[16px] font-bold text-[#172B24]">
                    Equipe Médica & Especialistas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {place.fullRules.medicalTeam.slice(0, 3).map((doc) => (
                      <div key={doc.name} className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-[#E6F2EB] border border-[#B8E6CE] text-[#172B24] text-[14px] font-bold flex items-center justify-center shrink-0">
                          {doc.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-[#172B24] truncate">
                            {doc.name}
                          </p>
                          <p className="text-[14px] text-[#66706B] truncate">{doc.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <a
                    href={`#equipe-${place.id}`}
                    onClick={(e) => {
                      if (onOpenVets) {
                        e.preventDefault();
                        onClose();
                        onOpenVets();
                      }
                    }}
                    className="w-full h-10 px-3 rounded-[8px] border border-[#E5E0D6] bg-[#FAF7F2] hover:bg-[#F3EFE7] text-[14px] font-semibold text-[#172B24] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    Ver todos os profissionais e especialistas ({place.fullRules.medicalTeam.length}) →
                  </a>
                </div>
              )}

              {/* Practical Info + Como Chegar + WhatsApp Shortcut */}
              <div className="bg-[#FFFFFF] border border-[#E5E0D6] rounded-[8px] p-3.5 space-y-2 text-[14px] text-[#4B5550]">
                <div className="flex items-start justify-between gap-2">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#172B24] mt-0.5 shrink-0" strokeWidth={1.75} />
                    <span>{place.fullRules.address}</span>
                  </p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${place.coords.lat},${place.coords.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#D9531E] hover:underline shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                    Como chegar
                  </a>
                </div>
                <p className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#172B24] mt-0.5 shrink-0" strokeWidth={1.75} />
                  <span>{place.fullRules.hours}</span>
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="inline-flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#172B24] shrink-0" strokeWidth={1.75} />
                    <span>{place.fullRules.phone}</span>
                  </span>
                  <a
                    href="#whatsapp"
                    onClick={(e) => {
                      e.preventDefault();
                      setRequested(true);
                    }}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2E7D5B] hover:underline"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                      <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.766.461 3.49 1.337 5.012L2 22l5.102-1.338a9.97 9.97 0 0 0 4.929 1.304h.004c5.522 0 10.015-4.492 10.015-10.015C22.05 6.492 17.554 2 12.031 2zm5.822 14.132c-.246.692-1.445 1.324-1.994 1.404-.508.075-1.152.106-1.858-.118-.429-.136-.979-.318-1.685-.622-2.966-1.281-4.902-4.274-5.05-4.471-.148-.197-1.204-1.602-1.204-3.056 0-1.454.763-2.168 1.034-2.464.271-.296.591-.37.788-.37.197 0 .394.002.567.01.182.009.426-.069.666.508.246.592.838 2.046.912 2.194.074.148.123.32.025.518-.099.197-.148.32-.296.493-.148.172-.31.385-.443.517-.148.148-.302.309-.13.605.172.296.766 1.264 1.646 2.048 1.132 1.009 2.086 1.322 2.382 1.47.296.148.468.123.64-.074.172-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.814 2.021.962.296.148.493.222.567.345.074.123.074.715-.172 1.407z" />
                    </svg>
                    {isVet ? 'WhatsApp Plantão 24h' : 'Chamar no WhatsApp'}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Structured Pet Rules */}
            <div
              className="animate-hero-fade-up md:col-span-6 space-y-3"
              style={{ animationDelay: '140ms' }}
            >
              {/* Mobile-only Header Card */}
              <div className="lg:hidden bg-[#FFFFFF] border border-[#E5E0D6] rounded-[8px] p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-[#F3EFE7] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#172B24]" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#172B24]">
                    Regras Pet-Friendly Confirmadas
                  </h3>
                  <p className="text-[14px] text-[#66706B]">Atualizado hoje</p>
                </div>
              </div>

              {/* Specialties & Services (Vet only) */}
              {isVet && place.fullRules.specialties && (
                <div className="space-y-2">
                  <p className="text-[14px] font-semibold text-[#172B24]">
                    Especialidades & Serviços:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {place.fullRules.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] font-medium text-[#172B24]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Accepted Sizes */}
              <div className="space-y-2">
                <p className="text-[14px] font-semibold text-[#172B24]">
                  {isVet ? 'Animais & Portes Atendidos:' : 'Portes aceitos:'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sizeTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] font-medium text-[#172B24]"
                    >
                      <PawPrint className="w-3.5 h-3.5 text-[#4B5550]" strokeWidth={1.75} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Fee Transparency (Non-vet) */}
              {!isVet && (
                <div className="bg-[#FFFFFF] border border-[#E5E0D6] rounded-[8px] p-4 flex items-start gap-3">
                  <Wallet className="w-5 h-5 text-[#172B24] mt-0.5 shrink-0" strokeWidth={1.75} />
                  <div>
                    <p className="text-[14px] font-bold text-[#172B24]">{feeHeadline}</p>
                    {feeSubtext && (
                      <p className="text-[14px] text-[#66706B] mt-0.5">{feeSubtext}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Allowed vs Restricted Areas — clean text without icons/emojis */}
              <div className="space-y-3">
                <div>
                  <p className="text-[14px] font-semibold text-[#172B24] mb-2">
                    {isVet ? 'Onde o tutor acompanha' : 'Onde o pet PODE entrar'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {allowedTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-[8px] bg-[#E6F2EB] border border-[#B8E6CE] text-[14px] font-medium text-[#172B24]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {!isVet && (
                  <div>
                    <p className="text-[14px] font-semibold text-[#172B24] mb-2">
                      Áreas com restrição
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {restrictedTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-[8px] bg-[#FCECC8] border border-[#F4D99B] text-[14px] font-medium text-[#172B24]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <p className="text-[14px] font-semibold text-[#172B24]">
                  {isVet ? 'Normas de Segurança na Chegada' : 'Requisitos e Cuidados'}
                </p>
                <ul className="space-y-1.5 text-[14px] text-[#4B5550]">
                  {requirementsList.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#172B24] mt-2 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Amenities */}
              {amenities.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[14px] font-semibold text-[#172B24]">
                    {isVet ? 'Facilidades da Clínica:' : 'Amenidades inclusas para o pet:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {amenities.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-[8px] bg-[#E5F1F6] border border-[#CBE0EA] text-[14px] font-medium text-[#172B24]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {requested && (
                <div className="rounded-[8px] bg-[#E6F2EB] border border-[#172B24] p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#172B24] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div className="text-[14px]">
                    <p className="font-semibold text-[#172B24]">
                      Solicitação registrada para {place.name}
                    </p>
                    <p className="text-[#4B5550] mt-1">
                      Enviamos as regras confirmadas e o contato direto do local para você concluir sem surpresas.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Footer with Support Microcopy */}
        <div className="bg-[#FFFFFF] border-t border-[#E5E0D6] px-5 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="h-11 px-4 rounded-[8px] border border-[#E5E0D6] text-[14px] font-semibold text-[#172B24] hover:bg-[#F3EFE7] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Voltar para a busca
          </button>

          <div className="flex flex-col items-stretch sm:items-end">
            <button
              type="button"
              onClick={() => setRequested(true)}
              className="h-11 px-6 rounded-[8px] bg-[#D9531E] hover:bg-[#BF4616] active:scale-[0.98] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <PawPrint className="w-4 h-4" strokeWidth={1.75} />
              {requested
                ? 'Solicitação enviada'
                : isVet
                ? 'Chamar Emergência / Agendar 24h'
                : isBookingType
                ? 'Solicitar reserva com meu pet'
                : 'Confirmar visita e rota'}
            </button>
            <span className="mt-1 text-[14px] text-[#66706B] text-center sm:text-right">
              {isVet
                ? 'Atendimento de emergência por ordem de chegada'
                : 'Confirmação rápida em até 2h · Nenhum valor cobrado agora'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
