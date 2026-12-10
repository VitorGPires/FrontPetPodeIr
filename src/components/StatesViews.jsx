import { useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, SearchX, X } from 'lucide-react';

export function ResultsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      aria-busy="true"
      aria-label="Carregando locais pet-friendly"
    >
      {/* Left Cards Skeleton */}
      <div className="lg:col-span-7 space-y-4">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] p-4 flex flex-col sm:flex-row gap-4 animate-pulse"
          >
            <div className="w-full sm:w-[192px] h-[160px] rounded-[8px] bg-[#F3EFE7] shrink-0" />
            <div className="flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="h-5 w-3/5 rounded-[8px] bg-[#F3EFE7]" />
                    <div className="h-4 w-2/5 rounded-[8px] bg-[#F3EFE7]" />
                  </div>
                  <div className="h-5 w-16 rounded-[8px] bg-[#F3EFE7]" />
                </div>
                <div className="flex gap-2">
                  <div className="h-7 w-28 rounded-[8px] bg-[#F3EFE7]" />
                  <div className="h-7 w-32 rounded-[8px] bg-[#F3EFE7]" />
                  <div className="h-7 w-24 rounded-[8px] bg-[#F3EFE7]" />
                </div>
              </div>
              <div className="pt-3 border-t border-[#E5E0D6] flex items-center justify-between">
                <div className="h-5 w-12 rounded-[8px] bg-[#F3EFE7]" />
                <div className="flex gap-2">
                  <div className="h-10 w-36 rounded-[8px] bg-[#F3EFE7]" />
                  <div className="h-10 w-20 rounded-[8px] bg-[#F3EFE7]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right Map Skeleton */}
      <div className="lg:col-span-5">
        <div className="w-full h-[460px] lg:h-[620px] rounded-[8px] border border-[#E5E0D6] bg-[#F3EFE7] p-4 flex flex-col justify-between animate-pulse">
          <div className="flex justify-end">
            <div className="w-10 h-28 rounded-[8px] bg-[#FFFFFF]" />
          </div>
          <div className="w-full sm:w-[320px] h-24 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6]" />
        </div>
      </div>
    </div>
  );
}

export function EmptyResultsState({ location, onResetFilters }) {
  return (
    <div className="rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] p-8 md:p-12 text-center max-w-[640px] mx-auto">
      <div className="w-12 h-12 rounded-[8px] bg-[#F3EFE7] border border-[#E5E0D6] text-[#172B24] flex items-center justify-center mx-auto">
        <SearchX className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 font-heading text-[20px] font-bold text-[#172B24]">
        Nenhum local encontrado com esses filtros
      </h3>
      <p className="mt-2 text-[16px] text-[#4B5550] leading-relaxed">
        Não encontramos espaços verificados em{' '}
        <span className="font-semibold text-[#172B24]">{location || 'esta região'}</span>{' '}
        que atendam a todas as regras selecionadas ao mesmo tempo. Tente ampliar o raio ou remover um filtro.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onResetFilters}
          className="h-11 px-5 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[14px] font-semibold text-[#172B24] cursor-pointer"
        >
          Limpar filtros e ver todos os locais
        </button>
      </div>
    </div>
  );
}

export function ErrorResultsState({ onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] p-8 md:p-12 text-center max-w-[640px] mx-auto"
    >
      <div className="w-12 h-12 rounded-[8px] bg-[#F3EFE7] border border-[#E5E0D6] text-[#B42318] flex items-center justify-center mx-auto">
        <AlertCircle className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 font-heading text-[20px] font-bold text-[#172B24]">
        Não foi possível carregar os locais agora
      </h3>
      <p className="mt-2 text-[16px] text-[#4B5550] leading-relaxed">
        Houve uma instabilidade ao consultar os estabelecimentos verificados de Barra da Lagoa.
        Seus filtros foram mantidos.
      </p>
      <div className="mt-6 flex items-center justify-center">
        <button
          type="button"
          onClick={onRetry}
          className="h-11 px-5 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[14px] font-semibold text-[#172B24] inline-flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" strokeWidth={1.75} />
          Tentar novamente
        </button>
      </div>
    </div>
  );
}

export function RegisterPlaceModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B24]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[480px] rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="register-modal-title"
              className="font-heading text-[20px] font-bold text-[#172B24]"
            >
              Cadastrar meu lugar
            </h2>
            <p className="text-[14px] text-[#4B5550] mt-1">
              Informe as regras reais para tutores visitarem sem surpresas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-10 h-10 rounded-[8px] border border-[#E5E0D6] flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-[8px] bg-[#F3EFE7] border border-[#172B24] p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#172B24] shrink-0 mt-0.5" strokeWidth={1.75} />
            <div className="text-[14px]">
              <p className="font-semibold text-[#172B24]">Cadastro enviado para verificação</p>
              <p className="text-[#4B5550] mt-1">
                Nossa equipe confirma as regras pet-friendly em até 24h antes de publicar no mapa.
              </p>
            </div>
          </div>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label htmlFor="place-name" className="block text-[14px] font-semibold text-[#172B24] mb-2">
                Nome do estabelecimento
              </label>
              <input
                id="place-name"
                required
                type="text"
                placeholder="Ex.: Café da Prainha"
                className="w-full h-11 px-3 rounded-[8px] border border-[#E5E0D6] bg-[#FAF7F2] text-[14px] text-[#172B24]"
              />
            </div>
            <div>
              <label htmlFor="place-rules" className="block text-[14px] font-semibold text-[#172B24] mb-2">
                Regras principais para pets
              </label>
              <textarea
                id="place-rules"
                required
                rows={3}
                placeholder="Portes aceitos, se há taxa pet, áreas permitidas e restrições."
                className="w-full p-3 rounded-[8px] border border-[#E5E0D6] bg-[#FAF7F2] text-[14px] text-[#172B24]"
              />
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-4 rounded-[8px] border border-[#E5E0D6] text-[14px] font-semibold text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="h-11 px-5 rounded-[8px] bg-[#D9531E] hover:bg-[#BF4616] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer"
              >
                Enviar para verificação
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
