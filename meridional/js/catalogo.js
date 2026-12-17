/* CATÁLOGO DE IMÓVEIS — normalmente você não precisa mexer aqui. */
(function () {
  'use strict';
  const { $, $$, esc, semAcento } = M;

  const POR_PAGINA = 12;
  const form = $('#filtros');
  const resultados = $('#resultados');
  let imoveis = [];
  let mostrando = POR_PAGINA;

  resultados.innerHTML = M.esqueletos(6);

  /* ---------- Ler e gravar filtros no endereço da página ---------- */
  function lerFiltros() {
    const f = new FormData(form);
    return {
      q: (f.get('q') || '').trim(),
      finalidade: f.get('finalidade') || '',
      tipo: f.get('tipo') || '',
      bairro: f.get('bairro') || '',
      min: M.lerNumero(f.get('min')),
      max: M.lerNumero(f.get('max')),
      quartos: Number(f.get('quartos') || 0),
      favoritos: f.get('favoritos') === '1',
      ordem: $('#ordem').value,
    };
  }

  function gravarNoEndereco(fl) {
    const q = new URLSearchParams();
    if (fl.q) q.set('q', fl.q);
    if (fl.finalidade) q.set('finalidade', fl.finalidade);
    if (fl.tipo) q.set('tipo', fl.tipo);
    if (fl.bairro) q.set('bairro', fl.bairro);
    if (fl.min) q.set('min', fl.min);
    if (fl.max) q.set('max', fl.max);
    if (fl.quartos) q.set('quartos', fl.quartos);
    if (fl.favoritos) q.set('favoritos', '1');
    if (fl.ordem !== 'relevancia') q.set('ordem', fl.ordem);
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }

  function garantirOpcao(select, valor) {
    if (!valor) return;
    const existe = [...select.options].find((o) => semAcento(o.value) === semAcento(valor));
    if (existe) select.value = existe.value;
    else { select.insertAdjacentHTML('beforeend', `<option>${esc(valor)}</option>`); select.value = valor; }
  }

  function aplicarEndereco() {
    const p = new URLSearchParams(location.search);
    form.q.value = p.get('q') || '';
    const marcar = (nome, valor) => { const r = $(`input[name="${nome}"][value="${valor || ''}"]`, form); if (r) r.checked = true; };
    marcar('finalidade', p.get('finalidade'));
    marcar('quartos', p.get('quartos'));
    garantirOpcao($('#filtroTipo'), p.get('tipo'));
    garantirOpcao($('#filtroBairro'), p.get('bairro'));
    form.min.value = p.get('min') ? Number(p.get('min')).toLocaleString('pt-BR') : '';
    form.max.value = p.get('max') ? Number(p.get('max')).toLocaleString('pt-BR') : '';
    form.favoritos.checked = p.get('favoritos') === '1';
    if (p.get('ordem')) $('#ordem').value = p.get('ordem');
  }

  /* ---------- Filtrar e ordenar ---------- */
  function filtrar(fl) {
    const favs = M.favoritos();
    const termo = semAcento(fl.q);
    let lista = imoveis.filter((im) => {
      if (fl.finalidade && im.finalidade !== fl.finalidade) return false;
      if (fl.tipo && semAcento(im.tipo) !== semAcento(fl.tipo)) return false;
      if (fl.bairro && semAcento(im.bairro) !== semAcento(fl.bairro)) return false;
      if (fl.min && !(im.preco >= fl.min)) return false;
      if (fl.max && !(im.preco && im.preco <= fl.max)) return false;
      if (fl.quartos && im.quartos < fl.quartos) return false;
      if (fl.favoritos && !favs.has(im.id)) return false;
      if (termo) {
        const texto = semAcento([im.titulo, im.bairro, im.tipo, im.codigo, ...im.itens].join(' '));
        if (!termo.split(/\s+/).every((p) => texto.includes(p))) return false;
      }
      return true;
    });
    const porPreco = (a, b, dir) => (a.preco == null) - (b.preco == null) || dir * ((a.preco || 0) - (b.preco || 0));
    if (fl.ordem === 'menor') lista = lista.sort((a, b) => porPreco(a, b, 1));
    else if (fl.ordem === 'maior') lista = lista.sort((a, b) => porPreco(a, b, -1));
    else if (fl.ordem === 'area') lista = lista.sort((a, b) => b.area - a.area);
    else lista = lista.sort((a, b) => b.destaque - a.destaque);
    return lista;
  }

  /* ---------- Textos do topo ---------- */
  function titulo(fl) {
    if (fl.favoritos) return 'Meus favoritos';
    const tipo = fl.tipo ? (fl.tipo.endsWith('o') || fl.tipo.endsWith('a') ? fl.tipo + 's' : fl.tipo) : 'Imóveis';
    const fin = { venda: ' à venda', aluguel: ' para alugar', lancamento: ' em lançamento' }[fl.finalidade] || '';
    return `${tipo}${fin}${fl.bairro ? ' no bairro ' + fl.bairro : ' em Uberaba'}`;
  }

  function contarFiltros(fl) {
    return [fl.q, fl.finalidade, fl.tipo, fl.bairro, fl.min, fl.max, fl.quartos, fl.favoritos].filter(Boolean).length;
  }

  /* ---------- Mostrar ---------- */
  function atualizar(voltarAoTopo) {
    const fl = lerFiltros();
    gravarNoEndereco(fl);
    const lista = filtrar(fl);

    const h1 = titulo(fl);
    $('#tituloCatalogo').textContent = h1;
    document.title = `${h1} | Imobiliária Meridional`;
    $('#resumo').textContent = lista.length
      ? `${lista.length} ${lista.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}`
      : 'Nenhum imóvel encontrado';

    const n = contarFiltros(fl);
    $('#qtdFiltros').textContent = n;
    $('#qtdFiltros').hidden = !n;

    const visiveis = lista.slice(0, mostrando);
    resultados.innerHTML = visiveis.map(M.cartao).join('') + (lista.length > mostrando
      ? `<div class="mais"><button class="btn btn-contorno" type="button" id="carregarMais">Mostrar mais ${Math.min(POR_PAGINA, lista.length - mostrando)} imóveis</button></div>` : '');
    $('#vazio').hidden = lista.length > 0;
    resultados.hidden = lista.length === 0;

    const resumo = [fl.finalidade && M.NOME_FINALIDADE[fl.finalidade], fl.tipo, fl.bairro && `no bairro ${fl.bairro}`, fl.quartos && `${fl.quartos}+ quartos`, fl.max && `até ${M.moeda.format(fl.max)}`].filter(Boolean).join(', ');
    $('#pedirCorretor').href = M.linkWhats(`Olá! Procuro um imóvel${resumo ? ' (' + resumo + ')' : ''} e não encontrei no site. Podem me ajudar?`);

    M.atualizarFavoritos();
    if (voltarAoTopo && window.scrollY > 300) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Reaplica ao mexer em qualquer filtro (a busca por texto espera a pessoa parar de digitar)
  let espera;
  form.addEventListener('input', (e) => {
    mostrando = POR_PAGINA;
    clearTimeout(espera);
    espera = setTimeout(() => atualizar(false), e.target.name === 'q' ? 250 : 0);
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  $('#ordem').addEventListener('change', () => atualizar(false));

  // Formata os campos de preço enquanto digita: 500000 → 500.000
  ['min', 'max'].forEach((nome) => form[nome].addEventListener('blur', () => {
    const v = M.lerNumero(form[nome].value);
    form[nome].value = v ? v.toLocaleString('pt-BR') : '';
  }));

  const limpar = () => {
    form.reset();
    $('#ordem').value = 'relevancia';
    mostrando = POR_PAGINA;
    setTimeout(() => atualizar(true), 0);
  };
  form.addEventListener('reset', () => { mostrando = POR_PAGINA; setTimeout(() => atualizar(true), 0); });
  $('#limparVazio').addEventListener('click', limpar);

  resultados.addEventListener('click', (e) => {
    if (e.target.id === 'carregarMais') { mostrando += POR_PAGINA; atualizar(false); }
  });

  // Ao desmarcar um favorito com o filtro "Só favoritos" ligado, ele sai da lista
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-fav]') && form.favoritos.checked) setTimeout(() => atualizar(false), 0);
  });

  /* ---------- Painel de filtros no celular ---------- */
  const abrir = $('#abrirFiltros');
  const fundo = $('#fundoFiltros');
  function painel(aberto) {
    document.body.classList.toggle('filtros-abertos', aberto);
    abrir.setAttribute('aria-expanded', String(aberto));
    fundo.hidden = !aberto;
    if (aberto) form.querySelector('input, select').focus();
  }
  abrir.addEventListener('click', () => painel(true));
  $('#fecharFiltros').addEventListener('click', () => painel(false));
  $('#verResultados').addEventListener('click', () => painel(false));
  fundo.addEventListener('click', () => painel(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') painel(false); });

  /* ---------- Começar ---------- */
  $('#ordem').insertAdjacentHTML('afterbegin', '<option value="relevancia">Relevância</option>');
  $('#ordem').querySelector('[value="recentes"]').remove();
  $('#ordem').value = 'relevancia';

  M.carregarImoveis().then((r) => {
    imoveis = r.imoveis;
    const unicos = (campo) => [...new Set(imoveis.map((im) => im[campo]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    $('#filtroTipo').insertAdjacentHTML('beforeend', unicos('tipo').map((v) => `<option>${esc(v)}</option>`).join(''));
    $('#filtroBairro').insertAdjacentHTML('beforeend', unicos('bairro').map((v) => `<option>${esc(v)}</option>`).join(''));
    aplicarEndereco();
    atualizar(false);
  });
})();
