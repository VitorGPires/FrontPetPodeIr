const ICON_ASSETS = {
  all: '/images/cat-all.png',
  hospedagem: '/images/cat-hospedagem.png',
  restaurante: '/images/cat-restaurante.png',
  praia: '/images/cat-praia.png',
  passeios: '/images/cat-passeios.png',
  'onde-deixar': '/images/cat-onde-deixar.png',
  veterinaria: '/images/cat-veterinaria.png',
};

export function CategoryIcon({ id, active = false }) {
  const src = ICON_ASSETS[id];
  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`w-20 h-16 object-contain select-none transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:scale-110 ${
        active ? 'scale-105' : ''
      }`}
    />
  );
}
