import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  Info,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';

function InstagramIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.015c0 1.766.461 3.49 1.337 5.012L2 22l5.102-1.338a9.97 9.97 0 0 0 4.929 1.304h.004c5.522 0 10.015-4.492 10.015-10.015C22.05 6.492 17.554 2 12.031 2zm5.822 14.132c-.246.692-1.445 1.324-1.994 1.404-.508.075-1.152.106-1.858-.118-.429-.136-.979-.318-1.685-.622-2.966-1.281-4.902-4.274-5.05-4.471-.148-.197-1.204-1.602-1.204-3.056 0-1.454.763-2.168 1.034-2.464.271-.296.591-.37.788-.37.197 0 .394.002.567.01.182.009.426-.069.666.508.246.592.838 2.046.912 2.194.074.148.123.32.025.518-.099.197-.148.32-.296.493-.148.172-.31.385-.443.517-.148.148-.302.309-.13.605.172.296.766 1.264 1.646 2.048 1.132 1.009 2.086 1.322 2.382 1.47.296.148.468.123.64-.074.172-.197.739-.862.936-1.158.197-.296.394-.246.665-.148.271.099 1.725.814 2.021.962.296.148.493.222.567.345.074.123.074.715-.172 1.407z" />
    </svg>
  );
}
import RevealOnScroll from './RevealOnScroll';
import AnimatedSelect from './AnimatedSelect';

const SPECIALTY_CARDS = [
  {
    id: 'all',
    label: 'Todas as especialidades',
    sub: '6 profissionais',
    bg: 'bg-[#FFFFFF] border-[#E5E0D6]',
    activeBg: 'bg-[#172B24] border-[#172B24] text-[#FFFFFF]',
    icon: '/images/vet-cat-all.png',
  },
  {
    id: 'anestesia',
    label: 'Anestesiologia e Cirurgia',
    sub: '2 profissionais',
    bg: 'bg-[#DFF0EC] border-[#C1E0D9]',
    activeBg: 'bg-[#DFF0EC] border-[#6EA89C] ring-1 ring-[#172B24]',
    icon: '/images/vet-cat-anestesia.png',
  },
  {
    id: 'clinica',
    label: 'Clínica Geral',
    sub: '2 profissionais',
    bg: 'bg-[#FAF0E1] border-[#EBD9BE]',
    activeBg: 'bg-[#FAF0E1] border-[#C8AA88] ring-1 ring-[#172B24]',
    icon: '/images/vet-cat-clinica.png',
  },
  {
    id: 'dermato',
    label: 'Dermatologia e Exames',
    sub: '2 profissionais',
    bg: 'bg-[#FBE5D8] border-[#F2CEBA]',
    activeBg: 'bg-[#FBE5D8] border-[#D99B78] ring-1 ring-[#172B24]',
    icon: '/images/vet-cat-dermato.png',
  },
];

