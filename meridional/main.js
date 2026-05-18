// ===========================
// MERIDIONAL - Main JS
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // ANO DO FOOTER
  // ===========================
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();


  // ===========================
  // LOADER
  // ===========================
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
  document.body.style.overflow = 'hidden';


  // ===========================
  // NAVBAR SCROLL
  // ===========================
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });


  // ===========================
  // HAMBURGER MENU
  // ===========================
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });


  // ===========================
  // SCROLL REVEAL
  // ===========================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  // ===========================
  // COUNTER ANIMATION
  // ===========================
  function animateCounter(el, target, suffix = '') {
    let start = 0;
    const duration = 1800;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        animateCounter(el, parseInt(el.dataset.count), el.dataset.suffix || '');
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));


  // ===========================
  // PROPERTY DATA (inicial + carregamento via Google Sheets CSV)
  // ===========================
  // Cole a URL pública CSV do Google Sheets abaixo (ex: https://docs.google.com/spreadsheets/d/<ID>/pub?output=csv)
  const SHEETS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSla4z7ON90w-2fh70dhyQBlgWvJcGyr4K4szjKT2e7NBWsemugevcgkadlGizg2NgtWs-o96iU6_vv/pub?output=csv';

  let properties = [
    {
      id: 1,
      title: 'Jockey Ville Residence',
      type: 'Apartamento',
      finalidade: 'venda',
      bairro: 'Jockey Parque',
      price: 685000,
      priceFormatted: 'R$ 685.000',
      beds: 3, baths: 2, garages: 2, area: 120,
      badge: 'Venda', badgeClass: 'venda',
      img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
      desc: 'Sofisticado residencial no Jockey Parque com acabamento premium, varanda gourmet e área de lazer completa. Projeto moderno em localização privilegiada.'
    },
    {
      id: 2,
      title: 'Damha I — Residencial Fechado',
      type: 'Casa',
      finalidade: 'venda',
      bairro: 'Damha I',
      price: 2900000,
      priceFormatted: 'R$ 2.900.000',
      beds: 4, baths: 4, garages: 6, area: 540,
      badge: 'Alto Padrão', badgeClass: 'venda',
      img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80',
      desc: 'Mansão em condomínio fechado no Damha I, com 4 suítes, piscina privativa, salão de festas e paisagismo tropical assinado.'
    },
    {
      id: 3,
      title: 'Sunset Residencial',
      type: 'Apartamento',
      finalidade: 'venda',
      bairro: 'Olinda',
      price: 450000,
      priceFormatted: 'R$ 450.000',
      beds: 2, baths: 1, garages: 2, area: 85,
      badge: 'Venda', badgeClass: 'venda',
      img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
      desc: 'Apartamento moderno com 2 quartos, sacada com vista panorâmica e condomínio com academia, piscina e churrasqueira.'
    },
    {
      id: 4,
      title: 'Casa Cidade Jardim',
      type: 'Casa',
      finalidade: 'venda',
      bairro: 'Cidade Jardim',
      price: 550000,
      priceFormatted: 'R$ 550.000',
      beds: 3, baths: 2, garages: 4, area: 200,
      badge: 'Venda', badgeClass: 'venda',
      img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80',
      desc: 'Residência espaçosa no Cidade Jardim com 3 suítes, quintal amplo, piscina e área gourmet. Ótima localização próximo a escolas e comércio.'
    },
    {
      id: 5,
      title: 'Damha III — Aluguel Exclusivo',
      type: 'Casa',
      finalidade: 'aluguel',
      bairro: 'Damha III',
      price: 10500,
      priceFormatted: 'R$ 10.500/mês',
      beds: 3, baths: 3, garages: 5, area: 380,
      badge: 'Aluguel', badgeClass: 'aluguel',
      img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80',
      desc: 'Casa de alto padrão em condomínio fechado no Damha III. Piscina, sauna, salão gourmet e muito espaço para toda a família.'
    },
    {
      id: 6,
      title: 'Residencial Guignard',
      type: 'Apartamento',
      finalidade: 'aluguel',
      bairro: 'Centro',
      price: 1850,
      priceFormatted: 'R$ 1.850/mês',
      beds: 3, baths: 1, garages: 2, area: 90,
      badge: 'Aluguel', badgeClass: 'aluguel',
      img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
      desc: 'Apartamento 3 quartos em localização centralíssima, próximo a tudo. Prédio com portaria 24h, salão de festas e estacionamento.'
    },
    {
      id: 7,
      title: 'Jockey Ville Residence',
      type: 'Apartamento',
      finalidade: 'lancamento',
      bairro: 'Jockey Parque',
      price: 380000,
      priceFormatted: 'A partir de R$ 380.000',
      beds: 2, baths: 2, garages: 2, area: 75,
      badge: 'Lançamento', badgeClass: 'lancamento',
      img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
      desc: 'Novo empreendimento no Jockey Parque. Plantas inteligentes de 2 e 3 dormitórios com acabamento superior. Entrega 2026.'
    },
    {
      id: 8,
      title: 'Turpan Residencial',
      type: 'Apartamento',
      finalidade: 'lancamento',
      bairro: 'Parque das Américas',
      price: 420000,
      priceFormatted: 'A partir de R$ 420.000',
      beds: 3, baths: 2, garages: 2, area: 95,
      badge: 'Lançamento', badgeClass: 'lancamento',
      img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=600&q=80',
      desc: 'Residencial moderno com conceito de sustentabilidade, painéis solares, jardim vertical e localização estratégica.'
    },
    {
      id: 9,
      title: 'Condomínio Villa de Barcelona',
      type: 'Casa',
      finalidade: 'venda',
      bairro: 'Univerdecidade',
      price: 1400000,
      priceFormatted: 'R$ 1.400.000',
      beds: 3, baths: 3, garages: 5, area: 310,
      badge: 'Venda', badgeClass: 'venda',
      img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80',
      desc: 'Sofisticada casa em condomínio fechado com arquitetura inspirada na Europa, piscina aquecida e automação residencial completa.'
    }
  ];

    // ===========================
    // CARREGAR PLANILHA PÚBLICA (CSV) DO GOOGLE SHEETS
    // ===========================
    function normalizeHeader(header) {
      return header
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
    }

    function csvToObjects(csv) {
      const lines = csv.split(/\r?\n/).filter(l => l.trim() !== '');
      if (!lines.length) return [];
      const splitter = /,(?=(?:[^"]*"[^"]*")*[^"]*$)/;
      const headers = lines.shift().split(splitter).map(h => normalizeHeader(h.replace(/^"|"$/g, '')));
      return lines.map(line => {
        const cols = line.split(splitter).map(c => c.trim().replace(/^\"|\"$/g, ''));
        const obj = {};
        headers.forEach((h, i) => obj[h] = cols[i] || '');
        return obj;
      });
    }

    function formatPriceBR(n, raw) {
      if (raw && typeof raw === 'string' && raw.trim() && /[^0-9]/.test(raw)) return raw;
      if (!n && n !== 0) return raw || '';
      return 'R$ ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function mapRowToProperty(row, idx) {
      const get = (...keys) => {
        for (const k of keys) {
          if (row[k] !== undefined) return row[k];
        }
        return '';
      };

      const title = get('titulo', 'title') || 'Sem título';
      const type = get('tipo', 'type') || '';
      const finalidade = (get('finalidade', 'purpose') || 'venda').toLowerCase();
      const bairro = get('bairro', 'neighborhood') || '';
      const precoRaw = get('preco', 'price') || '';
      const precoNum = parseInt((precoRaw || '').toString().replace(/[^0-9]/g, '')) || null;
      const quartos = parseInt(get('quartos', 'beds') || '0') || 0;
      const banheiros = parseInt(get('banheiros', 'baths') || '0') || 0;
      const vagas = parseInt(get('vagas', 'garages') || '0') || 0;
      const area = parseInt(get('area', 'area_m2', 'm2') || '0') || 0;
      const foto = get('foto', 'fotos', 'imagem', 'img', 'image') || '';
      const descricao = get('descricao', 'desc', 'description') || '';

      const badge = finalidade === 'aluguel' ? 'Aluguel' : finalidade === 'lancamento' ? 'Lançamento' : 'Venda';
      const badgeClass = finalidade === 'aluguel' ? 'aluguel' : finalidade === 'lancamento' ? 'lancamento' : 'venda';

      return {
        id: 1000000 + idx,
        title: title,
        type: type,
        finalidade: finalidade,
        bairro: bairro,
        price: precoNum,
        priceFormatted: formatPriceBR(precoNum, precoRaw),
        beds: quartos,
        baths: banheiros,
        garages: vagas,
        area: area,
        badge, badgeClass,
        img: foto,
        desc: descricao
      };
    }

    async function fetchSheetAndLoad() {
      if (!SHEETS_CSV_URL) return;
      try {
        const res = await fetch(SHEETS_CSV_URL);
        if (!res.ok) throw new Error('Erro ao buscar CSV: ' + res.status);
        const text = await res.text();
        const objs = csvToObjects(text);
        if (!objs.length) return;
        const mapped = objs.map((r, i) => mapRowToProperty(r, i));
        properties = mapped; // substitui dados locais pelo conteúdo da planilha
        renderCards(properties);
        console.info('Imóveis carregados da planilha (CSV).');
      } catch (err) {
        console.warn('Não foi possível carregar a planilha CSV:', err);
      }
    }

  let activeFinalidade = null;
  let activeType = null;
  let activeBairro = null;
  let activePreco = null;

  // ===========================
  // RENDER CARDS
  // ===========================
  function renderCards(list) {
    const grid = document.getElementById('cardsGrid');
    grid.innerHTML = '';

    if (!list.length) {
      grid.innerHTML = '<div class="no-results">Nenhum imóvel encontrado com esses filtros.</div>';
      return;
    }

    list.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'property-card visible';
      card.style.transitionDelay = `${i * 0.08}s`;
      card.innerHTML = `
        <div class="card-image">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <span class="card-badge ${p.badgeClass}">${p.badge}</span>
          <button class="card-fav" aria-label="Favoritar ${p.title}" data-id="${p.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
        </div>
        <div class="card-body">
          <div class="card-type">${p.type} · ${p.bairro}</div>
          <h3 class="card-title">${p.title}</h3>
          <div class="card-location">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
            </svg>
            ${p.bairro}, Uberaba – MG
          </div>
          <div class="card-features">
            <div class="feat">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>
              ${p.beds} qts
            </div>
            <div class="feat">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12V8a3 3 0 016 0M5 12v4a2 2 0 002 2h10a2 2 0 002-2v-4"/></svg>
              ${p.baths} bh
            </div>
            <div class="feat">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/><path d="M3 4a1 1 0 00-.986.836l-.7 5.25a1 1 0 00.187.786L3 12.5V15a1 1 0 001 1h1a1 1 0 001-1v-1h8v1a1 1 0 001 1h1a1 1 0 001-1v-2.5l1.499-1.628a1 1 0 00.187-.786l-.7-5.25A1 1 0 0017 4H3z"/></svg>
              ${p.garages} vg
            </div>
            <div class="feat">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
              ${p.area}m²
            </div>
          </div>
          <div class="card-footer">
            <div class="card-price">
              ${p.priceFormatted}
              <small>${p.finalidade === 'aluguel' ? 'aluguel' : p.finalidade === 'lancamento' ? 'lançamento' : 'venda'}</small>
            </div>
            <button class="card-link" data-id="${p.id}" aria-label="Ver detalhes de ${p.title}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      `;

      grid.appendChild(card);

      card.querySelector('.card-fav').addEventListener('click', e => {
        e.stopPropagation();
        e.currentTarget.classList.toggle('active');
      });

      card.querySelector('.card-link').addEventListener('click', () => openModal(p.id));
    });
  }

  // ===========================
  // FILTER CARDS
  // ===========================
  function filterCards() {
    let filtered = properties;

    if (activeFinalidade) filtered = filtered.filter(p => p.finalidade === activeFinalidade);
    if (activeType)       filtered = filtered.filter(p => p.type.toLowerCase() === activeType.toLowerCase());
    if (activeBairro)     filtered = filtered.filter(p => p.bairro.toLowerCase().includes(activeBairro.toLowerCase()));
    if (activePreco)      filtered = filtered.filter(p => p.price <= activePreco);

    renderCards(filtered);
  }

  // Initial render
  renderCards(properties);
  // Tenta carregar dados da planilha pública (se `SHEETS_CSV_URL` estiver preenchida)
  fetchSheetAndLoad();


  // ===========================
  // SEARCH TABS
  // ===========================
  const searchTabs = document.querySelectorAll('.search-tab');
  searchTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      searchTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tipo = tab.dataset.tipo;
      activeFinalidade = tipo === 'todos' ? null : tipo;
      // Sync select
      document.getElementById('searchFinalidade').value = activeFinalidade || '';
      filterCards();
    });
  });


  // ===========================
  // FILTER BUTTONS (tipo)
  // ===========================
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.dataset.type === 'todos' ? null : btn.dataset.type;
      filterCards();
    });
  });


  // ===========================
  // SEARCH BUTTON — agora filtra bairro e preço também
  // ===========================
  document.getElementById('searchBtn').addEventListener('click', () => {
    activeFinalidade = document.getElementById('searchFinalidade').value || null;
    activeType       = document.getElementById('searchTipo').value || null;
    activeBairro     = document.getElementById('searchBairro').value.trim() || null;
    const valorEl   = document.getElementById('searchValor').value;
    activePreco      = valorEl ? parseInt(valorEl) : null;

    // Sync tabs
    searchTabs.forEach(t => {
      t.classList.toggle('active', t.dataset.tipo === (activeFinalidade || 'todos'));
    });

    // Sync filter buttons
    filterBtns.forEach(b => {
      b.classList.toggle('active', b.dataset.type === (activeType || 'todos'));
    });

    filterCards();
    document.getElementById('imoveis').scrollIntoView({ behavior: 'smooth' });
  });

  // Enter key on search inputs
  ['searchBairro', 'searchFinalidade', 'searchTipo', 'searchValor'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('searchBtn').click();
    });
  });


  // ===========================
  // NEIGHBORHOOD PILLS — filtram imóveis por bairro
  // ===========================
  document.querySelectorAll('.neighborhood-pill[data-bairro]').forEach(pill => {
    pill.addEventListener('click', () => {
      const bairro = pill.dataset.bairro;
      // Toggle: se já está ativo, limpa o filtro
      if (activeBairro === bairro) {
        activeBairro = null;
        pill.classList.remove('active');
      } else {
        document.querySelectorAll('.neighborhood-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeBairro = bairro;
      }
      filterCards();
      document.getElementById('imoveis').scrollIntoView({ behavior: 'smooth' });
    });
  });


  // ===========================
  // MODAL
  // ===========================
  function openModal(id) {
    const p = properties.find(x => x.id === id);
    if (!p) return;
    const modal = document.getElementById('propertyModal');
    modal.querySelector('.modal-title').textContent = p.title;
    modal.querySelector('.modal-image').src = p.img;
    modal.querySelector('.modal-image').alt = p.title;
    modal.querySelector('.modal-price').textContent = p.priceFormatted;
    modal.querySelector('.modal-location').textContent = `${p.bairro}, Uberaba – MG · ${p.area}m²`;
    modal.querySelector('.modal-desc').textContent = p.desc;
    modal.querySelector('.modal-features').innerHTML = `
      <div class="modal-feat">🛏 ${p.beds} Quartos</div>
      <div class="modal-feat">🚿 ${p.baths} Banheiros</div>
      <div class="modal-feat">🚗 ${p.garages} Vagas</div>
      <div class="modal-feat">📐 ${p.area}m²</div>
      <div class="modal-feat">📍 ${p.badge}</div>
    `;
    modal.querySelector('.modal-wa-link').href =
      `https://api.whatsapp.com/send?phone=553499604600&text=Olá!%20Tenho%20interesse%20no%20imóvel%20${encodeURIComponent(p.title)}%20em%20${encodeURIComponent(p.bairro)}`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('propertyModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // Expose openModal globally (used by inline onclick if any)
  window.openModal = openModal;

  document.getElementById('propertyModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });

  document.querySelector('.modal-close').addEventListener('click', closeModal);

  const modalCloseBtn = document.querySelector('.modal-close-btn');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });


  // ===========================
  // CONTACT FORM — envia via WhatsApp
  // ===========================
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const nome      = document.getElementById('formNome').value.trim();
    const tel       = document.getElementById('formTel').value.trim();
    const email     = document.getElementById('formEmail').value.trim();
    const interesse = document.getElementById('formInteresse').value;
    const msg       = document.getElementById('formMsg').value.trim();

    const texto = `Olá! Vim pelo site da Meridional.\n\n*Nome:* ${nome}\n*Telefone:* ${tel || 'não informado'}\n*E-mail:* ${email}\n*Interesse:* ${interesse}\n*Mensagem:* ${msg || 'nenhuma'}`;

    const btn = e.target.querySelector('.btn-primary');
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    setTimeout(() => {
      // Abre WhatsApp com os dados preenchidos
      window.open(
        `https://api.whatsapp.com/send?phone=553499604600&text=${encodeURIComponent(texto)}`,
        '_blank'
      );
      e.target.style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    }, 800);
  });


  // ===========================
  // SMOOTH SCROLL
  // ===========================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ===========================
  // PARALLAX HERO
  // ===========================
  const heroBg = document.querySelector('.hero-image-overlay');
  window.addEventListener('scroll', () => {
    if (heroBg && window.scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    }
  }, { passive: true });

});