import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Minus,
  PawPrint,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const PLAN_FILTERS = [
  {
    id: 'all',
    label: 'Todos os planos',
    sub: '6 opções',
    icon: '/images/cat-all.png',
    bg: 'bg-[#FFFFFF]',
    border: 'border-[#E5E0D6] hover:border-[#172B24]',
  },
  {
    id: 'lugares',
    label: 'Para lugares',
    sub: 'Grátis e Destaque',
    icon: '/images/cat-hospedagem.png',
    bg: 'bg-[#FAF0E1]',
    border: 'border-[#EBD9BE] hover:border-[#C8AA88]',
  },
  {
    id: 'saude',
    label: 'Saúde e Vet',
    sub: 'Clínicas e Médicos',
    icon: '/images/cat-veterinaria.png',
    bg: 'bg-[#DFF0EC]',
    border: 'border-[#C1E0D9] hover:border-[#6EA89C]',
  },
  {
    id: 'vitrine',
    label: 'Vitrine Pet',
    sub: 'Particular e Loja',
    icon: '/images/cat-restaurante.png',
    bg: 'bg-[#FBE5D8]',
    border: 'border-[#F2CEBA] hover:border-[#D99B78]',
  },
];

const HOW_IT_WORKS = [
  {
    num: '1',
    badge: '01',
    title: 'Crie sua conta',
    desc: 'É grátis e rápido',
    badgeBg: 'bg-[#172B24] text-[#FFFFFF]',
    icon: '/images/how-step-1.jpg',
  },
  {
    num: '2',
    badge: '02',
    title: 'Cadastre o lugar ou produto',
    desc: 'Regras do pet e fotos',
    badgeBg: 'bg-[#D9531E] text-[#FFFFFF]',
    icon: '/images/how-step-2.jpg',
  },
  {
    num: '3',
    badge: '03',
    title: 'Equipe confere e aprova',
    desc: 'Revisão antes de publicar',
    badgeBg: 'bg-[#1D5B6B] text-[#FFFFFF]',
    icon: '/images/how-step-3.jpg',
  },
  {
    num: '4',
    badge: '04',
    title: 'Pagamento via Asaas',
    desc: 'Pix, boleto ou cartão',
    badgeBg: 'bg-[#E08A24] text-[#FFFFFF]',
    icon: '/images/how-step-4.jpg',
  },
  {
    num: '5',
    badge: '05',
    title: 'Nota fiscal automática',
    desc: 'Enviada por e-mail',
    badgeBg: 'bg-[#C7B06B] text-[#FFFFFF]',
    icon: '/images/how-step-5.png',
  },
];

