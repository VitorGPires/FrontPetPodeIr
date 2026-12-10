import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Heart,
  Info,
  Package,
  PawPrint,
  Plane,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import AnimatedSelect from './AnimatedSelect';

const VITRINE_CATEGORIES = [
  {
    id: 'all',
    label: 'Todos os produtos',
    sub: '6 itens',
    bg: 'bg-[#FFFFFF] border-[#E5E0D6]',
    activeBg: 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]',
    icon: '/images/vitrine-cat-all.png',
  },
  {
    id: 'viagem',
    label: 'Viagem e Passeio',
    sub: '2 itens',
    bg: 'bg-[#FAF0E1] border-[#EBD9BE]',
    activeBg: 'bg-[#FAF0E1] border-[#C8AA88] ring-1 ring-[#172B24]',
    icon: '/images/vitrine-cat-viagem.png',
  },
  {
    id: 'saude',
    label: 'Saúde e Higiene',
    sub: '2 itens',
    bg: 'bg-[#E6F2EB] border-[#B8E6CE]',
    activeBg: 'bg-[#E6F2EB] border-[#6EA89C] ring-1 ring-[#172B24]',
    icon: '/images/vitrine-cat-saude.png',
  },
  {
    id: 'alimentacao',
    label: 'Alimentação e Conforto',
    sub: '2 itens',
    bg: 'bg-[#FBE5D8] border-[#F2CEBA]',
    activeBg: 'bg-[#FBE5D8] border-[#D99B78] ring-1 ring-[#172B24]',
    icon: '/images/vitrine-cat-alimentacao.png',
  },
];

const PRODUCTS = [
  {
    id: 'coleira-antipulga',
    title: 'Coleira Anti Pulga Leishmaniose Carrapato Cão e Gato',
    price: 21.0,
    priceFormatted: 'R$ 21,00',
    category: 'saude',
    species: ['caes', 'gatos'],
    badge: 'Saúde • Cães e Gatos',
    store: 'Mercado Livre',
    storeBadgeClass: 'bg-[#FDF0CB] border-[#F3DF9F] text-[#172B24]',
    featured: false,
    description:
      'Proteção contínua contra pulgas, carrapatos e flebótomos transmissores da leishmaniose. Resistente à água e ajustável.',
    highlights: ['Duração prolongada', 'Ajustável para cães e gatos', 'Resistente à água'],
    url: 'https://www.mercadolivre.com.br',
    illustration: 'collar',
  },
  {
    id: 'cone-elizabetano',
    title: 'Cone Colar Elizabetano Ajustável e Dobrável',
    price: 46.92,
    priceFormatted: 'R$ 46,92',
    category: 'saude',
    species: ['caes', 'gatos'],
    badge: 'Saúde • Cães e Gatos',
    store: 'Petz',
    storeBadgeClass: 'bg-[#E5F1F6] border-[#CBE0EA] text-[#172B24]',
    featured: false,
    description:
      'Tecido leve, macio e dobrável para recuperação pós-operatória sem machucar o pescoço ou bater nos móveis.',
    highlights: ['Material macio e lavável', 'Fechamento em velcro', 'Não atrapalha ao dormir'],
    url: 'https://www.mercadolivre.com.br',
    illustration: 'cone',
  },
  {
    id: 'caixa-transporte-iata',
    title: 'Caixa Transporte Pet Dogfly Padrão Avião Tamanho 5',
    price: 799.99,
    priceFormatted: 'R$ 799,99',
    category: 'viagem',
    species: ['caes'],
    badge: 'Padrão Avião IATA',
    store: 'Amazon',
    storeBadgeClass: 'bg-[#FAF0E1] border-[#EBD9BE] text-[#172B24]',
    featured: true,
    description:
      'Homologada para viagens aéreas nacionais e internacionais (padrão IATA), com trava dupla de segurança e ventilação 360°.',
    highlights: ['Aceita em companhias aéreas', 'Trava dupla reforçada', 'Alça e rodinhas opcionais'],
    url: 'https://www.mercadolivre.com.br',
    illustration: 'crate',
  },
  {
    id: 'comedouro-automatico',
    title: 'Comedouro Automático 4L Newpet Cães e Gatos',
    price: 186.15,
    priceFormatted: 'R$ 186,15',
    category: 'alimentacao',
    species: ['caes', 'gatos'],
    badge: 'Alimentação • App e Voz',
    store: 'Shopee',
    storeBadgeClass: 'bg-[#FBE5D8] border-[#F2CEBA] text-[#172B24]',
    featured: false,
    description:
      'Programe até 6 refeições por dia pelo celular, com gravação de voz e fonte dupla (energia + pilhas) para nunca falhar.',
    highlights: ['Reservatório de 4 litros', 'Controle via aplicativo', 'Bateria de backup'],
    url: 'https://www.mercadolivre.com.br',
    illustration: 'feeder',
  },
  {
    id: 'cama-suspensa',
    title: 'Cama Suspensa Elevada Pet Transpirável Preta',
    price: 112.0,
    priceFormatted: 'R$ 112,00',
    category: 'alimentacao',
    species: ['caes'],
    badge: 'Conforto • Todos os portes',
    store: 'Cobasi',
    storeBadgeClass: 'bg-[#E6F2EB] border-[#B8E6CE] text-[#172B24]',
    featured: false,
    description:
      'Tela respirável que evita umidade e calor do chão, ideal para varandas, praia, quintal e viagens.',
    highlights: ['Tecido lavável e respirável', 'Estrutura em aço leve', 'Montagem rápida'],
    url: 'https://www.mercadolivre.com.br',
    illustration: 'bed',
  },
  {
    id: 'tapete-higienico',
    title: 'Tapete Higiênico Super Absorvente 40 Unidades',
    price: 39.49,
    priceFormatted: 'R$ 39,49',
    category: 'viagem',
    species: ['caes'],
    badge: 'Higiene • 60x60 cm',
    store: 'Loja Própria',
    storeBadgeClass: 'bg-[#F3EFE7] border-[#E5E0D6] text-[#172B24]',
    featured: false,
    description:
      'Gel ultra-absorvente com barreiras antivazamento e atrativo canino, perfeito para hotéis, pousadas e apartamentos.',
    highlights: ['Pacote com 40 unidades', 'Fitas adesivas fixadoras', 'Controle de odor'],
    url: 'https://www.mercadolivre.com.br',
    illustration: 'pad',
  },
];

