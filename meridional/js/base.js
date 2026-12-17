/* =====================================================================
   BASE — compartilhado por todas as páginas.
   Normalmente você não precisa mexer aqui: edite conteudo.js
   ou a planilha de imóveis.
   ===================================================================== */

const M = (function () {
  'use strict';

  const C = MERIDIONAL;
  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (txt) => String(txt ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const semAcento = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  /* ---------------- MARCA (logo em vetor) ---------------- */
  const MARCA = `<svg class="marca-svg" viewBox="512 192 525 626" aria-hidden="true">
    <path d="M522 443 692 542v53l-124-75v288h-46z"/>
    <path fill-rule="evenodd" d="M692 438 1027 202v606h-44V288L737 465v103l133 84v156H692zM737 620l89 56v90h-89z"/></svg>`;

  /* ---------------- ÍCONES ---------------- */
  const t = (d) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICONES = {
    casa:     t('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>'),
    chave:    t('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>'),
    predio:   t('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>'),
    grafico:  t('<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/>'),
    contrato: t('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    escudo:   t('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
    cama:     t('<path d="M3 18V7M3 13h18v5M21 18v-3a3 3 0 0 0-3-3h-7v1"/><circle cx="7" cy="10.5" r="1.5"/>'),
    banho:    t('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V5a2 2 0 0 1 3.5-1.3M6 19l-1 2M18 19l1 2"/>'),
    carro:    t('<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/>'),
    area:     t('<path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/>'),
    pino:     t('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
    coracao:  t('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>'),
    busca:    t('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    seta:     t('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    voltar:   t('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
    esquerda: t('<path d="m15 6-6 6 6 6"/>'),
    direita:  t('<path d="m9 6 6 6-6 6"/>'),
    fechar:   t('<path d="M6 6l12 12M18 6 6 18"/>'),
    telefone: t('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
    email:    t('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
    relogio:  t('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    check:    t('<path d="M20 6 9 17l-5-5"/>'),
    filtro:   t('<path d="M4 6h16M7 12h10M10 18h4"/>'),
    camera:   t('<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13.5" r="3.5"/>'),
    compartilhar: t('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
    expandir: t('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),
    calculadora: t('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/>'),
    instagram: t('<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".6" fill="currentColor"/>'),
    facebook: `<svg class="ic cheio" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.3V2.1L14.2 2C10.8 2 10 4.5 10 6.2v2.3H7.5v3.9H10V22h4v-9.6h3l.5-3.9z"/></svg>`,
    whats:    `<svg class="ic cheio" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5v-.5c-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.8.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 .2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4C18.6 23.8 24 18.5 24 11.9c0-3.2-1.2-6.2-3.5-8.4z"/></svg>`,
  };
  const icone = (nome) => ICONES[nome] || '';

  /* ---------------- FORMATAÇÃO ---------------- */
  const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const numeroBR = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
  const formatarPreco = (im) => im.preco ? moeda.format(im.preco) : 'Consulte';
  const sufixoPreco = (im) => (im.preco && im.finalidade === 'aluguel' ? '/mês' : '');
  const formatarArea = (n) => (n ? numeroBR.format(n) + ' m²' : '');

  // Lê números escritos de qualquer jeito: 400000 · 400.000 · R$ 1.200.000,00 · 392,67
  function lerNumero(valor) {
    if (typeof valor === 'number') return valor;
    let s = String(valor || '').replace(/[^\d,.]/g, '');
    if (!s) return null;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : null;
  }

  const slug = (txt) => semAcento(txt).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'imovel';

  /* ---------------- WHATSAPP E CONTATO ---------------- */
  const linkWhats = (msg) => `https://wa.me/${C.whatsapp}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
  const enderecoLinha = `${C.endereco.rua} – ${C.endereco.bairro}, ${C.endereco.cidade}`;
  const linkMapa = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const anosDeMercado = () => new Date().getFullYear() - C.fundacao;

  /* ---------------- HORÁRIO: ABERTO AGORA? ---------------- */
  const paraMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
  function situacaoAtendimento() {
    const agora = new Date();
    const min = agora.getHours() * 60 + agora.getMinutes();
    const hoje = C.horarios.find((h) => h.dias.includes(agora.getDay()));
    if (hoje && min >= paraMin(hoje.abre) && min < paraMin(hoje.fecha)) return { aberto: true, texto: `Aberto agora · até ${hoje.fecha}` };
    return { aberto: false, texto: 'Fechado agora · fale pelo WhatsApp' };
  }

  /* ---------------- PLANILHA (CSV) ---------------- */
  // Leitor de CSV completo: entende aspas, vírgulas e quebras de linha dentro dos campos.
  function lerCSV(texto) {
    const linhas = []; let linha = []; let campo = ''; let aspas = false;
    for (let i = 0; i < texto.length; i++) {
      const c = texto[i];
      if (aspas) {
        if (c === '"') { if (texto[i + 1] === '"') { campo += '"'; i++; } else aspas = false; }
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === ',') { linha.push(campo); campo = ''; }
      else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
      else if (c !== '\r') campo += c;
    }
    if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
    return linhas.filter((l) => l.some((v) => v.trim() !== ''));
  }

  function normalizarFinalidade(f) {
    const s = semAcento(f);
    if (s.includes('alug') || s.includes('loca')) return 'aluguel';
    if (s.includes('lanc')) return 'lancamento';
    return 'venda';
  }
  const NOME_FINALIDADE = { venda: 'Venda', aluguel: 'Aluguel', lancamento: 'Lançamento' };

  function montarImovel(linha, usados) {
    const pega = (...chaves) => { for (const k of chaves) if (linha[k] !== undefined && String(linha[k]).trim() !== '') return String(linha[k]).trim(); return ''; };
    const titulo = pega('titulo', 'title') || 'Imóvel sem título';
    const fotos = pega('foto', 'fotos', 'imagem', 'imagens', 'img')
      .split(/\s*[;|\n]\s*|,\s*(?=https?:)/).map((f) => f.trim()).filter((f) => /^https?:\/\//.test(f) || /^[\w./-]+\.(jpe?g|png|webp|gif)$/i.test(f));
    const desc = pega('descricao', 'desc', 'description');
    const itens = desc.includes('|') ? desc.split('|').map((s) => s.trim()).filter(Boolean) : [];
    const finalidade = normalizarFinalidade(pega('finalidade', 'purpose'));

    let id = pega('codigo', 'id') ? slug(pega('codigo', 'id')) : slug(titulo);
    let n = 2; const base = id;
    while (usados.has(id)) id = `${base}-${n++}`;
    usados.add(id);

    return {
      id,
      codigo: pega('codigo', 'id'),
      titulo,
      tipo: pega('tipo', 'type') || 'Imóvel',
      finalidade,
      finalidadeTexto: NOME_FINALIDADE[finalidade],
      bairro: pega('bairro', 'neighborhood'),
      preco: lerNumero(pega('preco', 'price', 'valor')),
      quartos: lerNumero(pega('quartos', 'beds')) || 0,
      banheiros: lerNumero(pega('banheiros', 'baths')) || 0,
      vagas: lerNumero(pega('vagas', 'garages')) || 0,
      area: lerNumero(pega('area', 'area_m2', 'm2')) || 0,
      condominio: lerNumero(pega('condominio')),
      iptu: lerNumero(pega('iptu')),
      fotos,
      itens,
      descricao: itens.length ? '' : desc,
      destaque: /^(s|sim|x|1|true)$/i.test(pega('destaque')),
    };
  }

  function linhasParaObjetos(linhas) {
    const cab = linhas.shift().map((h) => semAcento(h).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''));
    return linhas.map((l) => Object.fromEntries(cab.map((h, i) => [h, l[i] ?? ''])));
  }

  const CHAVE_CACHE = 'meridional:imoveis:v2';
  let promessa = null;

  // Carrega os imóveis da planilha (guarda por 5 minutos para as páginas abrirem rápido).
  function carregarImoveis() {
    if (promessa) return promessa;
    promessa = (async () => {
      try {
        const guardado = JSON.parse(sessionStorage.getItem(CHAVE_CACHE) || 'null');
        if (guardado && Date.now() - guardado.quando < 5 * 60 * 1000) return { imoveis: guardado.imoveis, origem: 'planilha' };
      } catch (e) { /* sem cache */ }

      try {
        if (!C.planilha) throw new Error('sem planilha');
        const ctrl = new AbortController();
        const prazo = setTimeout(() => ctrl.abort(), 10000);
        const resp = await fetch(C.planilha, { signal: ctrl.signal });
        clearTimeout(prazo);
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const linhas = lerCSV(await resp.text());
        if (linhas.length < 2) throw new Error('planilha vazia');
        const usados = new Set();
        const imoveis = linhasParaObjetos(linhas).map((l) => montarImovel(l, usados)).filter((im) => im.titulo);
        try { sessionStorage.setItem(CHAVE_CACHE, JSON.stringify({ quando: Date.now(), imoveis })); } catch (e) { /* cheio */ }
        return { imoveis, origem: 'planilha' };
      } catch (erro) {
        console.warn('Meridional: usando imóveis de reserva (planilha indisponível).', erro.message);
        const usados = new Set();
        return { imoveis: C.imoveisReserva.map((l) => montarImovel(l, usados)), origem: 'reserva' };
      }
    })();
    return promessa;
  }

  /* ---------------- FAVORITOS (ficam salvos no navegador) ---------------- */
  const CHAVE_FAV = 'meridional:favoritos';
  const favoritos = () => { try { return new Set(JSON.parse(localStorage.getItem(CHAVE_FAV) || '[]')); } catch (e) { return new Set(); } };
  function alternarFavorito(id) {
    const f = favoritos();
    f.has(id) ? f.delete(id) : f.add(id);
    try { localStorage.setItem(CHAVE_FAV, JSON.stringify([...f])); } catch (e) { /* bloqueado */ }
    atualizarFavoritos();
    return f.has(id);
  }
  function atualizarFavoritos() {
    const f = favoritos();
    $$('[data-fav]').forEach((b) => {
      const ativo = f.has(b.dataset.fav);
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-pressed', String(ativo));
      const texto = b.querySelector('span');
      if (texto) texto.textContent = ativo ? 'Salvo' : 'Salvar';
      else b.setAttribute('aria-label', ativo ? 'Remover dos favoritos' : 'Salvar nos favoritos');
    });
    $$('[data-fav-contagem]').forEach((el) => { el.textContent = f.size || ''; el.hidden = !f.size; });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    e.preventDefault();
    const ativo = alternarFavorito(b.dataset.fav);
    avisar(ativo ? 'Salvo nos favoritos' : 'Removido dos favoritos');
  });

  /* ---------------- AVISO RÁPIDO (toast) ---------------- */
  let avisoTimer;
  function avisar(texto) {
    let el = $('#aviso');
    if (!el) { el = document.createElement('div'); el.id = 'aviso'; el.className = 'aviso'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = texto;
    el.classList.add('visivel');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => el.classList.remove('visivel'), 2200);
  }

  /* ---------------- FOTO QUE NÃO CARREGA ---------------- */
  const FOTO_VAZIA = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#efe9e1"/><g fill="none" stroke="#c9bba8" stroke-width="8" stroke-linejoin="round"><path d="M140 160 200 110l60 50"/><path d="M155 150v55h90v-55"/></g></svg>');
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && !img.dataset.semFoto) { img.dataset.semFoto = '1'; img.src = FOTO_VAZIA; }
  }, true);

  /* ---------------- CARTÃO DE IMÓVEL ---------------- */
  function cartao(im) {
    const specs = [
      im.quartos ? `<li>${icone('cama')}${im.quartos} ${im.quartos > 1 ? 'quartos' : 'quarto'}</li>` : '',
      im.banheiros ? `<li>${icone('banho')}${im.banheiros} banh.</li>` : '',
      im.vagas ? `<li>${icone('carro')}${im.vagas} ${im.vagas > 1 ? 'vagas' : 'vaga'}</li>` : '',
      im.area ? `<li>${icone('area')}${formatarArea(im.area)}</li>` : '',
    ].join('');
    const url = `imovel.html?id=${encodeURIComponent(im.id)}`;
    return `
      <article class="cartao-imovel">
        <div class="cartao-foto">
          <img src="${esc(im.fotos[0] || FOTO_VAZIA)}" alt="${esc(im.titulo)}" loading="lazy" decoding="async" />
          <span class="selo selo-${im.finalidade}">${im.finalidadeTexto}</span>
          ${im.fotos.length > 1 ? `<span class="cartao-qtd">${icone('camera')}${im.fotos.length}</span>` : ''}
        </div>
        <button class="botao-fav" type="button" data-fav="${esc(im.id)}" aria-pressed="false" aria-label="Salvar nos favoritos">${icone('coracao')}</button>
        <div class="cartao-corpo">
          <p class="cartao-tipo">${esc(im.tipo)}${im.bairro ? ' · ' + esc(im.bairro) : ''}</p>
          <h3 class="cartao-titulo"><a href="${url}">${esc(im.titulo)}</a></h3>
          ${specs ? `<ul class="specs">${specs}</ul>` : ''}
          <div class="cartao-rodape">
            <p class="preco">${formatarPreco(im)}<small>${sufixoPreco(im)}</small></p>
            <span class="cartao-ver">Ver imóvel ${icone('seta')}</span>
          </div>
        </div>
      </article>`;
  }
  const esqueletos = (n) => Array.from({ length: n }, () => `
    <div class="cartao-imovel esqueleto" aria-hidden="true"><div class="cartao-foto"></div>
      <div class="cartao-corpo"><span></span><span></span><span></span></div></div>`).join('');

  /* ---------------- TOPO E RODAPÉ (iguais em todas as páginas) ---------------- */
  function montarTopo() {
    const topo = $('#topo');
    if (!topo) return;
    const pagina = document.body.dataset.pagina;
    const link = (href, texto, chave) => `<a href="${href}"${chave === pagina ? ' aria-current="page"' : ''}>${texto}</a>`;
    topo.innerHTML = `
      <div class="container topo-inner">
        <a class="marca" href="index.html" aria-label="${esc(C.nome)} — início">
          ${MARCA}<span class="marca-texto"><b>Meridional</b><small>Imóveis · desde ${C.fundacao}</small></span>
        </a>
        <nav class="menu" id="menu" aria-label="Principal">
          ${link('imoveis.html', 'Imóveis', 'imoveis')}
          ${link('imoveis.html?finalidade=venda', 'Comprar')}
          ${link('imoveis.html?finalidade=aluguel', 'Alugar')}
          ${link('index.html#servicos', 'Serviços')}
          ${link('index.html#sobre', 'Sobre')}
          ${link('index.html#contato', 'Contato')}
          <a class="btn btn-escuro menu-cta" href="index.html#anunciar">Anunciar meu imóvel</a>
        </nav>
        <a class="topo-fav" href="imoveis.html?favoritos=1" aria-label="Meus favoritos">${icone('coracao')}<span class="bolinha" data-fav-contagem hidden></span></a>
        <a class="btn btn-escuro topo-cta" href="index.html#anunciar">Anunciar imóvel</a>
        <button class="menu-btn" id="menuBtn" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
      </div>`;

    const btn = $('#menuBtn');
    const fechar = () => { document.body.classList.remove('menu-aberto'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(document.body.classList.toggle('menu-aberto'))));
    $$('#menu a').forEach((a) => a.addEventListener('click', fechar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
    const aoRolar = () => topo.classList.toggle('rolado', window.scrollY > 10);
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();
  }

  function montarRodape() {
    const rod = $('#rodape');
    if (!rod) return;
    const h = C.horarios.map((x) => `${esc(x.texto)}: ${esc(x.abre.replace(':00', 'h'))} às ${esc(x.fecha.replace(':00', 'h'))}`).join('<br>');
    rod.innerHTML = `
      <div class="container rodape-grid">
        <div class="rodape-marca">
          <a class="marca marca-clara" href="index.html">${MARCA}<span class="marca-texto"><b>Meridional</b><small>Imóveis · desde ${C.fundacao}</small></span></a>
          <p>Há ${anosDeMercado()} anos realizando o sonho do imóvel ideal em Uberaba.</p>
          <div class="redes">
            <a href="https://www.instagram.com/${esc(C.instagram)}/" target="_blank" rel="noopener" aria-label="Instagram">${icone('instagram')}</a>
            <a href="${esc(C.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${icone('facebook')}</a>
            <a href="${linkWhats('Olá! Vim pelo site da Meridional.')}" target="_blank" rel="noopener" aria-label="WhatsApp">${icone('whats')}</a>
          </div>
        </div>
        <nav aria-label="Imóveis"><h4>Imóveis</h4>
          <a href="imoveis.html?finalidade=venda">Comprar</a>
          <a href="imoveis.html?finalidade=aluguel">Alugar</a>
          <a href="imoveis.html?finalidade=lancamento">Lançamentos</a>
          <a href="imoveis.html?favoritos=1">Meus favoritos</a>
        </nav>
        <nav aria-label="Empresa"><h4>Empresa</h4>
          <a href="index.html#sobre">Quem somos</a>
          <a href="index.html#servicos">Serviços</a>
          <a href="index.html#bairros">Bairros</a>
          <a href="index.html#anunciar">Anunciar imóvel</a>
        </nav>
        <div><h4>Atendimento</h4>
          <p><a href="tel:${esc(C.telefone.numero)}">${esc(C.telefone.texto)}</a><br>
             <a href="tel:${esc(C.telefonePlantao.numero)}">${esc(C.telefonePlantao.texto)}</a> <small>plantão</small><br>
             <a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p>
          <p>${h}</p>
        </div>
      </div>
      <div class="container rodape-base">
        <span>© ${new Date().getFullYear()} ${esc(C.nome)} · ${esc(C.creci)}</span>
        <span>${esc(enderecoLinha)}</span>
      </div>`;
  }

  function montarWhatsFlutuante() {
    const a = document.createElement('a');
    a.className = 'whats-flutuante';
    a.href = linkWhats('Olá! Vim pelo site da Meridional e gostaria de mais informações.');
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Falar pelo WhatsApp');
    a.innerHTML = icone('whats');
    document.body.appendChild(a);
  }

  /* ---------------- ANIMAÇÕES ---------------- */
  let vigia = null;
  function revelar(raiz = document) {
    const itens = $$('.revelar:not(.visivel)', raiz);
    if (semMovimento || !('IntersectionObserver' in window)) { itens.forEach((el) => el.classList.add('visivel')); return; }
    vigia = vigia || new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('visivel'); vigia.unobserve(en.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    itens.forEach((el) => vigia.observe(el));
  }

  function contar(el, alvo, sufixo = '') {
    if (semMovimento) { el.textContent = alvo.toLocaleString('pt-BR') + sufixo; return; }
    const inicio = performance.now();
    const passo = (agora) => {
      const p = Math.min((agora - inicio) / 1600, 1);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))).toLocaleString('pt-BR') + sufixo;
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }

  // Preenche ícones (data-icone="nome") e "anos de mercado" (data-anos) em qualquer página
  function preencher(raiz = document) {
    $$('[data-icone]', raiz).forEach((el) => { if (!el.firstElementChild) el.innerHTML = icone(el.dataset.icone); });
    $$('[data-anos]', raiz).forEach((el) => { el.textContent = anosDeMercado(); });
  }

  /* ---------------- INICIAR ---------------- */
  montarTopo();
  montarRodape();
  montarWhatsFlutuante();
  preencher();
  atualizarFavoritos();
  revelar();

  return {
    C, $, $$, esc, semAcento, icone, MARCA, FOTO_VAZIA,
    moeda, formatarPreco, sufixoPreco, formatarArea, lerNumero,
    linkWhats, linkMapa, enderecoLinha, anosDeMercado, situacaoAtendimento,
    carregarImoveis, favoritos, atualizarFavoritos, avisar,
    cartao, esqueletos, revelar, contar, preencher, NOME_FINALIDADE,
  };
})();
