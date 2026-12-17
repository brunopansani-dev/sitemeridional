/* PÁGINA INICIAL — normalmente você não precisa mexer aqui. */
(function () {
  'use strict';
  const { C, $, $$, esc, icone, semAcento } = M;

  /* ---------- Faixas de preço da busca (mudam entre comprar e alugar) ---------- */
  const FAIXAS = {
    venda:      [300000, 500000, 800000, 1500000, 3000000],
    lancamento: [300000, 500000, 800000, 1500000, 3000000],
    aluguel:    [1000, 1500, 2500, 4000, 6000],
  };
  // 500000 → "R$ 500 mil" · 1500000 → "R$ 1,5 mi" · 2500 → "R$ 2.500"
  const curto = (v) => v >= 1e6 ? `R$ ${(v / 1e6).toLocaleString('pt-BR')} mi`
    : v >= 1e5 ? `R$ ${v / 1000} mil` : M.moeda.format(v);
  function atualizarFaixas() {
    const fin = $('#busca input[name="finalidade"]:checked').value;
    $('#buscaMax').innerHTML = '<option value="">Sem limite</option>' +
      FAIXAS[fin].map((v) => `<option value="${v}">${curto(v)}</option>`).join('');
  }
  $$('#busca input[name="finalidade"]').forEach((r) => r.addEventListener('change', atualizarFaixas));
  atualizarFaixas();

  // Envia só os campos preenchidos (URL limpa)
  $('#busca').addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = new FormData(e.target);
    const q = new URLSearchParams();
    for (const [k, v] of dados) if (v) q.set(k, v);
    location.href = 'imoveis.html' + (q.toString() ? '?' + q : '');
  });

  /* ---------- Números, serviços, depoimentos ---------- */
  $('#numeros').innerHTML = [{ valor: M.anosDeMercado(), sufixo: '', texto: 'anos de mercado' }, ...C.numeros].map((n) => `
    <div class="numero"><strong data-contar="${Number(n.valor)}" data-sufixo="${esc(n.sufixo)}">${Number(n.valor).toLocaleString('pt-BR')}${esc(n.sufixo)}</strong><span>${esc(n.texto)}</span></div>`).join('');
  const vigiaNumeros = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    $$('[data-contar]', en.target).forEach((el) => M.contar(el, Number(el.dataset.contar), el.dataset.sufixo));
    vigiaNumeros.disconnect();
  }), { threshold: 0.4 });
  vigiaNumeros.observe($('#numeros'));

  $('#listaServicos').innerHTML = C.servicos.map((s, i) => `
    <article class="servico revelar" style="transition-delay:${i * 80}ms">
      <span class="ic-caixa">${icone(s.icone)}</span>
      <h3>${esc(s.titulo)}</h3>
      <p>${esc(s.texto)}</p>
    </article>`).join('');

  $('#listaDepoimentos').innerHTML = C.depoimentos.map((d, i) => `
    <figure class="depoimento revelar" style="transition-delay:${i * 80}ms">
      <div class="estrelas" aria-label="5 estrelas">★★★★★</div>
      <blockquote>“${esc(d.texto)}”</blockquote>
      <figcaption><span class="avatar">${esc(d.nome.charAt(0))}</span><span><b>${esc(d.nome)}</b><small>${esc(d.detalhe)}</small></span></figcaption>
    </figure>`).join('');

  M.revelar();

  /* ---------- Contato ---------- */
  const endereco = `${C.endereco.rua} – ${C.endereco.bairro}, ${C.endereco.cidade}, ${C.endereco.cep}`;
  $('#linkEndereco').textContent = endereco;
  $('#linkEndereco').href = M.linkMapa(`${C.nome}, ${C.endereco.rua}, ${C.endereco.cidade}`);
  $('#telefones').innerHTML = `<a href="tel:${esc(C.telefone.numero)}">${esc(C.telefone.texto)}</a> · <a href="tel:${esc(C.telefonePlantao.numero)}">${esc(C.telefonePlantao.texto)}</a> <small>plantão</small>`;
  $('#linkEmail').textContent = C.email;
  $('#linkEmail').href = 'mailto:' + C.email;
  $('#horarios').innerHTML = C.horarios.map((h) => `${esc(h.texto)}: ${esc(h.abre)} às ${esc(h.fecha)}`).join('<br>');
  $('#mapa').src = 'https://www.google.com/maps?q=' + encodeURIComponent(`${C.endereco.rua}, ${C.endereco.bairro}, ${C.endereco.cidade}`) + '&output=embed';
  const atualizarStatus = () => {
    const s = M.situacaoAtendimento();
    const el = $('#statusAtendimento');
    el.className = 'status-atendimento ' + (s.aberto ? 'aberto' : 'fechado');
    el.textContent = s.texto;
  };
  atualizarStatus();
  setInterval(atualizarStatus, 60000);

  /* ---------- Formulários → WhatsApp ---------- */
  function ligarFormulario(form, montarMensagem) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const erro = $('.form-erro', form);
      if (!form.nome.value.trim()) { erro.hidden = false; form.nome.focus(); return; }
      erro.hidden = true;
      window.open(M.linkWhats(montarMensagem(form)), '_blank', 'noopener');
      M.avisar('Abrindo o WhatsApp…');
    });
  }
  ligarFormulario($('#formAnunciar'), (f) =>
    `Olá! Meu nome é ${f.nome.value.trim()} e quero ${f.objetivo.value.toLowerCase()} meu imóvel.\n` +
    `Tipo: ${f.tipo.value}` + (f.bairro.value.trim() ? `\nBairro: ${f.bairro.value.trim()}` : '') +
    (f.detalhes.value.trim() ? `\nDetalhes: ${f.detalhes.value.trim()}` : ''));
  ligarFormulario($('#formContato'), (f) =>
    `Olá! Vim pelo site da Meridional.\nNome: ${f.nome.value.trim()}` +
    (f.telefone.value.trim() ? `\nTelefone: ${f.telefone.value.trim()}` : '') +
    `\nInteresse: ${f.interesse.value}` + (f.mensagem.value.trim() ? `\nMensagem: ${f.mensagem.value.trim()}` : ''));

  /* ---------- Imóveis (planilha) ---------- */
  $('#listaDestaques').innerHTML = M.esqueletos(3);

  M.carregarImoveis().then(({ imoveis }) => {
    // Destaques: os marcados com "destaque = sim" na planilha; se nenhum, os primeiros
    const marcados = imoveis.filter((im) => im.destaque);
    const destaques = (marcados.length ? marcados : imoveis).slice(0, 6);
    const lista = $('#listaDestaques');
    lista.innerHTML = destaques.length ? destaques.map(M.cartao).join('')
      : '<p class="vazio">Novos imóveis chegando em breve. <a href="#contato">Fale com a gente</a>.</p>';
    M.atualizarFavoritos();

    // Cartão flutuante na foto do topo
    const d = destaques.find((im) => im.fotos.length) || destaques[0];
    if (d) {
      const a = $('#heroDestaque');
      a.href = `imovel.html?id=${encodeURIComponent(d.id)}`;
      a.innerHTML = `${d.fotos[0] ? `<img src="${esc(d.fotos[0])}" alt="" />` : ''}
        <span><small>Em destaque · ${esc(d.bairro || d.tipo)}</small><b>${esc(d.titulo)}</b><em>${M.formatarPreco(d)}${M.sufixoPreco(d)}</em></span>`;
      a.hidden = false;
    }

    // Opções da busca a partir dos imóveis cadastrados
    const unicos = (campo) => [...new Set(imoveis.map((im) => im[campo]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    $('#buscaTipo').insertAdjacentHTML('beforeend', unicos('tipo').map((v) => `<option>${esc(v)}</option>`).join(''));
    $('#buscaBairro').insertAdjacentHTML('beforeend', [...new Set([...unicos('bairro'), ...C.bairros])].sort((a, b) => a.localeCompare(b, 'pt-BR')).map((v) => `<option>${esc(v)}</option>`).join(''));

    // Bairros com a quantidade de imóveis disponíveis
    const contagem = {};
    imoveis.forEach((im) => { const k = semAcento(im.bairro); contagem[k] = (contagem[k] || 0) + 1; });
    const bairros = [...new Set([...C.bairros, ...unicos('bairro')])];
    $('#listaBairros').innerHTML = bairros.map((b) => {
      const n = contagem[semAcento(b)] || 0;
      return `<a class="pilula${n ? ' com-imoveis' : ''}" href="imoveis.html?bairro=${encodeURIComponent(b)}">${esc(b)}${n ? `<span>${n}</span>` : ''}</a>`;
    }).join('');
  });
})();
