import { useState, useEffect, useMemo, useRef } from 'react';
import Jersey from './Jersey.jsx';
import { LEAGUES, PRODUCTS, SIZES, SEASONS } from './data.js';

const Icon = ({ name, size = 18 }) => {
  const icons = {
    cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.5 11.5a2 2 0 0 0 2 1.5h7a2 2 0 0 0 2-1.5L21 7H6"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6 18 18M18 6 6 18"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
    minus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14"/></svg>,
    truck: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6H1v12h2"/><path d="M14 8h4l3 3v7h-2"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M6 12h12M10 18h4"/></svg>,
  };
  return icons[name] || null;
};

const useToast = () => {
  const [msg, setMsg] = useState(null);
  const show = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(null), 2400);
  };
  const Toast = () => msg ? <div className="toast show"><Icon name="star" size={14} /> {msg}</div> : null;
  return { show, Toast };
};

const Header = ({ cartCount, onCartClick, onMenuClick }) => (
  <header className="site">
    <div className="container">
      <div className="header-row">
        <div className="brand">
          <div className="brand-mark"></div>
          <div className="brand-text">
            <div className="a">OFICINA <em>DA</em> CAMISOLA</div>
            <div className="b">EST. 2024 — PORTUGAL</div>
          </div>
        </div>
        <nav className="primary">
          <button className="active">Loja</button>
          <button>Personalizar</button>
          <button>Retro</button>
          <button>Seleções</button>
          <button>Sobre</button>
          <button>Contacto</button>
        </nav>
        <div className="header-actions">
          <button className="icon-btn desktop-only" title="Pesquisar"><Icon name="search" /></button>
          <button className="icon-btn desktop-only" title="Conta"><Icon name="user" /></button>
          <button className="icon-btn desktop-only" title="Favoritos"><Icon name="heart" /></button>
          <button className="icon-btn" title="Carrinho" onClick={onCartClick}>
            <Icon name="cart" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button className="icon-btn mobile-only" title="Menu" onClick={onMenuClick}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </div>
  </header>
);

const MobileMenu = ({ open, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = ['Loja', 'Personalizar', 'Retro', 'Seleções', 'Sobre', 'Contacto'];
  return (
    <>
      <div className={`mob-overlay ${open ? 'open' : ''}`} onClick={onClose}></div>
      <aside className={`mob-drawer ${open ? 'open' : ''}`}>
        <div className="mob-head">
          <div className="brand">
            <div className="brand-mark"></div>
            <div className="brand-text">
              <div className="a">OFICINA <em>DA</em> CAMISOLA</div>
              <div className="b">EST. 2024</div>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="close" size={16} /></button>
        </div>
        <nav className="mob-nav">
          {links.map((l, i) => (
            <button key={l} className={i === 0 ? 'active' : ''} onClick={onClose}>
              {l}
              <Icon name="arrow" size={16} />
            </button>
          ))}
        </nav>
        <div className="mob-extras">
          <button><Icon name="search" size={16} /> Pesquisar</button>
          <button><Icon name="user" size={16} /> A minha conta</button>
          <button><Icon name="heart" size={16} /> Favoritos</button>
        </div>
        <div className="mob-foot">
          <div className="mob-foot-tag">A TUA <em>CAMISOLA,</em> A TUA HISTÓRIA.</div>
          <div className="mob-foot-meta">FEITO EM PORTUGAL · COM AMOR PELO FUTEBOL</div>
        </div>
      </aside>
    </>
  );
};

const Topbar = () => {
  const items = [
    'ENVIO GRÁTIS A PARTIR DE 50€',
    'PERSONALIZAÇÃO +2€ — NOME E NÚMERO',
    'NOVA ÉPOCA 25/26 JÁ DISPONÍVEL',
    'ENTREGA EM 24H NO CONTINENTE',
    'CAMISOLAS DE TODO O MUNDO',
    'PORTES GRÁTIS ACIMA DE 50€',
    'PERSONALIZAMOS ENQUANTO ESPERAS',
    'ÉPOCA 25/26 EM STOCK',
  ];
  return (
    <div className="topbar">
      <div className="ticker">
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t} <span className="dot"></span></span>
        ))}
      </div>
    </div>
  );
};

