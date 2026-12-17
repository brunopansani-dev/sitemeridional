/* =====================================================================
   CONTEÚDO DO SITE — IMOBILIÁRIA MERIDIONAL
   ---------------------------------------------------------------------
   • OS IMÓVEIS vêm da planilha do Google (veja "planilha" abaixo).
     Para cadastrar, editar ou tirar um imóvel, mexa só na planilha:
     o site se atualiza sozinho, sem precisar publicar nada.
   • Todo o resto (telefones, endereço, horários, textos, bairros,
     depoimentos) fica neste arquivo.

   Regras rápidas:
   • Textos ficam entre aspas simples: 'assim'.
   • Cada item de uma lista termina com vírgula.
   • Para tirar um item, apague o bloco { ... } inteiro (com a vírgula).
   ===================================================================== */

const MERIDIONAL = {

  /* ---------- PLANILHA DE IMÓVEIS ----------
     Link da planilha publicada como CSV
     (Arquivo › Compartilhar › Publicar na Web › formato CSV).
     Colunas usadas: titulo, tipo, finalidade, bairro, preco, quartos,
     banheiros, vagas, area, foto, descricao
     Opcionais: destaque (sim), condominio, iptu, codigo              */
  planilha: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSla4z7ON90w-2fh70dhyQBlgWvJcGyr4K4szjKT2e7NBWsemugevcgkadlGizg2NgtWs-o96iU6_vv/pub?output=csv',

  /* ---------- EMPRESA ---------- */
  nome: 'Imobiliária Meridional',
  fundacao: 1990,                 // os "anos de mercado" são calculados sozinhos
  creci: 'CRECI-MG',
  cidade: 'Uberaba - MG',

  /* ---------- CONTATO ----------
     WhatsApp: só números, com 55 + DDD + número.                       */
  whatsapp: '553499604600',
  telefone:       { texto: '(34) 3312-6702',  numero: '+553433126702' },
  telefonePlantao:{ texto: '(34) 99960-4600', numero: '+5534999604600' },
  email: 'meridionaluberaba@gmail.com',
  instagram: 'meridionaluberaba',            // sem o @
  facebook: 'https://www.facebook.com/Meridional-178539326352585',

  endereco: {
    rua: 'Praça Dom Eduardo, 470',
    bairro: 'Mercês',
    cidade: 'Uberaba - MG',
    cep: '38060-280',
  },

  /* ---------- HORÁRIO DE ATENDIMENTO ----------
     dia: 0 = domingo, 1 = segunda ... 6 = sábado                      */
  horarios: [
    { dias: [1, 2, 3, 4, 5], abre: '08:00', fecha: '18:00', texto: 'Segunda a sexta' },
    { dias: [6],             abre: '08:00', fecha: '12:00', texto: 'Sábado' },
  ],

  /* ---------- NÚMEROS ---------- */
  numeros: [
    { valor: 3200, sufixo: '+', texto: 'imóveis vendidos' },
    { valor: 60,   sufixo: '+', texto: 'bairros atendidos' },
    { valor: 10,   sufixo: 'M+', texto: 'visualizações no site' },
  ],

  /* ---------- SERVIÇOS ----------
     Ícones: chave, casa, predio, grafico, contrato, escudo           */
  servicos: [
    { icone: 'casa',     titulo: 'Compra e venda',     texto: 'Avaliação de mercado, divulgação estratégica e suporte jurídico do primeiro contato até a escritura.' },
    { icone: 'chave',    titulo: 'Locação',            texto: 'Selecionamos inquilinos, cuidamos dos contratos e da administração para o proprietário ficar tranquilo.' },
    { icone: 'predio',   titulo: 'Lançamentos',        texto: 'Acesso aos lançamentos de Uberaba com condições de pré-lançamento e acompanhamento do investimento.' },
    { icone: 'grafico',  titulo: 'Avaliação pericial', texto: 'Laudos técnicos com perito credenciado para inventários, financiamentos e processos judiciais.' },
  ],

  /* ---------- BAIRROS ATENDIDOS ----------
     Clicar num bairro abre o catálogo filtrado por ele.               */
  bairros: [
    'Damha I', 'Damha II', 'Damha III', 'Cidade Jardim', 'Centro', 'Jockey Parque',
    'Parque das Américas', 'Olinda', 'Univerdecidade', 'Universitário', 'Alphaville',
    'Beija Flor', 'Boa Vista', 'Fabrício', 'Flamboyant', 'Mercês', 'Parque dos Buritis',
    'Lourdes', 'São Benedito', 'Santa Marta', 'Santa Maria', 'Abadia', 'Pacaembu',
    'Terra Nova', 'Umuarama', 'Vila Olímpica', 'Jardim do Lago', 'Estados Unidos',
    'Parque Mirante', 'Copacabana', 'Zona Rural',
  ],

  /* ---------- DEPOIMENTOS ----------
     Dica: use avaliações reais do Google, com autorização do cliente. */
  depoimentos: [
    { nome: 'Carla Mendonça',  detalhe: 'Compradora · Damha I',       texto: 'Encontrei meu apartamento dos sonhos com a ajuda da Meridional. Atendimento impecável e muita transparência em todo o processo.' },
    { nome: 'Ricardo Fonseca', detalhe: 'Proprietário · Centro',      texto: 'Alugo meu imóvel pela Meridional há 5 anos e nunca tive preocupação. Eles cuidam de tudo com muita responsabilidade.' },
    { nome: 'Ana Paula Sousa', detalhe: 'Vendedora · Cidade Jardim',  texto: 'Vendemos nossa casa em menos de 30 dias pelo preço certo. A equipe conhece muito bem o mercado de Uberaba.' },
  ],

  /* ---------- SIMULADOR DE FINANCIAMENTO (página do imóvel) ---------- */
  simulador: {
    entradaPercentual: 20,   // %
    jurosAnual: 11,          // % ao ano (valor de referência)
    prazoMeses: 360,
  },

  /* ---------- IMÓVEIS DE RESERVA ----------
     Aparecem só se a planilha estiver fora do ar.                      */
  imoveisReserva: [
    {
      titulo: 'Edifício Giovana', tipo: 'Apartamento', finalidade: 'Venda', bairro: 'Santa Maria',
      preco: 1200000, quartos: 3, banheiros: 4, vagas: 3, area: 154,
      foto: 'https://www.meridional.imb.br/imoveis/2912/1(34).jpeg',
      descricao: '3 Suítes | Portaria 24H | 2 Elevadores | Academia | Espaço Kids | Salão de Festa | Ar Condicionado | Piso em Porcelanato',
    },
    {
      titulo: 'Damha III', tipo: 'Casa', finalidade: 'Venda', bairro: 'Damha III',
      preco: 2300000, quartos: 3, banheiros: 5, vagas: 2, area: 392.67,
      foto: 'https://www.meridional.imb.br/mini_gd.php?img=3233/1(51)-Copia.jpeg',
      descricao: 'Escritório | Cozinha Planejada | Portaria 24H | Condomínio Fechado com Piscina, Academia e Campo Society',
    },
    {
      titulo: 'Residencial Rodolfo Lírio', tipo: 'Apartamento', finalidade: 'Venda', bairro: 'Abadia',
      preco: 400000, quartos: 2, banheiros: 2, vagas: 1, area: 58,
      foto: 'https://www.meridional.imb.br/mini_gd.php?img=3073/2.jpeg',
      descricao: '1 Elevador | 1 Suíte | Mobiliado | Cooktop | Portaria Virtual 24H | Garagem Coberta',
    },
  ],
};
