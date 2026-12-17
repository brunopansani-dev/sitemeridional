# Site da Imobiliária Meridional: como editar

Site em HTML, CSS e JavaScript puros. Não tem instalação nem "build": edite, salve e publique.

## 1. Imóveis: pela planilha do Google

Os imóveis **não ficam no código**. Eles vêm da planilha do Google que já é usada hoje.
Para cadastrar, alterar ou tirar um imóvel, edite a planilha. Em até 5 minutos o site mostra a mudança, sem publicar nada.

| Coluna | O que colocar | Exemplo |
|---|---|---|
| `titulo` | Nome do imóvel | Edifício Giovana |
| `tipo` | Casa, Apartamento, Terreno, Sala comercial… | Apartamento |
| `finalidade` | Venda, Aluguel ou Lançamento | Venda |
| `bairro` | Bairro | Santa Maria |
| `preco` | Valor (com ou sem pontos). Vazio = "Consulte" | 1.200.000 |
| `quartos`, `banheiros`, `vagas` | Números | 3 |
| `area` | Área em m² (vírgula pode) | 392,67 |
| `foto` | Links das fotos separados por `;` (a primeira é a capa) | https://…/1.jpg; https://…/2.jpg |
| `descricao` | Características separadas por `\|` **ou** um texto corrido | 3 Suítes \| Portaria 24H \| Academia |

Colunas **opcionais**, que você pode criar na planilha quando quiser:

| Coluna | Para que serve |
|---|---|
| `destaque` | Escreva `sim` para o imóvel aparecer em "Imóveis em destaque" na página inicial. Sem nenhum marcado, aparecem os 6 primeiros. |
| `codigo` | Código de referência. Aparece no anúncio e deixa o link do imóvel fixo mesmo se o título mudar. |
| `condominio` | Valor mensal do condomínio |
| `iptu` | Valor anual do IPTU |

> A planilha precisa continuar **publicada na Web como CSV** (Arquivo › Compartilhar › Publicar na Web).
> Se trocar de planilha, cole o novo link em `planilha:` no `conteudo.js`.
> Se a planilha sair do ar, o site mostra os `imoveisReserva` do `conteudo.js` e não quebra.

## 2. Textos e contatos: `conteudo.js`

Tudo o que não é imóvel está no arquivo `conteudo.js`:

- WhatsApp, telefones, e-mail, Instagram, Facebook e endereço
- horário de atendimento (o selo "Aberto agora / Fechado agora" é calculado a partir dele)
- números (imóveis vendidos, bairros…); os "anos de mercado" são calculados sozinhos a partir de 1990
- serviços, bairros atendidos e depoimentos
- valores padrão do simulador de financiamento

Regras: textos entre aspas simples `'assim'`, e cada item da lista termina com vírgula.

## 3. Cores: `css/style.css`

As cores estão no início do arquivo (`--laranja`, `--tinta`, `--creme`…). Mudando ali, muda o site inteiro.

## 4. Páginas

| Arquivo | Página |
|---|---|
| `index.html` | Início: busca, destaques, sobre, serviços, bairros, depoimentos, anunciar e contato |
| `imoveis.html` | Catálogo com filtros. Os filtros ficam no endereço da página, então dá para mandar a busca pronta para um cliente: `imoveis.html?finalidade=venda&bairro=Centro&quartos=3` |
| `imovel.html?id=…` | Página de cada imóvel: galeria em tela cheia, ficha, simulador, mapa do bairro e imóveis parecidos |
| `todos-imoveis.html` | Endereço antigo. Só redireciona para `imoveis.html` |

Filtros aceitos no endereço: `finalidade` (venda, aluguel, lancamento), `tipo`, `bairro`, `min`, `max`, `quartos`, `q` (busca por texto), `ordem` (menor, maior, area) e `favoritos=1`.

## 5. Recursos

- Favoritos (coração) salvos no navegador do cliente, com contador no topo
- Formulários de contato e de "anunciar meu imóvel" que abrem o WhatsApp com a mensagem pronta
- Botões "Tenho interesse" e "Agendar visita" mandam o link do imóvel junto
- Compartilhar imóvel (menu nativo do celular, ou copia o link no computador)
- Funciona no celular: menu, painel de filtros deslizante e barra fixa de contato no anúncio
- SEO: título e descrição próprios em cada página, dados estruturados da imobiliária e imagem de compartilhamento
- Acessível: navegação por teclado, foco visível e respeito a "reduzir movimento"