const VETS = [
  {
    id: 'valeria-martins',
    name: 'Dra. Valeria Martins',
    role: 'Médica veterinária',
    crmv: 'CRMV-SC 06102',
    specialty: 'Anestesiologia',
    specialtyGroup: 'anestesia',
    cities: ['Itajaí'],
    multiClinic: false,
    clinics: ['Adharas Hospital Veterinário Ltda · Itajaí'],
    instagram: '@valeriaanestesiovet',
    whatsapp: '5547991026102',
    bannerBg: 'bg-[#DFF0EC]',
    badgeBg: 'bg-[#DCF5E8] text-[#2E7D5B] border-[#B8E6CE]',
    watermark: 'seal',
    avatarVariant: 'valeria',
    bio: 'Especialista em anestesia inalatória, controle de dor perioperatória e monitoramento de pacientes críticos e idosos.',
    services: ['Anestesia inalatória', 'Bloqueios locorregionais', 'Monitoramento multiparamétrico'],
  },
  {
    id: 'lucas-almeida',
    name: 'Dr. Lucas Almeida',
    role: 'Médico veterinário',
    crmv: 'CRMV-SC 08415',
    specialty: 'Clínica Geral',
    specialtyGroup: 'clinica',
    cities: ['Itajaí', 'Balneário Camboriú'],
    multiClinic: true,
    clinics: [
      'Hospital Veterinário Universitário · Itajaí',
      'Clínica Costa Sul Pet · Balneário Camboriú',
    ],
    clinicSummary: 'Hospital Veterinário Universitário · Itajaí e Balneário Camboriú',
    instagram: '@dr.lucasvet',
    whatsapp: '5547998415000',
    bannerBg: 'bg-[#EFECE4]',
    badgeBg: 'bg-[#FAF0E1] text-[#8C5A2B] border-[#EBD9BE]',
    watermark: 'cross',
    avatarVariant: 'lucas',
    bio: 'Atendimento clínico preventivo, check-up de viagem, vacinação atualizada e emissão de atestados sanitários para cães e gatos.',
    services: ['Consultas e check-up', 'Atestado para viagens', 'Protocolo vacinal'],
  },
  {
    id: 'camila-rocha',
    name: 'Dra. Camila Rocha',
    role: 'Médica veterinária',
    crmv: 'CRMV-SC 05290',
    specialty: 'Dermatologia',
    specialtyGroup: 'dermato',
    cities: ['Itajaí'],
    multiClinic: false,
    clinics: ['Clínica Veterinária Patas e Cia · Itajaí'],
    instagram: '@dracamila.dermato',
    whatsapp: '5547995290000',
    bannerBg: 'bg-[#FBE5D8]',
    badgeBg: 'bg-[#FBE5D8] text-[#B84517] border-[#F2CEBA]',
    watermark: 'microscope',
    avatarVariant: 'camila',
    bio: 'Diagnóstico e tratamento de alergias, dermatites atópicas, otites recorrentes e exames citológicos rápidos no consultório.',
    services: ['Dermatologia clínica', 'Citologia de pele e ouvido', 'Controle de alergias'],
  },
  {
    id: 'rafael-mendes',
    name: 'Dr. Rafael Mendes',
    role: 'Médico veterinário',
    crmv: 'CRMV-SC 09124',
    specialty: 'Cirurgia',
    specialtyGroup: 'anestesia',
    cities: ['Itajaí', 'Florianópolis'],
    multiClinic: true,
    clinics: [
      'Hospital Vet Vida · Florianópolis',
      'Centro Cirúrgico Litoral · Itajaí',
    ],
    clinicSummary: 'Hospital Vet Vida · Florianópolis e Itajaí',
    instagram: '@drrafael.cirurgiavet',
    whatsapp: '5548999124000',
    bannerBg: 'bg-[#DFF0EC]',
    badgeBg: 'bg-[#DCF5E8] text-[#2E7D5B] border-[#B8E6CE]',
    watermark: 'seal',
    avatarVariant: 'rafael',
    bio: 'Cirurgia de tecidos moles e ortopedia de pequenos animais com acompanhamento pós-operatório em clínicas parceiras.',
    services: ['Cirurgia geral', 'Ortopedia veterinária', 'Pós-operatório assistido'],
  },
  {
    id: 'beatriz-nogueira',
    name: 'Dra. Beatriz Nogueira',
    role: 'Médica veterinária',
    crmv: 'CRMV-SC 07318',
    specialty: 'Clínica Geral',
    specialtyGroup: 'clinica',
    cities: ['Balneário Camboriú'],
    multiClinic: false,
    clinics: ['Espaço Pet Saúde · Balneário Camboriú'],
    instagram: '@drabeatriz.vet',
    whatsapp: '5547997318000',
    bannerBg: 'bg-[#EFECE4]',
    badgeBg: 'bg-[#FAF0E1] text-[#8C5A2B] border-[#EBD9BE]',
    watermark: 'cross',
    avatarVariant: 'beatriz',
    bio: 'Medicina felina e canina com manejo livre de estresse, foco em nutrição preventiva e cuidados com pets seniores.',
    services: ['Manejo Cat Friendly', 'Geriatria pet', 'Orientação nutricional'],
  },
  {
    id: 'henrique-costa',
    name: 'Dr. Henrique Costa',
    role: 'Médico veterinário',
    crmv: 'CRMV-SC 06841',
    specialty: 'Exames e Imagem',
    specialtyGroup: 'dermato',
    cities: ['Florianópolis', 'Itajaí'],
    multiClinic: true,
    clinics: [
      'Clínica Barra Vet · Florianópolis',
      'Adharas Hospital Veterinário Ltda · Itajaí',
    ],
    clinicSummary: 'Clínica Barra Vet · Florianópolis e Itajaí',
    instagram: '@drhenrique.imagem',
    whatsapp: '5548996841000',
    bannerBg: 'bg-[#FBE5D8]',
    badgeBg: 'bg-[#FBE5D8] text-[#B84517] border-[#F2CEBA]',
    watermark: 'microscope',
    avatarVariant: 'henrique',
    bio: 'Ultrassonografia abdominal volante, ecocardiograma e laudos rápidos integrados diretamente com a equipe da clínica.',
    services: ['Ultrassonografia volante', 'Ecocardiograma', 'Laudo no mesmo dia'],
  },
];