const Hero = ({ onShopClick }) => {
  const featured = PRODUCTS.find(p => p.id === 'pt-sel');
  const version = featured.versions[0];
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div>
              <div className="hero-eyebrow">Época 25 / 26 — Coleção oficial</div>
              <h1>
                A TUA<br />
                CAMISOLA,<br />
                <em>A TUA</em> <span className="stitch">HISTÓRIA.</span>
              </h1>
              <p className="hero-sub">
                Mais de 500 camisolas dos clubes de todo o mundo. Personalizamos com o teu nome e número enquanto esperas — porque cada adepto merece a sua.
              </p>
              <div className="hero-cta-row">
                <button className="btn-primary" onClick={onShopClick}>
                  Ver catálogo <Icon name="arrow" size={16} />
                </button>
                <button className="btn-ghost">Personalizar</button>
              </div>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><div className="num">500+</div><div className="lbl">Camisolas em stock</div></div>
              <div className="hero-stat"><div className="num">24h</div><div className="lbl">Entrega no continente</div></div>
              <div className="hero-stat"><div className="num">+2€</div><div className="lbl">Nome e número</div></div>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-spotlight"></div>
            <div className="hero-watermark">07</div>
            <div className="hero-vtext">RONALDO · CR7 · SELEÇÃO 25/26 · QUINAS</div>

            <div className="hero-corner"><b>★ Destaque</b> · Seleção das Quinas 25/26</div>

            <div className="hero-stamp">
              <svg viewBox="0 0 100 100" width="86" height="86">
                <defs>
                  <path id="stamp-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                </defs>
                <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
                <text fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700" letterSpacing="2" fill="currentColor">
                  <textPath href="#stamp-circle" startOffset="0">OFICIAL · ÉPOCA 25/26 · OFICIAL · ÉPOCA 25/26 · </textPath>
                </text>
                <text x="50" y="46" textAnchor="middle" fontFamily="Bebas Neue, sans-serif" fontSize="22" fill="currentColor" letterSpacing="1">★</text>
                <text x="50" y="62" textAnchor="middle" fontFamily="Bebas Neue, sans-serif" fontSize="11" fill="currentColor" letterSpacing="1.5">QUINAS</text>
              </svg>
            </div>

            <div className="hero-jersey-wrap">
              <div className="hero-jersey">
                <Jersey version={version} name="RONALDO" number="7" showPerso={true} />
              </div>
            </div>

            <div className="hero-specs">
              <div className="hero-spec">
                <div className="hero-spec-k">TECIDO</div>
                <div className="hero-spec-v">Dry-Fit ADV</div>
              </div>
              <div className="hero-spec">
                <div className="hero-spec-k">CORTE</div>
                <div className="hero-spec-v">Player edition</div>
              </div>
              <div className="hero-spec">
                <div className="hero-spec-k">COSTURA</div>
                <div className="hero-spec-v">Reforçada · 1 ano</div>
              </div>
              <div className="hero-spec">
                <div className="hero-spec-k">ENVIO</div>
                <div className="hero-spec-v">24h continente</div>
              </div>
            </div>

            <div className="hero-versions-row">
              <span className="hero-versions-lbl">VERSÕES</span>
              {featured.versions.map((ver, i) => (
                <div key={ver.id} className={`hero-ver-chip ${i === 0 ? 'active' : ''}`}>
                  <span className="hero-ver-swatch" style={{ background: `linear-gradient(135deg, ${ver.primary} 50%, ${ver.secondary} 50%)` }}></span>
                  {ver.label}
                </div>
              ))}
            </div>

            <div className="hero-meta">
              <div className="l">REF #PT-SEL-25-CASA<br />IMP. NOME + NÚMERO</div>
              <div className="r">DESDE<b>26€</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LeagueTabs = ({ active, onChange }) => (
  <div className="container">
    <div className="league-tabs">
      {LEAGUES.map(l => (
        <button key={l.id} className={`league-tab ${active === l.id ? 'active' : ''}`} onClick={() => onChange(l.id)}>
          {l.country && <span style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: 10 }}>{l.country}</span>}
          {l.name}
          <span className="count">{l.count}</span>
        </button>
      ))}
    </div>
  </div>
);

