/* PÁGINA DO IMÓVEL — normalmente você não precisa mexer aqui. */
(function () {
  'use strict';
  const { C, $, esc, icone, semAcento } = M;
  const caixa = $('#imovel');
  const id = new URLSearchParams(location.search).get('id') || '';

  M.carregarImoveis().then(({ imoveis }) => {
    const im = imoveis.find((x) => x.id === id) || imoveis.find((x) => x.id === decodeURIComponent(id));
    if (!im) return naoEncontrado();
    montar(im);
    parecidos(im, imoveis);
  });

  function naoEncontrado() {
    document.title = 'Imóvel não encontrado | Imobiliária Meridional';
    caixa.innerHTML = `
      <div class="vazio-caixa vazio-pagina">
        <span class="ic-caixa">${icone('casa')}</span>
        <h1>Esse imóvel não está mais disponível</h1>
        <p>Ele pode ter sido vendido ou alugado. Veja os outros imóveis ou fale com um corretor: a gente encontra algo parecido para você.</p>
        <div class="vazio-acoes">
          <a class="btn btn-escuro" href="imoveis.html">Ver todos os imóveis</a>
          <a class="btn btn-laranja" href="${M.linkWhats('Olá! Vi um imóvel no site que não está mais disponível. Podem me indicar outros parecidos?')}" target="_blank" rel="noopener">${icone('whats')}Falar com um corretor</a>
        </div>
      </div>`;
  }

  function montar(im) {
    const preco = M.formatarPreco(im) + M.sufixoPreco(im);
    document.title = `${im.titulo}${im.bairro && semAcento(im.bairro) !== semAcento(im.titulo) ? ' – ' + im.bairro : ''} | Imobiliária Meridional`;
    const meta = document.querySelector('meta[name="description"]');
    meta.content = `${im.tipo} ${im.finalidade === 'aluguel' ? 'para alugar' : 'à venda'}${im.bairro ? ' no bairro ' + im.bairro : ''}, Uberaba - MG. ${preco}. ${[im.quartos && im.quartos + ' quartos', im.area && M.formatarArea(im.area)].filter(Boolean).join(', ')}.`;

    const fotos = im.fotos.length ? im.fotos : [M.FOTO_VAZIA];
    const ficha = [
      ['cama', im.quartos, im.quartos > 1 ? 'Quartos' : 'Quarto'],
      ['banho', im.banheiros, im.banheiros > 1 ? 'Banheiros' : 'Banheiro'],
      ['carro', im.vagas, im.vagas > 1 ? 'Vagas' : 'Vaga'],
      ['area', im.area && M.formatarArea(im.area), 'Área'],
    ].filter((f) => f[1]);
    const custos = [
      im.condominio && ['Condomínio', M.moeda.format(im.condominio) + '/mês'],
      im.iptu && ['IPTU', M.moeda.format(im.iptu) + '/ano'],
    ].filter(Boolean);
    const msg = `Olá! Tenho interesse no imóvel "${im.titulo}"${im.bairro ? ' (' + im.bairro + ')' : ''}, anunciado por ${preco}. Ainda está disponível?\n${location.href}`;
    const msgVisita = `Olá! Gostaria de agendar uma visita ao imóvel "${im.titulo}"${im.bairro ? ' (' + im.bairro + ')' : ''}.\n${location.href}`;
    const busca = `imoveis.html?finalidade=${im.finalidade}${im.bairro ? '&bairro=' + encodeURIComponent(im.bairro) : ''}`;

    caixa.innerHTML = `
      <nav class="trilha" aria-label="Você está em">
        <a href="index.html">Início</a><span>/</span><a href="imoveis.html">Imóveis</a><span>/</span>
        ${im.bairro ? `<a href="${busca}">${esc(im.bairro)}</a><span>/</span>` : ''}<span aria-current="page">${esc(im.titulo)}</span>
      </nav>

      <div class="detalhe-cabeca">
        <div>
          <p class="cartao-tipo"><span class="selo selo-${im.finalidade}">${im.finalidadeTexto}</span>${esc(im.tipo)}${im.codigo ? ' · Cód. ' + esc(im.codigo) : ''}</p>
          <h1 class="titulo">${esc(im.titulo)}</h1>
          ${im.bairro ? `<p class="detalhe-local">${icone('pino')}${esc(im.bairro)}, Uberaba - MG</p>` : ''}
        </div>
        <div class="detalhe-acoes">
          <button class="btn btn-contorno btn-icone" type="button" id="compartilhar">${icone('compartilhar')}<span>Compartilhar</span></button>
          <button class="btn btn-contorno btn-icone botao-fav-texto" type="button" data-fav="${esc(im.id)}" aria-pressed="false">${icone('coracao')}<span>Salvar</span></button>
        </div>
      </div>

      <div class="galeria${fotos.length === 1 ? ' galeria-uma' : ''}" id="galeria">
        <button class="galeria-principal" type="button" data-foto="0" aria-label="Ver fotos em tela cheia">
          <img src="${esc(fotos[0])}" alt="${esc(im.titulo)} — foto 1" fetchpriority="high" />
        </button>
        ${fotos.slice(1, 5).map((f, i) => `
          <button class="galeria-mini" type="button" data-foto="${i + 1}" aria-label="Ver foto ${i + 2}">
            <img src="${esc(f)}" alt="" loading="lazy" decoding="async" />
            ${i === 3 && fotos.length > 5 ? `<span class="galeria-mais">+${fotos.length - 5} fotos</span>` : ''}
          </button>`).join('')}
        ${fotos.length > 1 ? `<button class="galeria-todas" type="button" data-foto="0">${icone('expandir')}Ver as ${fotos.length} fotos</button>` : ''}
      </div>

      <div class="detalhe-grid">
        <div class="detalhe-info">
          ${ficha.length ? `<ul class="ficha">${ficha.map(([ic, v, r]) => `<li>${icone(ic)}<b>${esc(v)}</b><span>${r}</span></li>`).join('')}</ul>` : ''}

          ${im.itens.length ? `
          <section class="bloco">
            <h2>Características</h2>
            <ul class="caracteristicas">${im.itens.map((t) => `<li>${icone('check')}${esc(t)}</li>`).join('')}</ul>
          </section>` : ''}

          ${im.descricao ? `
          <section class="bloco">
            <h2>Sobre o imóvel</h2>
            <p class="descricao">${esc(im.descricao).replace(/\n/g, '<br>')}</p>
          </section>` : ''}

          ${im.finalidade !== 'aluguel' && im.preco ? `
          <section class="bloco simulador" id="simulador">
            <h2>${icone('calculadora')}Simule o financiamento</h2>
            <div class="sim-campos">
              <label class="campo"><span>Entrada</span><input id="simEntrada" inputmode="numeric" /></label>
              <label class="campo"><span>Prazo</span>
                <select id="simPrazo">${[120, 180, 240, 300, 360, 420].map((m) => `<option value="${m}"${m === C.simulador.prazoMeses ? ' selected' : ''}>${m / 12} anos</option>`).join('')}</select>
              </label>
              <label class="campo"><span>Juros ao ano</span><input id="simJuros" inputmode="decimal" value="${String(C.simulador.jurosAnual).replace('.', ',')}" /></label>
            </div>
            <div class="sim-resultado">
              <div><small>Valor financiado</small><b id="simFinanciado">—</b></div>
              <div><small>1ª parcela (aprox.)</small><b id="simParcela">—</b></div>
            </div>
            <p class="nota">Simulação pela tabela Price, sem seguros e taxas. É só uma estimativa: o valor real depende do banco e da análise de crédito.</p>
          </section>` : ''}

          ${im.bairro ? `
          <section class="bloco">
            <h2>Localização</h2>
            <p class="texto-suave">${esc(im.bairro)}, Uberaba - MG. O endereço exato é informado pelo corretor.</p>
            <div class="mapa"><iframe title="Mapa do bairro ${esc(im.bairro)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=${encodeURIComponent(im.bairro + ', Uberaba - MG')}&output=embed"></iframe></div>
          </section>` : ''}
        </div>

        <aside class="detalhe-lateral">
          <div class="caixa-preco">
            <small>${im.finalidade === 'aluguel' ? 'Aluguel' : 'Valor de venda'}</small>
            <p class="preco preco-grande">${M.formatarPreco(im)}<small>${M.sufixoPreco(im)}</small></p>
            ${im.area && im.preco && im.finalidade !== 'aluguel' ? `<p class="preco-m2">${M.moeda.format(im.preco / im.area)} por m²</p>` : ''}
            ${custos.length ? `<dl class="custos">${custos.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
            <a class="btn btn-laranja btn-grande" href="${M.linkWhats(msg)}" target="_blank" rel="noopener">${icone('whats')}Tenho interesse</a>
            <a class="btn btn-contorno btn-grande" href="${M.linkWhats(msgVisita)}" target="_blank" rel="noopener">${icone('relogio')}Agendar visita</a>
            <a class="btn btn-texto" href="tel:${esc(C.telefone.numero)}">${icone('telefone')}${esc(C.telefone.texto)}</a>
          </div>
          <p class="status-atendimento ${M.situacaoAtendimento().aberto ? 'aberto' : 'fechado'}">${M.situacaoAtendimento().texto}</p>
        </aside>
      </div>

      <div class="barra-celular">
        <div><small>${im.finalidadeTexto}</small><b>${M.formatarPreco(im)}${M.sufixoPreco(im)}</b></div>
        <a class="btn btn-laranja" href="${M.linkWhats(msg)}" target="_blank" rel="noopener">${icone('whats')}Tenho interesse</a>
      </div>`;

    document.body.classList.add('com-barra');
    M.atualizarFavoritos();
    ligarGaleria(fotos, im.titulo);
    ligarCompartilhar(im);
    if ($('#simulador')) ligarSimulador(im.preco);
  }

  /* ---------- Galeria em tela cheia ---------- */
  function ligarGaleria(fotos, titulo) {
    const tela = $('#telaCheia');
    const img = $('#tcFoto');
    let atual = 0;
    let voltarFoco = null;
    const unica = fotos.length < 2;
    $('#tcAnt').hidden = unica;
    $('#tcProx').hidden = unica;

    const mostrar = (i) => {
      atual = (i + fotos.length) % fotos.length;
      img.src = fotos[atual];
      img.alt = `${titulo} — foto ${atual + 1}`;
      $('#tcLegenda').textContent = `${atual + 1} / ${fotos.length}`;
      // já baixa a próxima para não piscar
      if (!unica) new Image().src = fotos[(atual + 1) % fotos.length];
    };
    const abrir = (i) => {
      voltarFoco = document.activeElement;
      mostrar(i);
      tela.hidden = false;
      document.body.classList.add('travado');
      $('#tcFechar').focus();
    };
    const fechar = () => {
      tela.hidden = true;
      document.body.classList.remove('travado');
      if (voltarFoco) voltarFoco.focus();
    };

    $('#galeria').addEventListener('click', (e) => {
      const b = e.target.closest('[data-foto]');
      if (b) abrir(Number(b.dataset.foto));
    });
    $('#tcFechar').addEventListener('click', fechar);
    $('#tcAnt').addEventListener('click', () => mostrar(atual - 1));
    $('#tcProx').addEventListener('click', () => mostrar(atual + 1));
    tela.addEventListener('click', (e) => { if (e.target === tela) fechar(); });
    document.addEventListener('keydown', (e) => {
      if (tela.hidden) return;
      if (e.key === 'Escape') fechar();
      else if (e.key === 'ArrowLeft') mostrar(atual - 1);
      else if (e.key === 'ArrowRight') mostrar(atual + 1);
      else if (e.key === 'Tab') { // mantém o foco dentro da tela cheia
        const foco = [...tela.querySelectorAll('button:not([hidden])')];
        const i = foco.indexOf(document.activeElement);
        e.preventDefault();
        foco[(i + (e.shiftKey ? -1 : 1) + foco.length) % foco.length].focus();
      }
    });
    // arrastar para o lado no celular
    let x0 = null;
    tela.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    tela.addEventListener('touchend', (e) => {
      if (x0 === null || unica) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Compartilhar ---------- */
  function ligarCompartilhar(im) {
    $('#compartilhar').addEventListener('click', async () => {
      const dados = { title: im.titulo, text: `${im.titulo} — ${M.formatarPreco(im)}${M.sufixoPreco(im)} | Imobiliária Meridional`, url: location.href };
      if (navigator.share) {
        try { await navigator.share(dados); } catch (e) { /* cancelou */ }
        return;
      }
      try { await navigator.clipboard.writeText(location.href); M.avisar('Link copiado!'); }
      catch (e) { window.prompt('Copie o link do imóvel:', location.href); }
    });
  }

  /* ---------- Simulador (tabela Price) ---------- */
  function ligarSimulador(preco) {
    const entrada = $('#simEntrada');
    entrada.value = Math.round(preco * C.simulador.entradaPercentual / 100).toLocaleString('pt-BR');
    const calcular = () => {
      const e = Math.min(M.lerNumero(entrada.value) || 0, preco);
      const n = Number($('#simPrazo').value);
      const jurosAno = (M.lerNumero($('#simJuros').value) ?? C.simulador.jurosAnual) / 100;
      const i = Math.pow(1 + jurosAno, 1 / 12) - 1;
      const pv = preco - e;
      const parcela = pv <= 0 ? 0 : i > 0 ? pv * i / (1 - Math.pow(1 + i, -n)) : pv / n;
      $('#simFinanciado').textContent = M.moeda.format(Math.max(pv, 0));
      $('#simParcela').textContent = pv <= 0 ? '—' : M.moeda.format(parcela);
    };
    ['input', 'change'].forEach((ev) => $('#simulador').addEventListener(ev, calcular));
    entrada.addEventListener('blur', () => { const v = M.lerNumero(entrada.value); entrada.value = v ? v.toLocaleString('pt-BR') : '0'; });
    calcular();
  }

  /* ---------- Imóveis parecidos ---------- */
  function parecidos(im, todos) {
    const pontos = (x) => (x.finalidade === im.finalidade ? 3 : 0) + (semAcento(x.tipo) === semAcento(im.tipo) ? 2 : 0)
      + (semAcento(x.bairro) === semAcento(im.bairro) ? 2 : 0)
      + (im.preco && x.preco && Math.abs(x.preco - im.preco) / im.preco < 0.4 ? 1 : 0);
    const lista = todos.filter((x) => x.id !== im.id).sort((a, b) => pontos(b) - pontos(a)).slice(0, 3);
    if (!lista.length) return;
    $('#listaParecidos').innerHTML = lista.map(M.cartao).join('');
    $('#parecidos').hidden = false;
    M.atualizarFavoritos();
  }
})();
