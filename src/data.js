export const LEAGUES = [
  { id: 'all',      name: 'Todas', count: 24 },
  { id: 'pt',       name: 'Primeira Liga', country: 'PT', count: 8 },
  { id: 'es',       name: 'La Liga', country: 'ES', count: 4 },
  { id: 'en',       name: 'Premier League', country: 'EN', count: 4 },
  { id: 'it',       name: 'Serie A', country: 'IT', count: 3 },
  { id: 'de',       name: 'Bundesliga', country: 'DE', count: 2 },
  { id: 'fr',       name: 'Ligue 1', country: 'FR', count: 2 },
  { id: 'sel',      name: 'Seleções', country: '★', count: 1 },
];

export const PRODUCTS = [
  { id: 'lis-rb', name: 'Lisboa FC', city: 'Lisboa', league: 'pt', season: '25/26', tag: 'NOVA',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#16a34a', secondary: '#ffffff', stripe: 'solid', detail: '#facc15', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#0a0a0a', secondary: '#16a34a', stripe: 'solid', detail: '#facc15', shorts: '#0a0a0a' },
      { id: 'alt',  label: 'Alternativa', primary: '#facc15', secondary: '#0a0a0a', stripe: 'solid', detail: '#16a34a', shorts: '#0a0a0a' },
    ] },
  { id: 'pt-az', name: 'Atlético do Porto', city: 'Porto', league: 'pt', season: '25/26', tag: 'TOP VENDA',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#1e40af', secondary: '#ffffff', stripe: 'vertical', detail: '#dc2626', shorts: '#1e40af' },
      { id: 'fora', label: 'Fora',        primary: '#f5f5f4', secondary: '#1e40af', stripe: 'solid', detail: '#dc2626', shorts: '#f5f5f4' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#1e40af', stripe: 'solid', detail: '#dc2626', shorts: '#0c0a09' },
    ] },
  { id: 'br-vg', name: 'Estrela de Braga', city: 'Braga', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#b91c1c', secondary: '#ffffff', stripe: 'solid', detail: '#0a0a0a', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#ffffff', secondary: '#b91c1c', stripe: 'solid', detail: '#0a0a0a', shorts: '#b91c1c' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#b91c1c', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
    ] },
  { id: 'pt-vt', name: 'Vitória de Setúbal', city: 'Setúbal', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#15803d', secondary: '#ffffff', stripe: 'vertical', detail: '#facc15', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#15803d', stripe: 'solid', detail: '#facc15', shorts: '#15803d' },
      { id: 'alt',  label: 'Alternativa', primary: '#000000', secondary: '#15803d', stripe: 'solid', detail: '#facc15', shorts: '#000000' },
    ] },
  { id: 'mad-rb', name: 'Castelhanos', city: 'Madrid', league: 'es', season: '25/26', tag: 'TOP VENDA',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#fafafa', secondary: '#1e40af', stripe: 'solid', detail: '#facc15', shorts: '#1e40af' },
      { id: 'fora', label: 'Fora',        primary: '#7e22ce', secondary: '#fbbf24', stripe: 'solid', detail: '#fafafa', shorts: '#7e22ce' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#fbbf24', stripe: 'solid', detail: '#7e22ce', shorts: '#0c0a09' },
    ] },
  { id: 'cat-bz', name: 'Catalães', city: 'Barcelona', league: 'es', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#1e3a8a', secondary: '#b91c1c', stripe: 'vertical', detail: '#fbbf24', shorts: '#1e3a8a' },
      { id: 'fora', label: 'Fora',        primary: '#fbbf24', secondary: '#1e3a8a', stripe: 'solid', detail: '#b91c1c', shorts: '#1e3a8a' },
      { id: 'alt',  label: 'Alternativa', primary: '#000000', secondary: '#fbbf24', stripe: 'solid', detail: '#b91c1c', shorts: '#000000' },
    ] },
  { id: 'and-rj', name: 'Andaluzes', city: 'Sevilha', league: 'es', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#dc2626', secondary: '#ffffff', stripe: 'solid', detail: '#0c0a09', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#ffffff', secondary: '#dc2626', stripe: 'solid', detail: '#0c0a09', shorts: '#dc2626' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#dc2626', stripe: 'solid', detail: '#ffffff', shorts: '#0c0a09' },
    ] },
  { id: 'lon-vm', name: 'Vermelhos de Londres', city: 'Londres', league: 'en', season: '25/26', tag: 'NOVA',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#b91c1c', secondary: '#ffffff', stripe: 'solid', detail: '#fbbf24', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#fef3c7', secondary: '#1e3a8a', stripe: 'solid', detail: '#b91c1c', shorts: '#1e3a8a' },
      { id: 'alt',  label: 'Alternativa', primary: '#1e3a8a', secondary: '#b91c1c', stripe: 'solid', detail: '#ffffff', shorts: '#1e3a8a' },
    ] },
  { id: 'man-az', name: 'Operários do Norte', city: 'Manchester', league: 'en', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#0ea5e9', secondary: '#ffffff', stripe: 'solid', detail: '#1e3a8a', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#0ea5e9', stripe: 'solid', detail: '#1e3a8a', shorts: '#fafafa' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#0ea5e9', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
    ] },
  { id: 'liv-vm', name: 'Vermelhos de Mersey', city: 'Liverpool', league: 'en', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#7f1d1d', secondary: '#ffffff', stripe: 'solid', detail: '#fbbf24', shorts: '#7f1d1d' },
      { id: 'fora', label: 'Fora',        primary: '#fef9c3', secondary: '#7f1d1d', stripe: 'solid', detail: '#0c0a09', shorts: '#7f1d1d' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#7f1d1d', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
    ] },
  { id: 'lon-ch', name: 'Azuis do Tâmisa', city: 'Londres', league: 'en', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#1d4ed8', secondary: '#ffffff', stripe: 'solid', detail: '#fbbf24', shorts: '#1d4ed8' },
      { id: 'fora', label: 'Fora',        primary: '#fef3c7', secondary: '#1d4ed8', stripe: 'solid', detail: '#000000', shorts: '#1d4ed8' },
      { id: 'alt',  label: 'Alternativa', primary: '#000000', secondary: '#1d4ed8', stripe: 'solid', detail: '#fbbf24', shorts: '#000000' },
    ] },
  { id: 'tur-pt', name: 'Velha Senhora', city: 'Turim', league: 'it', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#0c0a09', secondary: '#ffffff', stripe: 'vertical', detail: '#fbbf24', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#0c0a09', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
      { id: 'alt',  label: 'Alternativa', primary: '#7e22ce', secondary: '#fbbf24', stripe: 'solid', detail: '#0c0a09', shorts: '#7e22ce' },
    ] },
  { id: 'mil-rs', name: 'Rossoneri', city: 'Milão', league: 'it', season: '25/26', tag: 'NOVA',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#b91c1c', secondary: '#0c0a09', stripe: 'vertical', detail: '#ffffff', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#ffffff', secondary: '#0c0a09', stripe: 'solid', detail: '#b91c1c', shorts: '#0c0a09' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#b91c1c', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
    ] },
  { id: 'mil-az', name: 'Nerazzurri', city: 'Milão', league: 'it', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#1e3a8a', secondary: '#0c0a09', stripe: 'vertical', detail: '#fbbf24', shorts: '#0c0a09' },
      { id: 'fora', label: 'Fora',        primary: '#ffffff', secondary: '#1e3a8a', stripe: 'solid', detail: '#0c0a09', shorts: '#1e3a8a' },
      { id: 'alt',  label: 'Alternativa', primary: '#fbbf24', secondary: '#1e3a8a', stripe: 'solid', detail: '#0c0a09', shorts: '#1e3a8a' },
    ] },
  { id: 'mun-rj', name: 'Bávaros', city: 'Munique', league: 'de', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#b91c1c', secondary: '#ffffff', stripe: 'solid', detail: '#1d4ed8', shorts: '#ffffff' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#b91c1c', stripe: 'solid', detail: '#1d4ed8', shorts: '#b91c1c' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#b91c1c', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
    ] },
  { id: 'dor-am', name: 'Amarelos do Ruhr', city: 'Dortmund', league: 'de', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#fbbf24', secondary: '#0c0a09', stripe: 'solid', detail: '#ffffff', shorts: '#0c0a09' },
      { id: 'fora', label: 'Fora',        primary: '#0c0a09', secondary: '#fbbf24', stripe: 'solid', detail: '#ffffff', shorts: '#0c0a09' },
      { id: 'alt',  label: 'Alternativa', primary: '#fafafa', secondary: '#fbbf24', stripe: 'solid', detail: '#0c0a09', shorts: '#fbbf24' },
    ] },
  { id: 'par-az', name: 'Capital do Sena', city: 'Paris', league: 'fr', season: '25/26', tag: 'TOP VENDA',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#1e3a8a', secondary: '#b91c1c', stripe: 'central', detail: '#ffffff', shorts: '#1e3a8a' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#1e3a8a', stripe: 'solid', detail: '#b91c1c', shorts: '#fafafa' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#1e3a8a', stripe: 'solid', detail: '#b91c1c', shorts: '#0c0a09' },
    ] },
  { id: 'mar-vd', name: 'Verde-Marselha', city: 'Marselha', league: 'fr', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#fafafa', secondary: '#0ea5e9', stripe: 'solid', detail: '#1e3a8a', shorts: '#fafafa' },
      { id: 'fora', label: 'Fora',        primary: '#0c0a09', secondary: '#0ea5e9', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
      { id: 'alt',  label: 'Alternativa', primary: '#0ea5e9', secondary: '#fafafa', stripe: 'solid', detail: '#fbbf24', shorts: '#0ea5e9' },
    ] },
  { id: 'pt-sel', name: 'Seleção das Quinas', city: 'Portugal', league: 'sel', season: '25/26', tag: 'OFICIAL',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#7f1d1d', secondary: '#15803d', stripe: 'solid', detail: '#fbbf24', shorts: '#7f1d1d' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#7f1d1d', stripe: 'solid', detail: '#15803d', shorts: '#7f1d1d' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#fbbf24', stripe: 'solid', detail: '#15803d', shorts: '#0c0a09' },
    ] },
  { id: 'pt-sp', name: 'Sporting Pateiro', city: 'Lisboa', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#15803d', secondary: '#ffffff', stripe: 'horizontal', detail: '#0c0a09', shorts: '#0c0a09' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#15803d', stripe: 'solid', detail: '#0c0a09', shorts: '#fafafa' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#15803d', stripe: 'solid', detail: '#fbbf24', shorts: '#0c0a09' },
    ] },
  { id: 'pt-bf', name: 'Boavista do Norte', city: 'Porto', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#0c0a09', secondary: '#ffffff', stripe: 'check', detail: '#dc2626', shorts: '#0c0a09' },
      { id: 'fora', label: 'Fora',        primary: '#ffffff', secondary: '#0c0a09', stripe: 'solid', detail: '#dc2626', shorts: '#0c0a09' },
      { id: 'alt',  label: 'Alternativa', primary: '#dc2626', secondary: '#0c0a09', stripe: 'solid', detail: '#ffffff', shorts: '#0c0a09' },
    ] },
  { id: 'pt-mar', name: 'Marítimo Atlântico', city: 'Funchal', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#15803d', secondary: '#dc2626', stripe: 'vertical', detail: '#ffffff', shorts: '#15803d' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#15803d', stripe: 'solid', detail: '#dc2626', shorts: '#fafafa' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#dc2626', stripe: 'solid', detail: '#15803d', shorts: '#0c0a09' },
    ] },
  { id: 'pt-fa', name: 'Farense do Algarve', city: 'Faro', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#0c0a09', secondary: '#fafafa', stripe: 'horizontal', detail: '#dc2626', shorts: '#0c0a09' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#0c0a09', stripe: 'solid', detail: '#dc2626', shorts: '#fafafa' },
      { id: 'alt',  label: 'Alternativa', primary: '#dc2626', secondary: '#0c0a09', stripe: 'solid', detail: '#fafafa', shorts: '#dc2626' },
    ] },
  { id: 'pt-fc', name: 'Famalicão', city: 'Famalicão', league: 'pt', season: '25/26',
    versions: [
      { id: 'casa', label: 'Casa',        primary: '#1e3a8a', secondary: '#fafafa', stripe: 'horizontal', detail: '#dc2626', shorts: '#1e3a8a' },
      { id: 'fora', label: 'Fora',        primary: '#fafafa', secondary: '#1e3a8a', stripe: 'solid', detail: '#dc2626', shorts: '#1e3a8a' },
      { id: 'alt',  label: 'Alternativa', primary: '#0c0a09', secondary: '#1e3a8a', stripe: 'solid', detail: '#dc2626', shorts: '#0c0a09' },
    ] },
];

export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
export const SEASONS = ['25/26', '24/25', '23/24', 'Retro'];
