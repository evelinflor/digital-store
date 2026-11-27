# Digital Store (Drip Store)

Loja virtual de tênis desenvolvida em React como trabalho final do curso de Front-end.

## Equipe

- Evelin Thalita Florencio Leite
- Vicente Albuquerque Campos

## Tecnologias

- React 19 (JavaScript)
- React Router DOM 7
- Vite
- CSS puro, com variáveis para as cores
- Fonte Inter (pacote `@fontsource/inter`)
- ESLint

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 20.19 ou superior (linha 20), 22.13 ou superior (linha 22) ou 24+.

```bash
git clone <URL-do-seu-repositorio>
cd <pasta-do-projeto>
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

| Comando           | O que faz                                      |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento           |
| `npm run build`   | Gera a versão de produção na pasta `dist`      |
| `npm run preview` | Serve localmente a versão de produção          |
| `npm run lint`    | Verifica problemas no código                   |

## Páginas e rotas

| Rota                      | Página                                       |
| ------------------------- | -------------------------------------------- |
| `/`                       | Home                                         |
| `/products` e `/produtos` | Listagem de produtos (`?filter=termo` busca) |
| `/product/:id`            | Visualização do produto                      |
| demais rotas              | Aviso de conteúdo fora do escopo             |

## Funcionalidades

- Busca por nome, marca ou categoria, sem diferenciar acentos e maiúsculas
- Filtros por marca, categoria, gênero e estado
- Ordenação por menor ou maior preço
- Galeria com setas e miniaturas
- Seleção de tamanho e cor
- Layout responsivo, com menu para celular

## Estrutura

```
src/
├── assets/       # logos e ícones
├── components/   # um diretório por componente (JSX + CSS)
├── data/         # dados fictícios de produtos, filtros e menus
├── hooks/        # useProductFilters (busca, filtros e ordenação)
├── pages/        # Layout e páginas
├── styles/       # estilos globais e cores
├── utils/        # funções de apoio (preço, texto, tamanhos)
├── App.jsx       # rotas
└── index.jsx     # ponto de entrada
public/           # imagens dos produtos e banners
doc/              # requisitos originais e esboços de layout
```

## Decisões de implementação

Referências: [requisitos do repositório base](doc/REQUISITOS.md) e o design no Figma.
Onde os dois divergem, os requisitos prevalecem.

| Item | Decisão |
| ---- | ------- |
| Ordenação | Na lateral esquerda (308 x 60 px), como nos requisitos; no Figma fica no topo direito |
| Título das coleções | Centralizado, como nos requisitos |
| Produtos relacionados | Título "Produtos recomendados" |
| Banner da Home | Galeria com as fotos de `public/`, no lugar do banner com texto do Figma |
| Rota da listagem | `/products` e `/produtos`, pois os requisitos citam as duas |
| Rodapé | "Digital Store" com o ano atual |
| Propriedade da imagem no `ProductCard` | `image`, mesmo nome usado na lista de produtos |

## Limitações

- Os dados são fictícios; não há API, login, carrinho ou pagamento.
- A galeria da página de produto usa as mesmas cinco imagens de exemplo para todos os produtos.
- O ícone do carrinho é apenas visual.

## Deploy

Na [Vercel](https://vercel.com/) ou na [Netlify](https://www.netlify.com/), importe o repositório
e use `npm run build` como comando e `dist` como pasta de saída. Os arquivos `vercel.json` e
`public/_redirects` já permitem abrir as rotas diretamente.

## Créditos

Imagens, ícones e requisitos vêm do
[repositório base da Digital College](https://github.com/digitalcollegebr/projeto-digital-store).
