# 🏠 Imobiliária Meridional — Site

Site da **Imobiliária Meridional**, que atua em Uberaba - MG desde 1990.
Clientes encontram imóveis para comprar ou alugar, e proprietários anunciam os seus. Os imóveis vêm direto de uma **planilha do Google** que a própria imobiliária edita, sem mexer no código.

🔗 **Ver online:** https://brunopansani.vercel.app/sites/meridional/

---

## ✨ Funcionalidades

- **Imóveis vindos do Google Sheets:** a imobiliária edita a planilha e o site atualiza sozinho, com imóveis de reserva se a planilha sair do ar
- **Busca na página inicial** por finalidade, tipo, bairro e faixa de preço
- **Catálogo com filtros** (finalidade, tipo, bairro, preço, quartos, texto livre), ordenação e filtros no endereço da página, para mandar a busca pronta ao cliente
- **Página de cada imóvel:** galeria em tela cheia (teclado e gesto de arrastar), ficha técnica, características, mapa do bairro, imóveis parecidos e compartilhar
- **Simulador de financiamento** (tabela Price) no anúncio
- **Favoritos** salvos no navegador, com contador no topo
- **WhatsApp com mensagem pronta** nos botões "Tenho interesse", "Agendar visita" e nos formulários de contato e de anunciar imóvel
- Selo **"Aberto agora"** calculado pelo horário de atendimento
- **Responsivo**, com menu, painel de filtros e barra de contato próprios para celular
- **SEO e acessibilidade:** títulos por página, dados estruturados, imagem de compartilhamento, navegação por teclado e "reduzir movimento"

## ✏️ Fácil de editar

| O quê | Onde |
|---|---|
| Imóveis | Na planilha do Google (colunas explicadas no `LEIA-ME.md`) |
| Contatos, horários, textos, bairros, depoimentos | `meridional/conteudo.js` |
| Cores | Variáveis no topo de `meridional/css/style.css` |

O passo a passo completo está em [`meridional/LEIA-ME.md`](meridional/LEIA-ME.md).

## 🛠️ Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=flat-square&logo=googlesheets&logoColor=white)

Sem frameworks e sem etapa de build.

## 📁 Estrutura

```
meridional/
├── index.html           # início: busca, destaques, sobre, serviços, bairros, contato
├── imoveis.html         # catálogo com filtros
├── imovel.html          # página de cada imóvel (?id=...)
├── todos-imoveis.html   # endereço antigo, redireciona para imoveis.html
├── conteudo.js          # textos e contatos (edite aqui)
├── css/style.css
├── js/
│   ├── base.js          # planilha, cartões, topo, rodapé, favoritos
│   ├── inicio.js
│   ├── catalogo.js
│   └── imovel.js
├── assets/              # favicons e imagem de compartilhamento
└── LEIA-ME.md           # guia de edição
```

## 🚀 Rodando localmente

```bash
git clone https://github.com/brunopansani-dev/sitemeridional.git
cd sitemeridional/meridional
npx serve .        # ou: python -m http.server
```

---

Desenvolvido por **[Bruno Pansani](https://github.com/brunopansani-dev)**