function ProductIllustration({ type }) {
  if (type === 'collar') {
    return (
      <svg viewBox="0 0 160 110" className="w-36 h-24" fill="none" aria-hidden="true">
        <ellipse cx="80" cy="60" rx="52" ry="22" stroke="#9AA3A7" strokeWidth="14" />
        <ellipse cx="80" cy="60" rx="52" ry="22" stroke="#6E787D" strokeWidth="2" />
        <rect x="64" y="72" width="20" height="16" rx="3" fill="#B5BDC2" stroke="#5B6368" strokeWidth="2" />
        <rect x="69" y="76" width="10" height="8" rx="1.5" fill="#FAF7F2" />
      </svg>
    );
  }
  if (type === 'cone') {
    return (
      <svg viewBox="0 0 160 110" className="w-36 h-24" fill="none" aria-hidden="true">
        <path d="M52 24 L108 24 L132 82 C104 94 56 94 28 82 Z" fill="#3B5B8C" stroke="#243B5E" strokeWidth="2.5" />
        <ellipse cx="80" cy="24" rx="28" ry="8" fill="#FAF7F2" stroke="#243B5E" strokeWidth="2" />
        <path d="M28 82 C56 94 104 94 132 82" stroke="#9EC5EB" strokeWidth="4" strokeLinecap="round" />
        <circle cx="64" cy="48" r="2" fill="#FDE68A" />
        <circle cx="96" cy="56" r="2" fill="#FDE68A" />
        <circle cx="80" cy="68" r="2" fill="#FDE68A" />
      </svg>
    );
  }
  if (type === 'crate') {
    return (
      <svg viewBox="0 0 160 110" className="w-40 h-26" fill="none" aria-hidden="true">
        <rect x="34" y="24" width="92" height="64" rx="10" fill="#B7B2A8" stroke="#3F4441" strokeWidth="2.5" />
        <path d="M34 56 H126" stroke="#3F4441" strokeWidth="2.5" />
        <rect x="44" y="34" width="38" height="48" rx="4" fill="#2A322E" stroke="#172B24" strokeWidth="2" />
        <path d="M54 34 V82 M64 34 V82 M74 34 V82 M44 50 H82 M44 66 H82" stroke="#9AA3A7" strokeWidth="1.5" />
        <rect x="92" y="34" width="24" height="10" rx="2" fill="#5B6B63" />
        <path d="M62 24 V17 H98 V24" stroke="#3F4441" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'feeder') {
    return (
      <svg viewBox="0 0 160 110" className="w-36 h-24" fill="none" aria-hidden="true">
        <rect x="56" y="16" width="48" height="68" rx="8" fill="#FFFFFF" stroke="#4B5550" strokeWidth="2.2" />
        <rect x="64" y="24" width="32" height="24" rx="4" fill="#DCE5E1" stroke="#66706B" strokeWidth="1.5" />
        <path d="M44 76 H76 V90 C76 93 72 95 60 95 C48 95 44 93 44 90 Z" fill="#EFECE4" stroke="#4B5550" strokeWidth="2" />
        <circle cx="80" cy="60" r="3" fill="#D9531E" />
      </svg>
    );
  }
  if (type === 'bed') {
    return (
      <svg viewBox="0 0 160 110" className="w-40 h-26" fill="none" aria-hidden="true">
        <path d="M32 64 L128 52 L138 66 L42 78 Z" fill="#2C3531" stroke="#172B24" strokeWidth="2" />
        <path d="M36 74 V92 M126 62 V80 M134 68 V86 M46 78 V94" stroke="#172B24" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="86" cy="56" rx="24" ry="10" fill="#E59A4B" stroke="#5B341D" strokeWidth="1.5" />
        <circle cx="104" cy="48" r="7" fill="#E59A4B" stroke="#5B341D" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 110" className="w-36 h-24" fill="none" aria-hidden="true">
      <rect x="44" y="18" width="44" height="62" rx="4" fill="#FFFFFF" stroke="#4B5550" strokeWidth="2" />
      <rect x="48" y="24" width="36" height="20" rx="2" fill="#CBE0EA" />
      <rect x="78" y="52" width="42" height="32" rx="3" fill="#9EC5EB" stroke="#4B7B9E" strokeWidth="1.8" />
      <path d="M82 60 H116 M82 68 H116 M82 76 H116" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function VitrinePage({ onBackToExplore, onOpenPlans }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevance'); // 'relevance' | 'price-asc' | 'price-desc'
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.badge.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [search, categoryFilter, sortBy]);

  return (
    <div className="pb-16">
      <div className="max-w-[1160px] mx-auto px-4 md:px-8 pt-6 md:pt-8">
        {/* Back link */}
        <button
          type="button"
          onClick={onBackToExplore}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#66706B] hover:text-[#172B24] transition-colors cursor-pointer mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para a busca
        </button>

        {/* Page Header */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-heading text-[34px] md:text-[42px] font-bold text-[#172B24] tracking-[-0.02em] leading-[1.05]">
                Vitrine Pet
              </h1>
              <p className="text-[15px] md:text-[16px] text-[#4B5550] mt-2">
                Produtos selecionados para viajar com o pet e cuidar dele em casa.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenPlans}
                className="h-10 px-4 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] text-[#172B24] text-[13px] font-semibold inline-flex items-center gap-1.5 hover:border-[#172B24] transition-colors cursor-pointer"
              >
                <Info className="w-4 h-4 text-[#66706B]" />
                Como funciona
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Transparency Bar */}
        <RevealOnScroll delay={30} className="mt-5">
          <div className="rounded-[8px] bg-[#F3EFE7] border border-[#E5E0D6] px-4 py-2.5 flex items-center gap-2.5 text-[13px] text-[#4B5550]">
            <Info className="w-4 h-4 text-[#66706B] shrink-0" />
            <span>
              Transparência: cada item indica a loja parceira onde ocorrem compra, pagamento e entrega (o PetPodeIr pode receber comissão de afiliado).
            </span>
          </div>
        </RevealOnScroll>

        {/* Search + Species + Sort Bar */}
        <RevealOnScroll delay={50} className="mt-5">
          <div className="rounded-[10px] bg-[#FFFFFF] border border-[#E5E0D6] p-2.5 flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#66706B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar produto, marca ou acessório..."
                className="w-full h-10 pl-9 pr-8 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] text-[14px] text-[#172B24] placeholder:text-[#66706B] focus:outline-none focus:border-[#172B24]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#66706B] hover:text-[#172B24] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="w-full lg:w-[210px] shrink-0">
              <AnimatedSelect
                value={sortBy}
                onChange={setSortBy}
                ariaLabel="Ordenar produtos"
                options={[
                  { value: 'relevance', label: 'Ordenar: Relevância' },
                  { value: 'price-asc', label: 'Menor preço' },
                  { value: 'price-desc', label: 'Maior preço' },
                ]}
              />
            </div>
          </div>
        </RevealOnScroll>

        {/* 4 Category Cards */}
        <RevealOnScroll delay={70} className="mt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {VITRINE_CATEGORIES.map((cat) => {
              const isSelected = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`group rounded-[10px] border p-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:scale-[0.98] cursor-pointer flex items-center gap-3 ${
                    isSelected ? cat.activeBg : cat.bg
                  }`}
                >
                  <div className="w-14 h-14 flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-115 group-hover:-rotate-6">
                    <img
                      src={cat.icon}
                      alt=""
                      className={`w-full h-full object-contain scale-110 drop-shadow-xs transition-transform duration-300 ${
                        isSelected ? 'scale-115' : ''
                      }`}
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[14px] font-bold truncate ${
                        isSelected && cat.id === 'all' ? 'text-[#FFFFFF]' : 'text-[#172B24]'
                      }`}
                    >
                      {cat.label}
                    </p>
                    <p
                      className={`text-[12px] ${
                        isSelected && cat.id === 'all' ? 'text-[#E5E0D6]' : 'text-[#66706B]'
                      }`}
                    >
                      {cat.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Product Grid */}
        <RevealOnScroll delay={90} className="mt-7">
          {filteredProducts.length === 0 ? (
            <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] p-10 text-center">
              <p className="font-heading text-[20px] font-bold text-[#172B24]">
                Nenhum produto encontrado
              </p>
              <p className="text-[14px] text-[#66706B] mt-1">
                Tente limpar os filtros ou buscar por outro termo.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategoryFilter('all');
                }}
                className="mt-4 h-9 px-4 rounded-[8px] bg-[#172B24] text-[#FFFFFF] text-[13px] font-semibold cursor-pointer"
              >
                Mostrar todos os produtos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {filteredProducts.map((product) => {
                const isFav = favorites.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="group relative rounded-[12px] border border-[#E5E0D6] bg-[#FFFFFF] p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#D1C9BC] hover:shadow-md"
                  >
                    <div>
                      {/* Image Box */}
                      <div className="relative h-[168px] rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6]/70 flex items-center justify-center overflow-hidden">
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 bg-[#FFFFFF] border border-[#E5E0D6] text-[#4B5550]">
                          {product.badge}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(product.id)}
                          aria-label={isFav ? 'Remover dos favoritos' : 'Salvar produto'}
                          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                            isFav
                              ? 'bg-[#FEF3F2] border-[#FECDCA] text-[#D9531E]'
                              : 'bg-[#FFFFFF] border-[#E5E0D6] text-[#66706B] hover:text-[#D9531E]'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isFav ? 'fill-[#D9531E]' : ''}`} />
                        </button>

                        <div className="transition-transform duration-300 group-hover:scale-105">
                          <ProductIllustration type={product.illustration} />
                        </div>
                      </div>

                      {/* Title */}
                      <h2 className="font-heading text-[16px] font-bold text-[#172B24] leading-snug mt-3.5 line-clamp-2 min-h-[44px]">
                        {product.title}
                      </h2>
                    </div>

                    {/* Price + Actions */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-heading text-[22px] font-bold text-[#172B24]">
                          {product.priceFormatted}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${product.storeBadgeClass}`}>
                          {product.store}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="h-9 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] text-[#172B24] text-[13px] font-semibold hover:border-[#172B24] transition-colors cursor-pointer"
                        >
                          Detalhes
                        </button>
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-9 rounded-[8px] bg-[#172B24] text-[#FFFFFF] hover:bg-[#233E34] text-[13px] font-semibold inline-flex items-center justify-center gap-1 transition-colors"
                        >
                          Comprar
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </RevealOnScroll>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#172B24]/50 backdrop-blur-[2px] flex items-center justify-center p-4 animate-modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-[480px] rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 shadow-xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EFE7] text-[11px] font-semibold text-[#172B24]">
                {selectedProduct.badge}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Fechar detalhes"
                className="w-8 h-8 rounded-[8px] border border-[#E5E0D6] flex items-center justify-center text-[#4B5550] hover:bg-[#F3EFE7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-4 h-36 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] flex items-center justify-center">
              <ProductIllustration type={selectedProduct.illustration} />
            </div>

            <h3 className="font-heading text-[20px] font-bold text-[#172B24] leading-snug">
              {selectedProduct.title}
            </h3>
            <p className="text-[14px] text-[#4B5550] mt-2 leading-relaxed">
              {selectedProduct.description}
            </p>

            <ul className="mt-4 space-y-1.5">
              {selectedProduct.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-[13px] text-[#172B24]">
                  <Check className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-[#E5E0D6] flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] text-[#66706B]">Preço na loja parceira</p>
                <p className="font-heading text-[22px] font-bold text-[#172B24]">
                  {selectedProduct.priceFormatted}
                </p>
              </div>
              <a
                href={selectedProduct.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-[8px] bg-[#D9531E] text-[#FFFFFF] text-[14px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#BF4616] transition-colors"
              >
                Ir para {selectedProduct.store}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