function SpecialtyCardIcon({ type }) {
  if (type === 'all') {
    return (
      <img
        src="/images/vitrine-cat-all.png"
        alt=""
        className="w-11 h-11 object-contain drop-shadow-xs"
        loading="lazy"
      />
    );
  }
  if (type === 'anestesia') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
        <path
          d="M14 10V20C14 25.5 18.5 30 24 30C29.5 30 34 25.5 34 20V10"
          stroke="#1F5B4F"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M12 10H16M32 10H36" stroke="#1F5B4F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 30V35C24 38.5 27 41 30.5 41C34 41 36.5 38.5 36.5 35V29" stroke="#1F5B4F" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="36.5" cy="26" r="4" fill="#7AC7B3" stroke="#1F5B4F" strokeWidth="2.2" />
        <path d="M22 18H26M24 16V20" stroke="#D9531E" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'clinica') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
        <ellipse cx="21" cy="24" rx="11" ry="10" fill="#E9A85B" stroke="#5B341D" strokeWidth="2" />
        <path d="M11 19C8 20 7.5 25 10.5 27" stroke="#5B341D" strokeWidth="2" strokeLinecap="round" fill="#C97E39" />
        <path d="M31 19C34 20 34.5 25 31.5 27" stroke="#5B341D" strokeWidth="2" strokeLinecap="round" fill="#C97E39" />
        <circle cx="17.5" cy="22.5" r="1.5" fill="#4A2B18" />
        <circle cx="24.5" cy="22.5" r="1.5" fill="#4A2B18" />
        <ellipse cx="21" cy="26" rx="2.2" ry="1.5" fill="#4A2B18" />
        <path
          d="M34 25L41 28V33.5C41 37.5 38 40.5 34 42C30 40.5 27 37.5 27 33.5V28L34 25Z"
          fill="#DCF5E8"
          stroke="#1F5B4F"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M32 33.5H36M34 31.5V35.5" stroke="#1F5B4F" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
      <path d="M15 39H35" stroke="#7A3519" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M25 39V33" stroke="#7A3519" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M19 33H31" stroke="#7A3519" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="20" y="12" width="7" height="15" rx="2" transform="rotate(-18 20 12)" fill="#F4B297" stroke="#7A3519" strokeWidth="2" />
      <path d="M27 21C32 22 34 27 31 33" stroke="#7A3519" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="14" cy="17" r="2" fill="#D9531E" />
      <circle cx="11" cy="13" r="1.3" fill="#D9531E" />
      <circle cx="16" cy="11.5" r="1.3" fill="#D9531E" />
    </svg>
  );
}