export default function PlansPage({ onBackToExplore }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [extraPacks, setExtraPacks] = useState(1); // 0 = 10 produtos (R$49), 1 = 20 produtos (R$64)
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [planSubmitted, setPlanSubmitted] = useState(false);

  const totalProducts = 10 + extraPacks * 10;
  const storePrice = 49 + extraPacks * 15;

  const showLugares = activeFilter === 'all' || activeFilter === 'lugares';
  const showSaude = activeFilter === 'all' || activeFilter === 'saude';
  const showVitrine = activeFilter === 'all' || activeFilter === 'vitrine';

  const openPlanModal = (title, price) => {
    setSelectedPlan({ title, price });
    setPlanSubmitted(false);
  };

  return (
    <div className="pb-16">
      <div className="max-w-[1160px] mx-auto px-4 md:px-8 pt-6 md:pt-8">
        {/* Back to Search */}
        <button
          type="button"
          onClick={onBackToExplore}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4B5550] hover:text-[#172B24] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          Voltar para a busca
        </button>

        {/* Hero Title */}
        <div className="mt-6 max-w-[780px]">
          <h1 className="animate-hero-fade-up font-heading text-[36px] sm:text-[44px] lg:text-[56px] font-bold text-[#172B24]">
            Planos transparentes para{' '}
            <span className="block sm:inline">
              <span className="relative inline-block">
                lugares, clínicas
                <svg
                  viewBox="0 0 320 14"
                  className="absolute -bottom-1.5 left-0 w-full h-[10px] md:h-[12px] pointer-events-none"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9.5C95 4.5 215 3.8 317 7.2"
                    stroke="#D9531E"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              <span className="text-[#D9531E]">e vitrine pet.</span>
            </span>
          </h1>
          <p
            className="animate-hero-fade-up mt-5 text-[16px] md:text-[18px] text-[#4B5550] leading-relaxed max-w-[660px]"
            style={{ animationDelay: '90ms' }}
          >
            Veja exatamente o que cada plano oferece, quanto custa por mês, como
            funciona o pagamento e como o seu anúncio chega à busca.
          </p>

          {/* Trust Pills */}
          <div
            className="animate-hero-fade-up mt-5 flex flex-wrap items-center gap-2"
            style={{ animationDelay: '160ms' }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] font-medium text-[#172B24]">
              <ShieldCheck className="w-4 h-4 text-[#2E7D5B]" strokeWidth={1.75} />
              Conferência pela equipe
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] font-medium text-[#172B24]">
              <FileText className="w-4 h-4 text-[#172B24]" strokeWidth={1.75} />
              Nota fiscal automática
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] text-[14px] font-medium text-[#172B24]">
              <CreditCard className="w-4 h-4 text-[#172B24]" strokeWidth={1.75} />
              Pix, boleto ou cartão (Asaas)
            </span>
          </div>
        </div>

        {/* 4 Illustrated Category Filter Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {PLAN_FILTERS.map((item) => {
            const isActive = activeFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveFilter(item.id)}
                aria-pressed={isActive}
                className={`group flex items-center gap-3 p-3.5 rounded-[8px] border text-left transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]'
                    : `${item.bg} ${item.border} text-[#172B24]`
                }`}
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="w-11 h-11 object-contain shrink-0 transition-transform duration-300 group-hover:scale-110"
                />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold leading-tight truncate">
                    {item.label}
                  </p>
                  <p
                    className={`text-[14px] mt-0.5 truncate ${
                      isActive ? 'text-[#E5E0D6]' : 'text-[#4B5550]'
                    }`}
                  >
                    {item.sub}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* SECTION 1: Para lugares */}
        {showLugares && (
          <RevealOnScroll delay={60} className="mt-10">
            <div className="mb-4">
              <h2 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#172B24]">
                Para lugares
              </h2>
              <p className="text-[15px] text-[#66706B] mt-1">
                Hospedagem, restaurante, praia, passeio e onde deixar o pet
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {/* Grátis */}
              <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#172B24]">
                <div>
                  <h3 className="font-heading text-[20px] font-bold text-[#172B24]">
                    Grátis — R$ 0
                  </h3>
                  <p className="text-[14px] text-[#66706B] mt-1">
                    Para pessoa física e MEI
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[14px] text-[#172B24]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Aparece na busca e no mapa</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Regras do pet e contato direto (telefone e WhatsApp)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>1 foto do local</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openPlanModal('Plano Grátis (Lugares)', 'R$ 0')}
                  className="mt-6 w-full h-11 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[14px] font-semibold text-[#172B24] transition-colors cursor-pointer"
                >
                  Começar grátis
                </button>
              </div>

              {/* Destaque (Mais escolhido + Sitting Dog peeking on top-right) */}
              <div className="relative rounded-[8px] bg-[#FFF9F5] border-2 border-[#D9531E] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5">
                {/* Peeking puppy resting paws flush on top-right border with smooth CSS-animated tail */}
                <div
                  className="hidden sm:block absolute -top-[69px] right-5 w-[74px] h-[80px] pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <img
                    src="/images/peek-dog-tail.png"
                    alt=""
                    className="animate-dog-tail-wag absolute inset-0 w-full h-full object-contain"
                    style={{
                      transformOrigin: '78% 72%',
                      animationDuration: '650ms',
                    }}
                  />
                  <img
                    src="/images/peek-dog-body.png"
                    alt=""
                    className="relative z-10 w-full h-full object-contain"
                  />
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#172B24] text-[#FFFFFF] text-[14px] font-semibold leading-none">
                    <PawPrint className="w-3.5 h-3.5" strokeWidth={2} />
                    Mais escolhido
                  </span>

                  <h3 className="mt-3 font-heading text-[20px] font-bold text-[#172B24]">
                    Destaque — R$ 49,90/mês
                  </h3>
                  <p className="text-[14px] text-[#66706B] mt-1">
                    Obrigatório para empresas. Opcional PF/MEI
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[14px] text-[#172B24]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#D9531E] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Selo Destaque e 1º lugar na busca e no mapa</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#D9531E] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Até 8 fotos em carrossel</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#D9531E] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Painel de desempenho: visualizações, buscas e cliques</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#D9531E] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Nota fiscal do serviço a cada cobrança</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openPlanModal('Plano Destaque (Lugares)', 'R$ 49,90/mês')}
                  className="mt-6 w-full h-11 rounded-[8px] bg-[#D9531E] hover:bg-[#BF4616] active:scale-[0.99] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <PawPrint className="w-4 h-4" strokeWidth={1.75} />
                  Assinar Destaque
                </button>
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* SECTION 2: Saúde & Profissionais Pet */}
        {showSaude && (
          <RevealOnScroll delay={80} className="mt-12">
            <div className="mb-4">
              <h2 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#172B24]">
                Saúde e Profissionais Pet
              </h2>
              <p className="text-[15px] text-[#66706B] mt-1">
                Clínicas veterinárias, hospitais, farmácias e médicos autônomos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {/* Clínicas e Farmácias */}
              <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#172B24]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-[6px] bg-[#F3EFE7] text-[#172B24] text-[13px] font-semibold">
                      Plano Destaque obrigatório
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#E6F2EB] text-[#172B24] text-[13px] font-semibold">
                      <Building2 className="w-3.5 h-3.5 text-[#2E7D5B]" />
                      Hospitais públicos: sem custo
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-[20px] font-bold text-[#172B24]">
                    Veterinárias, clínicas e farmácias — R$ 49,90/mês
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-[14px] text-[#172B24]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Aparece em “Emergência perto de mim” e “Veterinária mais perto”</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Plantão 24 horas, horário e contato em destaque</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Hospitais públicos cadastrados sem custo</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openPlanModal('Veterinárias, clínicas e farmácias', 'R$ 49,90/mês')}
                  className="mt-6 w-full h-11 rounded-[8px] bg-[#172B24] hover:bg-[#233E34] text-[#FFFFFF] text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Cadastrar clínica
                </button>
              </div>

              {/* Médicos veterinários */}
              <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#172B24]">
                <div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#E6F2EB] text-[#172B24] text-[13px] font-semibold">
                    <Check className="w-3.5 h-3.5 text-[#2E7D5B]" strokeWidth={2.25} />
                    CRMV conferido pela equipe
                  </span>

                  <h3 className="mt-3 font-heading text-[20px] font-bold text-[#172B24]">
                    Médicos veterinários — R$ 29,00/mês
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-[14px] text-[#172B24]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Várias especialidades e clínicas no mesmo perfil</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Botão para convidar clínicas e assinar</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>A clínica pode remover o médico quando quiser</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Nota fiscal mensal inclusa</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openPlanModal('Médicos veterinários', 'R$ 29,00/mês')}
                  className="mt-6 w-full h-11 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[14px] font-semibold text-[#172B24] transition-colors cursor-pointer"
                >
                  Cadastrar médico
                </button>
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* SECTION 3: Vitrine de produtos */}
        {showVitrine && (
          <RevealOnScroll delay={100} className="mt-12">
            <div className="mb-4">
              <h2 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#172B24]">
                Vitrine de produtos
              </h2>
              <p className="text-[15px] text-[#66706B] mt-1">
                Anuncie produtos pet, acessórios e serviços
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {/* Vendedor particular */}
              <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#172B24]">
                <div>
                  <span className="px-2.5 py-1 rounded-[6px] bg-[#FBE5D8] text-[#172B24] text-[13px] font-semibold">
                    Pessoa física
                  </span>

                  <h3 className="mt-3 font-heading text-[20px] font-bold text-[#172B24]">
                    Vendedor particular — 2 produtos grátis
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-[14px] text-[#172B24]">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Anuncie até 2 produtos sem pagar nada</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" strokeWidth={2.25} />
                      <span>Ideal para desapegos e vendas pontuais</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openPlanModal('Vendedor particular (Vitrine)', 'Grátis (até 2 produtos)')}
                  className="mt-6 w-full h-11 rounded-[8px] border border-[#172B24] bg-[#FFFFFF] hover:bg-[#F3EFE7] text-[14px] font-semibold text-[#172B24] transition-colors cursor-pointer"
                >
                  Anunciar grátis
                </button>
              </div>

              {/* Plano Loja with Interactive Product Simulator */}
              <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#172B24]">
                <div>
                  <span className="px-2.5 py-1 rounded-[6px] bg-[#FBE5D8] text-[#172B24] text-[13px] font-semibold">
                    Pet shops, clínicas e lojas
                  </span>

                  <h3 className="mt-3 font-heading text-[20px] font-bold text-[#172B24]">
                    Plano Loja — R$ 49,00/mês
                  </h3>

                  {/* Interactive product count simulator */}
                  <div className="mt-4 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[14px] font-semibold text-[#172B24]">
                          Inclui até 10 produtos
                        </p>
                        <p className="text-[14px] text-[#66706B]">
                          +R$ 15,00/mês a cada 10 extras
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E5E0D6] rounded-[8px] p-1">
                        <button
                          type="button"
                          onClick={() => setExtraPacks((p) => Math.max(0, p - 1))}
                          disabled={extraPacks === 0}
                          aria-label="Diminuir 10 produtos"
                          className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-4 h-4" strokeWidth={2} />
                        </button>
                        <span className="text-[14px] font-bold text-[#172B24] min-w-[32px] text-center tabular-nums">
                          {totalProducts}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExtraPacks((p) => Math.min(9, p + 1))}
                          aria-label="Adicionar 10 produtos"
                          className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2.5 pt-2.5 border-t border-[#E5E0D6] text-[14px] text-[#4B5550]">
                      Simulação:{' '}
                      <span className="font-bold text-[#172B24]">
                        {totalProducts} produtos = R$ {storePrice},00/mês
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openPlanModal(
                      `Plano Loja (${totalProducts} produtos)`,
                      `R$ ${storePrice},00/mês`
                    )
                  }
                  className="mt-6 w-full h-11 rounded-[8px] bg-[#172B24] hover:bg-[#233E34] text-[#FFFFFF] text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Assinar Plano Loja
                </button>
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* Como funciona — 5-Step Horizontal Flow */}
        <RevealOnScroll delay={100} className="mt-12">
          <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 md:p-7">
            <h2 className="font-heading text-[22px] font-bold text-[#172B24]">
              Como funciona
            </h2>
            <p className="text-[14px] text-[#66706B] mt-1 mb-7">
              Passo a passo simples de como seu anúncio chega à busca
            </p>

            <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-0">
              {HOW_IT_WORKS.map((step, idx) => (
                <div key={step.num} className="flex-1 flex items-center">
                  <div className="group relative w-full h-full rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] px-4 pt-6 pb-5 flex flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9531E]/55 hover:shadow-md">
                    {/* Top Pill Badge */}
                    <span
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide shadow-xs transition-transform duration-300 group-hover:scale-110 ${step.badgeBg}`}
                    >
                      {step.badge}
                    </span>

                    {/* Circular Illustrated Icon */}
                    <div className="w-16 h-16 rounded-full overflow-hidden mb-3.5 shadow-xs transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3">
                      <img
                        src={step.icon}
                        alt={step.title}
                        className="w-full h-full object-cover scale-[1.12]"
                        loading="lazy"
                      />
                    </div>

                    <p className="text-[14px] font-bold text-[#172B24] leading-snug">
                      {step.num}. {step.title}
                    </p>
                    <p className="text-[13px] text-[#66706B] mt-1">
                      {step.desc}
                    </p>
                  </div>

                  {/* Dotted Arrow Connector between cards on desktop */}
                  {idx < HOW_IT_WORKS.length - 1 && (
                    <div
                      className="hidden lg:flex items-center justify-center w-6 shrink-0 text-[#C8AA88]"
                      aria-hidden="true"
                    >
                      <span className="w-3 border-t-2 border-dotted border-[#C8AA88]" />
                      <span className="text-[12px] font-bold -ml-0.5 leading-none">›</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

      </div>

      {/* Plan Signup Confirmation Modal */}
      {selectedPlan && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B24]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="animate-modal-in w-full max-w-[460px] rounded-[8px] bg-[#FFFFFF] border border-[#D1C9BC] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-[#D9531E]">
                  {selectedPlan.price}
                </p>
                <h3 className="font-heading text-[20px] font-bold text-[#172B24]">
                  {selectedPlan.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Fechar"
                className="w-9 h-9 rounded-[8px] border border-[#E5E0D6] flex items-center justify-center text-[#172B24] hover:bg-[#F3EFE7] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {planSubmitted ? (
              <div className="mt-5 rounded-[8px] bg-[#E6F2EB] border border-[#172B24] p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#172B24] shrink-0 mt-0.5" strokeWidth={1.75} />
                <div className="text-[14px]">
                  <p className="font-semibold text-[#172B24]">Pré-cadastro iniciado!</p>
                  <p className="text-[#4B5550] mt-1">
                    Enviamos as instruções de conferência e ativação para o seu e-mail.
                  </p>
                </div>
              </div>
            ) : (
              <form
                className="mt-5 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setPlanSubmitted(true);
                }}
              >
                <div>
                  <label htmlFor="plan-email" className="block text-[14px] font-semibold text-[#172B24] mb-1.5">
                    Seu e-mail profissional
                  </label>
                  <input
                    id="plan-email"
                    required
                    type="email"
                    placeholder="contato@seulocal.com.br"
                    className="w-full h-11 px-3 rounded-[8px] border border-[#E5E0D6] bg-[#FAF7F2] text-[14px] text-[#172B24]"
                  />
                </div>
                <div>
                  <label htmlFor="plan-doc" className="block text-[14px] font-semibold text-[#172B24] mb-1.5">
                    CPF ou CNPJ (para nota fiscal)
                  </label>
                  <input
                    id="plan-doc"
                    required
                    type="text"
                    placeholder="00.000.000/0001-00"
                    className="w-full h-11 px-3 rounded-[8px] border border-[#E5E0D6] bg-[#FAF7F2] text-[14px] text-[#172B24]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-11 rounded-[8px] bg-[#D9531E] hover:bg-[#BF4616] text-[#FFFFFF] text-[14px] font-semibold cursor-pointer"
                >
                  Continuar cadastro
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