const Filters = ({ filters, onChange }) => {
  const togglePill = (key, value) => {
    const set = new Set(filters[key]);
    if (set.has(value)) set.delete(value); else set.add(value);
    onChange({ ...filters, [key]: [...set] });
  };
  const setPrice = (v) => onChange({ ...filters, priceMax: v });
  const pricePct = ((filters.priceMax - 26) / (60 - 26)) * 100;

  return (
    <aside className="filters">
      <div className="filter-group">
        <h4>FILTROS / <b>PREÇO</b></h4>
        <div className="price-range">
          <div className="price-range-track">
            <div className="price-range-fill" style={{ left: 0, width: pricePct + '%' }}></div>
            <div className="price-range-thumb" style={{ left: pricePct + '%' }}></div>
          </div>
          <div className="price-labels">
            <span>26€</span>
            <span style={{ color: 'var(--accent)' }}>até {filters.priceMax}€</span>
            <span>60€</span>
          </div>
          <input type="range" min="28" max="60" step="2" value={filters.priceMax}
            onChange={(e) => setPrice(+e.target.value)}
            style={{ width: '100%', marginTop: 12, accentColor: 'var(--accent)' }} />
        </div>
      </div>

      <div className="filter-group">
        <h4>FILTROS / <b>TAMANHO</b></h4>
        <div className="size-grid">
          {SIZES.map(s => (
            <button key={s} className={`size-chip ${filters.sizes.includes(s) ? 'active' : ''}`} onClick={() => togglePill('sizes', s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>FILTROS / <b>ÉPOCA</b></h4>
        <div className="filter-list">
          {SEASONS.map(s => (
            <label key={s} className={`filter-item ${filters.seasons.includes(s) ? 'checked' : ''}`} onClick={() => togglePill('seasons', s)}>
              <span className="filter-checkbox"></span>
              {s}
              <span className="filter-count">{s === '25/26' ? '24' : s === '24/25' ? '38' : s === '23/24' ? '42' : '67'}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>FILTROS / <b>VERSÃO</b></h4>
        <div className="filter-list">
          {[{id:'casa',l:'Casa'},{id:'fora',l:'Fora'},{id:'alt',l:'Alternativa'}].map(v => (
            <label key={v.id} className={`filter-item ${filters.versions.includes(v.id) ? 'checked' : ''}`} onClick={() => togglePill('versions', v.id)}>
              <span className="filter-checkbox"></span>
              {v.l}
              <span className="filter-count">24</span>
            </label>
          ))}
        </div>
      </div>

      <button
        style={{ width: '100%', padding: '12px', border: '1px solid var(--line-2)',
          fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.1em',
          textTransform: 'uppercase', color: 'var(--ink-2)', borderRadius: 2 }}
        onClick={() => onChange({ priceMax: 60, sizes: [], seasons: [], versions: [] })}
      >
        Limpar filtros
      </button>
    </aside>
  );
};

const ProductCard = ({ product, onOpen }) => {
  const [verIdx, setVerIdx] = useState(0);
  const v = product.versions[verIdx];
  return (
    <div className="product" onClick={() => onOpen(product)}>
      {product.tag && (
        <div className={`product-tag ${product.tag === 'OFICIAL' ? 'gold' : product.tag === 'TOP VENDA' ? 'red' : ''}`}>
          {product.tag}
        </div>
      )}
      <button className="product-fav" onClick={(e) => { e.stopPropagation(); }} title="Adicionar aos favoritos">
        <Icon name="heart" size={14} />
      </button>
      <div className="product-image">
        <Jersey version={v} />
      </div>
      <div className="product-quick">
        Ver e personalizar <Icon name="arrow" size={14} />
      </div>
      <div className="product-info">
        <div className="product-league">
          {LEAGUES.find(l => l.id === product.league)?.name} · {product.season}
        </div>
        <div className="product-name">{product.name}</div>
        <div className="product-version">{v.label} · {product.city}</div>
        <div className="product-foot">
          <div className="product-price"><span className="cur">€</span>26<span style={{ fontSize: 12, color: 'var(--ink-3)' }}>,00</span></div>
          <div className="product-versions" onClick={(e) => e.stopPropagation()}>
            {product.versions.map((ver, i) => (
              <div key={ver.id} className="ver-dot"
                style={{ background: ver.primary, outline: i === verIdx ? `1.5px solid var(--accent)` : 'none', outlineOffset: '1px', cursor: 'pointer' }}
                title={ver.label}
                onClick={(e) => { e.stopPropagation(); setVerIdx(i); }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Catalog = ({ activeLeague, filters, onFilters, onOpen }) => {
  const [filtersOpenMobile, setFiltersOpenMobile] = useState(false);
  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (activeLeague !== 'all' && p.league !== activeLeague) return false;
      if (filters.seasons.length > 0 && !filters.seasons.includes(p.season)) return false;
      return true;
    });
  }, [activeLeague, filters]);

  const activeFilterCount = filters.sizes.length + filters.seasons.length + filters.versions.length + (filters.priceMax < 60 ? 1 : 0);

  return (
    <section className="catalog container" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div style={{ paddingLeft: 32 }} className={`filters-wrap ${filtersOpenMobile ? 'open' : ''}`}>
        <Filters filters={filters} onChange={onFilters} />
      </div>
      <div className="products" style={{ paddingRight: 32 }}>
        <div className="catalog-toolbar">
          <button className="mob-filter-btn" onClick={() => setFiltersOpenMobile(!filtersOpenMobile)}>
            <Icon name="filter" size={14} />
            Filtros
            {activeFilterCount > 0 && <span className="mob-filter-badge">{activeFilterCount}</span>}
          </button>
          <div className="results-count"><b>{filtered.length}</b> camisolas encontradas</div>
          <div className="sort-select">
            <span className="sort-lbl">Ordenar por</span>
            <select>
              <option>Mais recentes</option>
              <option>Mais vendidas</option>
              <option>Preço ↑</option>
              <option>Preço ↓</option>
              <option>A-Z</option>
            </select>
          </div>
        </div>
        <div className="product-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  );
};

const Banner = () => (
  <section className="banner">
    <div className="container">
      <div className="banner-inner">
        <div className="badge">
          <div>
            <div className="big">+2€</div>
            <div className="sm">PERSONALIZA</div>
          </div>
        </div>
        <div>
          <h3>OFICINA <em>ABERTA.</em><br />NOME E NÚMERO POR <em>+2€</em>.</h3>
          <p>Coloca o teu nome ou o do teu craque favorito. Costuramos enquanto fazes o checkout — entrega em 24h no continente.</p>
        </div>
        <button className="btn-primary">
          Personalizar agora <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  </section>
);

const ProductModal = ({ product, onClose, onAdd }) => {
  const [verIdx, setVerIdx] = useState(0);
  const [size, setSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [perso, setPerso] = useState(false);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');

  useEffect(() => {
    document.body.style.overflow = product ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  if (!product) return null;
  const v = product.versions[verIdx];
  const basePrice = 26;
  const persoPrice = perso ? 2 : 0;
  const unit = basePrice + persoPrice;
  const total = unit * qty;

  const sizesUnavailable = ['XXL'].includes(size) && verIdx === 2 ? [size] : [];

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} title="Fechar">
          <Icon name="close" size={16} />
        </button>
        <div className="modal-left">
          <div className="modal-corner"><b>★</b> {v.label.toUpperCase()} · {product.season}</div>
          <div className="modal-jersey">
            <Jersey version={v} name={name} number={number} showPerso={perso} />
          </div>
          <div className="modal-thumbs">
            {product.versions.map((ver, i) => (
              <button key={ver.id} className={`modal-thumb ${i === verIdx ? 'active' : ''}`} onClick={() => setVerIdx(i)} title={ver.label}>
                <Jersey version={ver} shadow={false} />
              </button>
            ))}
          </div>
        </div>

        <div className="modal-right">
          <div className="modal-eyebrow">
            {LEAGUES.find(l => l.id === product.league)?.name} · {product.city}
          </div>
          <h2>{product.name}</h2>
          <div className="modal-version-line">
            Camisola {v.label.toLowerCase()} — Época {product.season} · Tecido oficial · Corte adulto
          </div>

          <div className="modal-price-row">
            <div className="modal-price"><span className="cur">€</span>{unit}<span style={{ fontSize: 14, color: 'var(--ink-3)' }}>,00</span></div>
            <div className="modal-price-old">€32,00</div>
            <div className="modal-price-add">
              {perso ? <><b>+2€ personalização</b>incluída no preço</> : <>Base 26€<b>Personaliza por +2€</b></>}
            </div>
          </div>

          <div className="opt-block">
            <div className="opt-head">
              <div className="label">VERSÃO / <b>{v.label.toUpperCase()}</b></div>
              <div className="value">{v.label}</div>
            </div>
            <div className="opt-versions">
              {product.versions.map((ver, i) => (
                <div key={ver.id} className={`ver-card ${i === verIdx ? 'active' : ''}`} onClick={() => setVerIdx(i)}>
                  <div className="ver-swatch" style={{ background: `linear-gradient(135deg, ${ver.primary} 50%, ${ver.secondary} 50%)` }}></div>
                  <div className="lbl">{ver.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="opt-block">
            <div className="opt-head">
              <div className="label">TAMANHO / <b>SELECIONA</b></div>
              <div className="value" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, textTransform: 'uppercase' }}>Guia de tamanhos →</div>
            </div>
            <div className="opt-sizes">
              {SIZES.map(s => (
                <button key={s}
                  className={`opt-size ${size === s ? 'active' : ''} ${sizesUnavailable.includes(s) ? 'disabled' : ''}`}
                  onClick={() => !sizesUnavailable.includes(s) && setSize(s)}
                  disabled={sizesUnavailable.includes(s)}
                >{s}</button>
              ))}
            </div>
          </div>

          <div className="opt-block">
            <div className="opt-head">
              <div className={`perso-toggle ${perso ? 'on' : ''}`} onClick={() => setPerso(!perso)}>
                <div className="perso-switch"></div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: 0.4 }}>Personalizar camisola</div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: 0.08, marginTop: 2 }}>
                    Nome + número · <span style={{ color: 'var(--accent)' }}>+2,00€</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={`perso-fields ${perso ? 'show' : ''}`}>
              <input type="text" placeholder="NOME (MAX 12)" maxLength="12" value={name} onChange={(e) => setName(e.target.value.toUpperCase())} />
              <input type="text" placeholder="Nº" maxLength="2" value={number} onChange={(e) => setNumber(e.target.value.replace(/\D/g, ''))} />
            </div>
            {perso && (
              <div className="perso-hint">
                Pré-visualização ao vivo na camisola →<br />
                <b>Atenção:</b> verifica bem os caracteres antes de finalizar — não há devoluções de personalizações.
              </div>
            )}
          </div>

          <div className="modal-actions">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={14} /></button>
              <div className="val">{qty}</div>
              <button onClick={() => setQty(qty + 1)}><Icon name="plus" size={14} /></button>
            </div>
            <button className="add-to-cart" onClick={() => {
              onAdd({
                productId: product.id, productName: product.name,
                versionId: v.id, versionLabel: v.label, version: v,
                size, qty, perso,
                name: perso ? name : '', number: perso ? number : '',
                unit, total,
              });
            }}>
              <span>Adicionar ao carrinho</span>
              <span className="total">€{total},00</span>
            </button>
          </div>

          <div className="modal-extra">
            <div><Icon name="truck" size={14} /> <b>Envio 24h</b>Continente</div>
            <div><Icon name="shield" size={14} /> <b>Costura</b>Garantida 1 ano</div>
            <div><Icon name="star" size={14} /> <b>+1.200</b>Adeptos satisfeitos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartDrawer = ({ open, items, onClose, onRemove }) => {
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const shipping = subtotal >= 50 ? 0 : 4.5;
  const total = subtotal + shipping;

  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose}></div>
      <aside className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-head">
          <div>
            <h3>O TEU CARRINHO</h3>
            <div className="count">{items.length} {items.length === 1 ? 'artigo' : 'artigos'}</div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="close" size={16} /></button>
        </div>
        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="em-icon"><Icon name="cart" size={28} /></div>
              <h4>Carrinho vazio</h4>
              <p>Ainda não escolheste a tua camisola.<br />Bora vestir as cores do teu clube?</p>
              <button className="btn-primary" onClick={onClose}>Ver catálogo <Icon name="arrow" size={14} /></button>
            </div>
          ) : (
            items.map((item, i) => (
              <div key={i} className="cart-item">
                <div className="cart-item-img">
                  <Jersey version={item.version} name={item.name} number={item.number} showPerso={item.perso} shadow={false} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.productName}</div>
                  <div className="cart-item-meta">{item.versionLabel} · TAM {item.size} · QTD {item.qty}</div>
                  {item.perso && (
                    <div className="cart-item-perso">{item.name || '—'} · #{item.number || '—'}</div>
                  )}
                </div>
                <div className="cart-item-right">
                  <div className="cart-item-price">€{item.total},00</div>
                  <button className="cart-item-remove" onClick={() => onRemove(i)}>Remover</button>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-totals">
              <div className="row"><span>Subtotal</span><span>€{subtotal.toFixed(2)}</span></div>
              <div className="row">
                <span>Envio {shipping === 0 && <span style={{ color: 'var(--accent)' }}>(grátis)</span>}</span>
                <span>{shipping === 0 ? '€0,00' : `€${shipping.toFixed(2)}`}</span>
              </div>
              <div className="row total"><span>TOTAL</span><b>€{total.toFixed(2)}</b></div>
            </div>
            <button className="cart-checkout">Finalizar compra <Icon name="arrow" size={14} /></button>
          </div>
        )}
      </aside>
    </>
  );
};

const Footer = () => (
  <footer className="site">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-col">
          <h5>★ OFICINA DA CAMISOLA</h5>
          <div className="footer-tag">A TUA <em>CAMISOLA,</em><br />A TUA HISTÓRIA.</div>
          <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.6, marginTop: 12 }}>
            Loja portuguesa especializada em camisolas de futebol de todo o mundo. Personalizamos enquanto esperas.
          </p>
        </div>
        <div className="footer-col">
          <h5>NAVEGAÇÃO</h5>
          <ul>
            <li><a href="#">Loja</a></li>
            <li><a href="#">Personalizar</a></li>
            <li><a href="#">Camisolas Retro</a></li>
            <li><a href="#">Seleções Nacionais</a></li>
            <li><a href="#">Promoções</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>APOIO</h5>
          <ul>
            <li><a href="#">Contacto</a></li>
            <li><a href="#">Envios e devoluções</a></li>
            <li><a href="#">Guia de tamanhos</a></li>
            <li><a href="#">Personalização</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>SEGUE-NOS</h5>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">TikTok</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bot">
        <div>© 2026 Oficina da Camisola · Lda · NIF 999 999 999</div>
        <div>FEITO EM PORTUGAL · COM AMOR PELO FUTEBOL</div>
      </div>
    </div>
  </footer>
);

const CART_KEY = 'oc_cart_v1';

export default function App() {
  const [activeLeague, setActiveLeague] = useState('all');
  const [filters, setFilters] = useState({ priceMax: 60, sizes: [], seasons: [], versions: [] });
  const [openProduct, setOpenProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
  });
  const { show, Toast } = useToast();
  const catalogRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const handleAdd = (item) => {
    setCart([...cart, item]);
    setOpenProduct(null);
    show(`Adicionado: ${item.productName}`);
    setTimeout(() => setCartOpen(true), 600);
  };
  const handleRemove = (i) => setCart(cart.filter((_, idx) => idx !== i));

  const scrollToCatalog = () => {
    if (catalogRef.current) {
      const y = catalogRef.current.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Topbar />
      <Header cartCount={cart.length} onCartClick={() => setCartOpen(true)} onMenuClick={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Hero onShopClick={scrollToCatalog} />

      <div ref={catalogRef}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eye">★ Catálogo da época</div>
              <h2>ESCOLHE AS<br />CORES DO TEU <span style={{ color: 'var(--accent)' }}>CLUBE.</span></h2>
            </div>
            <div className="meta">
              {PRODUCTS.length} CAMISOLAS<br />
              ATUALIZADO HOJE · {new Date().toLocaleDateString('pt-PT')}
            </div>
          </div>
        </div>
        <LeagueTabs active={activeLeague} onChange={setActiveLeague} />
        <Catalog activeLeague={activeLeague} filters={filters} onFilters={setFilters} onOpen={setOpenProduct} />
      </div>

      <Banner />
      <Footer />

      <ProductModal product={openProduct} onClose={() => setOpenProduct(null)} onAdd={handleAdd} />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onRemove={handleRemove} />
      <Toast />
    </>
  );
}