function BannerWatermark({ type }) {
  if (type === 'seal') {
    return (
      <svg viewBox="0 0 80 80" className="w-24 h-24 opacity-20" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="34" stroke="#172B24" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="40" cy="40" r="25" stroke="#172B24" strokeWidth="1.5" />
        <path d="M32 48V38C32 34 35 31 40 31C45 31 48 34 48 38V48" stroke="#172B24" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="35" cy="36" r="2" fill="#172B24" />
        <circle cx="45" cy="36" r="2" fill="#172B24" />
      </svg>
    );
  }
  if (type === 'cross') {
    return (
      <svg viewBox="0 0 80 80" className="w-24 h-24 opacity-20" fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="32" stroke="#8C735B" strokeWidth="2" />
        <path d="M34 22H46V34H58V46H46V58H34V46H22V34H34V22Z" stroke="#8C735B" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="w-24 h-24 opacity-20" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="32" stroke="#B84517" strokeWidth="2" />
      <path d="M26 54H54M40 54V45M33 45H47" stroke="#B84517" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="34" y="21" width="9" height="19" rx="2.5" transform="rotate(-18 34 21)" stroke="#B84517" strokeWidth="2.2" />
    </svg>
  );
}

function VetAvatar({ variant }) {
  const palettes = {
    valeria: { bg: '#F2E7D8', hair: '#5A3A28', skin: '#EBC2A6', scrub: '#D63876', female: true },
    lucas: { bg: '#DCE5EC', hair: '#3B2B22', skin: '#E7BFA3', scrub: '#1F3A52', female: false },
    camila: { bg: '#E6ECEA', hair: '#4A3528', skin: '#F0CBB0', scrub: '#1D7A72', female: true },
    rafael: { bg: '#E2EBE5', hair: '#2D2724', skin: '#D9A98A', scrub: '#244A3D', female: false },
    beatriz: { bg: '#F5E8DC', hair: '#7A4C2C', skin: '#F1CBB2', scrub: '#C85A32', female: true },
    henrique: { bg: '#E5E8EE', hair: '#3A3A40', skin: '#E3B89A', scrub: '#2D4B5A', female: false },
  };
  const p = palettes[variant] || palettes.lucas;

  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="80" height="80" fill={p.bg} />
      {/* Shoulders / Scrub */}
      <path d="M14 82C14 63 24 54 40 54C56 54 66 63 66 82Z" fill={p.scrub} />
      {/* Collar V-neck */}
      <path d="M33 54L40 64L47 54" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      {/* Stethoscope */}
      <path d="M29 56C29 66 34 70 40 70C46 70 51 66 51 56" stroke="#172B24" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="40" cy="72" r="3" fill="#FFFFFF" stroke="#172B24" strokeWidth="1.8" />
      {/* Hair back for female */}
      {p.female && <ellipse cx="40" cy="36" rx="17" ry="18" fill={p.hair} />}
      {/* Neck */}
      <rect x="35" y="45" width="10" height="11" rx="4" fill={p.skin} />
      {/* Head */}
      <ellipse cx="40" cy="34" rx="13" ry="15" fill={p.skin} />
      {/* Hair top */}
      <path
        d={
          p.female
            ? 'M26 32C26 21 32 17 40 17C48 17 54 21 54 32C50 26 45 24 40 24C35 24 30 26 26 32Z'
            : 'M27 30C27 20 33 17 40 17C47 17 53 20 53 30C49 25 45 23 40 23C35 23 31 25 27 30Z'
        }
        fill={p.hair}
      />
      {/* Eyes & Smile */}
      <circle cx="35.5" cy="34" r="1.4" fill="#2B2420" />
      <circle cx="44.5" cy="34" r="1.4" fill="#2B2420" />
      <path d="M36.5 40.5C38.5 42.5 41.5 42.5 43.5 40.5" stroke="#8C4E3A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function VetsPage({ onBackToExplore, onOpenPlans }) {
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [selectedVet, setSelectedVet] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileSubmitted, setProfileSubmitted] = useState(false);

  const filteredVets = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = VETS.filter((vet) => {
      if (specialtyFilter !== 'all' && vet.specialtyGroup !== specialtyFilter) return false;
      if (cityFilter !== 'all' && !vet.cities.includes(cityFilter)) return false;
      if (q) {
        const hay = `${vet.name} ${vet.specialty} ${vet.crmv} ${vet.clinics.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'clinics') {
      list = [...list].sort((a, b) => b.clinics.length - a.clinics.length);
    }
    return list;
  }, [search, cityFilter, specialtyFilter, sortBy]);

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
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="max-w-[600px]">
              <h1 className="font-heading text-[34px] md:text-[42px] font-bold text-[#172B24] tracking-[-0.02em] leading-[1.05]">
                Médicos Veterinários
              </h1>
              <p className="text-[15px] md:text-[16px] text-[#4B5550] mt-2 leading-relaxed">
                Profissionais que atendem em várias clínicas. Veja especialidades, locais e chame direto.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCF5E8] border border-[#B8E6CE] text-[12px] font-semibold text-[#2E7D5B]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  CRMV verificado
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF0E1] border border-[#EBD9BE] text-[12px] font-semibold text-[#172B24]">
                  <Building2 className="w-3.5 h-3.5 text-[#D9531E]" />
                  Atendimento em clínicas parceiras
                </span>
              </div>
            </div>

            {/* Right CTA Cluster */}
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

          {/* Vet Callout Banner */}
          <div className="mt-6 rounded-[12px] bg-[#E6F2EB] border border-[#B8E6CE] p-5 md:p-6">
            <h2 className="font-heading text-[18px] font-bold text-[#172B24]">
              Você é médico(a) veterinário(a)?
            </h2>
            <p className="text-[14px] text-[#4B5550] mt-1.5 max-w-[740px] leading-relaxed">
              Divulgue suas especialidades e as clínicas onde você atende por R$ 29,00 por mês, com nota fiscal. Convide as clínicas para o PetPodeIr e adicione-as ao seu perfil.
            </p>
            <button
              type="button"
              onClick={() => {
                setProfileSubmitted(false);
                setProfileModalOpen(true);
              }}
              className="mt-4 h-10 px-5 rounded-[8px] bg-[#172B24] text-[#FFFFFF] text-[13px] font-semibold inline-flex items-center gap-2 hover:bg-[#1F6E4A] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <Stethoscope className="w-4 h-4" />
              Entrar para criar meu perfil
            </button>
          </div>
        </RevealOnScroll>

        {/* Search & Filter Bar */}
        <RevealOnScroll delay={40} className="mt-6">
          <div className="rounded-[10px] bg-[#FFFFFF] border border-[#E5E0D6] p-2.5 flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#66706B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por nome, especialidade ou clínica..."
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

            {/* City Select */}
            <div className="w-full lg:w-[190px] shrink-0">
              <AnimatedSelect
                value={cityFilter}
                onChange={setCityFilter}
                ariaLabel="Filtrar por cidade"
                options={[
                  { value: 'all', label: 'Todas as cidades' },
                  { value: 'Itajaí', label: 'Itajaí' },
                  { value: 'Balneário Camboriú', label: 'Balneário Camboriú' },
                  { value: 'Florianópolis', label: 'Florianópolis' },
                ]}
              />
            </div>

            {/* Sort Select */}
            <div className="w-full lg:w-[195px] shrink-0">
              <AnimatedSelect
                value={sortBy}
                onChange={setSortBy}
                ariaLabel="Ordenar profissionais"
                options={[
                  { value: 'relevance', label: 'Ordenar: Relevância' },
                  { value: 'name', label: 'Nome (A–Z)' },
                  { value: 'clinics', label: 'Mais clínicas' },
                ]}
              />
            </div>
          </div>
        </RevealOnScroll>

        {/* 4 Illustrated Specialty Filter Cards */}
        <RevealOnScroll delay={70} className="mt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {SPECIALTY_CARDS.map((card) => {
              const isSelected = specialtyFilter === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSpecialtyFilter(card.id)}
                  className={`group rounded-[12px] border p-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:scale-[0.98] cursor-pointer flex items-center gap-3.5 ${
                    isSelected ? card.activeBg : card.bg
                  }`}
                >
                  <div className="w-14 h-14 flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-115 group-hover:-rotate-6">
                    <img
                      src={card.icon}
                      alt=""
                      className={`w-full h-full object-contain scale-110 drop-shadow-xs transition-transform duration-300 ${
                        isSelected ? 'scale-115' : ''
                      }`}
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[14px] font-bold leading-snug ${
                        isSelected && card.id === 'all' ? 'text-[#FFFFFF]' : 'text-[#172B24]'
                      }`}
                    >
                      {card.label}
                    </p>
                    <p
                      className={`text-[12px] mt-0.5 ${
                        isSelected && card.id === 'all' ? 'text-[#E5E0D6]' : 'text-[#66706B]'
                      }`}
                    >
                      {card.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Vets Grid */}
        <RevealOnScroll delay={100} className="mt-7">
          {filteredVets.length === 0 ? (
            <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] p-10 text-center">
              <p className="font-heading text-[20px] font-bold text-[#172B24]">
                Nenhum profissional encontrado
              </p>
              <p className="text-[14px] text-[#66706B] mt-1">
                Tente remover alguns filtros ou buscar por outra cidade ou especialidade.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCityFilter('all');
                  setSpecialtyFilter('all');
                }}
                className="mt-4 h-9 px-4 rounded-[8px] bg-[#172B24] text-[#FFFFFF] text-[13px] font-semibold cursor-pointer"
              >
                Ver todos os profissionais
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {filteredVets.map((vet) => (
                <article
                  key={vet.id}
                  onClick={() => setSelectedVet(vet)}
                  className="group rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] overflow-hidden flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D1C9BC] hover:shadow-md cursor-pointer"
                >
                  <div>
                    {/* Pastel Top Banner with Watermark */}
                    <div className={`relative h-[92px] ${vet.bannerBg} overflow-hidden`}>
                      <div className="absolute -right-2 -top-2 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6">
                        <BannerWatermark type={vet.watermark} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="px-5 pb-4">
                      {/* Overlapping Circular Portrait */}
                      <div className="-mt-11 mb-3 w-[74px] h-[74px] rounded-full border-[3px] border-[#FFFFFF] shadow-sm overflow-hidden transition-transform duration-300 ease-out group-hover:scale-105 bg-[#F3EFE7] relative z-10">
                        <VetAvatar variant={vet.avatarVariant} />
                      </div>

                      <h2 className="font-heading text-[19px] font-bold text-[#172B24] leading-snug group-hover:text-[#D9531E] transition-colors">
                        {vet.name}
                      </h2>
                      <p className="text-[12px] text-[#66706B] mt-0.5">
                        {vet.role} · {vet.crmv}
                      </p>

                      {/* Specialty Badge */}
                      <div className="mt-2.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${vet.badgeBg}`}
                        >
                          {vet.specialty}
                        </span>
                      </div>

                      {/* Where they work */}
                      <div className="mt-4 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6]/80 p-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#66706B] inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          Onde atende
                        </p>
                        <p className="text-[13px] font-medium text-[#172B24] mt-1 leading-snug">
                          {vet.clinicSummary || vet.clinics[0]}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div
                    className="px-5 pb-5 pt-1 flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={`https://instagram.com/${vet.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-9 px-2.5 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] text-[#172B24] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 hover:border-[#172B24] transition-colors truncate"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 text-[#66706B] shrink-0" />
                      <span className="truncate">{vet.instagram}</span>
                    </a>
                    <a
                      href={`https://wa.me/${vet.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-3.5 rounded-[8px] bg-[#1F6E4A] text-[#FFFFFF] text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#18583B] transition-all hover:-translate-y-0.5 shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </RevealOnScroll>
      </div>

      {/* Vet Detail Modal */}
      {selectedVet && (
        <div
          className="fixed inset-0 z-50 bg-[#172B24]/50 backdrop-blur-[2px] flex items-center justify-center p-4 animate-modal-backdrop"
          onClick={() => setSelectedVet(null)}
        >
          <div
            className="w-full max-w-[500px] rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] overflow-hidden shadow-xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative h-24 ${selectedVet.bannerBg} flex justify-end p-3`}>
              <button
                type="button"
                onClick={() => setSelectedVet(null)}
                aria-label="Fechar perfil"
                className="w-8 h-8 rounded-[8px] bg-[#FFFFFF]/90 border border-[#E5E0D6] flex items-center justify-center text-[#172B24] hover:bg-[#FFFFFF] cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 pb-6">
              <div className="-mt-11 mb-3 w-20 h-20 rounded-full border-4 border-[#FFFFFF] shadow-sm overflow-hidden bg-[#F3EFE7] relative z-10">
                <VetAvatar variant={selectedVet.avatarVariant} />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-[22px] font-bold text-[#172B24]">
                  {selectedVet.name}
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCF5E8] text-[11px] font-semibold text-[#2E7D5B]">
                  <ShieldCheck className="w-3 h-3" />
                  CRMV verificado
                </span>
              </div>
              <p className="text-[13px] text-[#66706B] mt-0.5">
                {selectedVet.role} · {selectedVet.crmv} · {selectedVet.specialty}
              </p>

              <p className="text-[14px] text-[#4B5550] mt-3 leading-relaxed">
                {selectedVet.bio}
              </p>

              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#66706B] mb-2">
                  Principais atendimentos
                </p>
                <ul className="space-y-1.5">
                  {selectedVet.services.map((srv) => (
                    <li key={srv} className="flex items-center gap-2 text-[13px] text-[#172B24]">
                      <Check className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                      {srv}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#66706B] mb-1.5 inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Clínicas parceiras onde atende
                </p>
                <ul className="space-y-1 text-[13px] font-medium text-[#172B24]">
                  {selectedVet.clinics.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={`https://instagram.com/${selectedVet.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-10 rounded-[8px] border border-[#E5E0D6] bg-[#FFFFFF] text-[#172B24] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 hover:border-[#172B24] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#66706B]" />
                  {selectedVet.instagram}
                </a>
                <a
                  href={`https://wa.me/${selectedVet.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-10 rounded-[8px] bg-[#1F6E4A] text-[#FFFFFF] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#18583B] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Vet Profile Modal */}
      {profileModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#172B24]/50 backdrop-blur-[2px] flex items-center justify-center p-4 animate-modal-backdrop"
          onClick={() => setProfileModalOpen(false)}
        >
          <div
            className="w-full max-w-[440px] rounded-[12px] bg-[#FFFFFF] border border-[#E5E0D6] p-6 shadow-xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-heading text-[20px] font-bold text-[#172B24]">
                Criar perfil veterinário
              </h3>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                aria-label="Fechar"
                className="w-8 h-8 rounded-[8px] border border-[#E5E0D6] flex items-center justify-center text-[#4B5550] hover:bg-[#F3EFE7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {profileSubmitted ? (
              <div className="py-4 text-center">
                <div className="w-11 h-11 rounded-full bg-[#DCF5E8] text-[#2E7D5B] flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-5 h-5" />
                </div>
                <p className="font-bold text-[15px] text-[#172B24]">Cadastro enviado!</p>
                <p className="text-[13px] text-[#66706B] mt-1">
                  Nossa equipe vai conferir seu CRMV antes de publicar seu perfil na busca.
                </p>
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(false)}
                  className="mt-4 h-9 px-5 rounded-[8px] bg-[#172B24] text-[#FFFFFF] text-[13px] font-semibold cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setProfileSubmitted(true);
                }}
                className="space-y-3"
              >
                <p className="text-[13px] text-[#66706B]">
                  Plano Médico Veterinário — <strong className="text-[#172B24]">R$ 29/mês</strong> com nota fiscal automática.
                </p>
                <div>
                  <label className="block text-[12px] font-semibold text-[#172B24] mb-1">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Dra. Ana Paula Silva"
                    className="w-full h-10 px-3 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] text-[14px] text-[#172B24]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#172B24] mb-1">
                      CRMV
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="CRMV-SC 00000"
                      className="w-full h-10 px-3 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] text-[14px] text-[#172B24]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#172B24] mb-1">
                      Especialidade
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Dermatologia"
                      className="w-full h-10 px-3 rounded-[8px] bg-[#FAF7F2] border border-[#E5E0D6] text-[14px] text-[#172B24]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full h-10 rounded-[8px] bg-[#D9531E] text-[#FFFFFF] text-[14px] font-semibold hover:bg-[#BF4616] transition-colors cursor-pointer mt-2"
                >
                  Solicitar verificação de CRMV
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
