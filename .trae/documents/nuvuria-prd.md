## 1. Product Overview
Site institucional da NUVURIA, empresa de tecnologia que desenvolve software inteligente integrado a periféricos comerciais. A empresa transforma mouses comuns em ferramentas de alto desempenho através de software proprietário.

## 2. Core Features

### 2.2 Feature Module
O site da NUVURIA consiste nas seguintes páginas principais:
1. **Página Inicial**: Hero section com headline, seções de scroll vertical (quem somos, como funciona, vantagens), call to action.
2. **Página Produtos**: Grid de produtos com cards, informações do produto, botão de redirecionamento para Mercado Livre.
3. **Página Softwares**: Lista de softwares disponíveis para download, informações de compatibilidade, botão de download.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Página Inicial | Hero section | Exibir logo NUVURIA, headline "Software inteligente integrado a periféricos comerciais", subheadline explicativo sobre transformação de mouses. |
| Página Inicial | Seção Quem Somos | Apresentar texto explicativo sobre a NUVURIA como empresa de software que integra tecnologia avançada a produtos comerciais. |
| Página Inicial | Seção Como Funciona | Mostrar processo: mouse físico → software proprietário → key de ativação única na caixa. |
| Página Inicial | Seção Vantagens | Listar: ativação por chave exclusiva, software dedicado por modelo, venda direta via Mercado Livre. |
| Página Inicial | Call to Action | Botão "Ver Produtos" com redirecionamento para /produtos. |
| Página Produtos | Grid de Produtos | Exibir cards com imagem placeholder, nome do produto, descrição curta e botão de compra. |
| Página Produtos | Card Produto | Mostrar: Mouse Nuvuria EL-2111, imagem placeholder, descrição, botão "Comprar no Mercado Livre" com link externo. |
| Página Softwares | Lista de Softwares | Apresentar softwares disponíveis com nome, compatibilidade, descrição e botão de download. |
| Página Softwares | Item Software | Exibir: Nuvuria Software – EL-2111, compatibilidade com Mouse EL-2111, descrição, botão "Baixar Software". |
| Global | Navbar Fixa | Menu de navegação com links: Início | Produtos | Softwares, visível em todas as páginas. |
| Global | Footer | Rodapé simples com texto "© Nuvuria – Tecnologia aplicada a periféricos". |

## 3. Core Process
O usuário acessa o site da NUVURIA e pode navegar entre as páginas através da navbar fixa. A página inicial apresenta a proposta de valor da empresa com scroll vertical, direcionando para a página de produtos. Na página de produtos, o usuário visualiza os produtos disponíveis e é redirecionado para o Mercado Livre ao clicar em comprar. Na página de softwares, o usuário pode baixar os softwares compatíveis com seus produtos.

```mermaid
graph TD
  A[Página Inicial] --> B[Página Produtos]
  A --> C[Página Softwares]
  B --> A
  C --> A
  B --> D[Link Externo Mercado Livre]
  C --> E[Download Software]
```

## 4. User Interface Design

### 4.1 Design Style
- **Cores**: Dark mode com azul tecnológico (#0066FF) e cinzas (#1A1A1A, #2D2D2D, #FFFFFF)
- **Botões**: Estilo moderno com bordas arredondadas, efeitos hover suaves
- **Tipografia**: Fonte sans-serif moderna, tamanhos hierárquicos para headlines e body text
- **Layout**: Baseado em cards, navegação superior fixa, conteúdo centralizado
- **Ícones**: Estilo minimalista tech, SVG otimizados

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Página Inicial | Hero section | Logo centralizada, headline em fonte grande azul tecnológico, subheadline em branco, fundo escuro com gradiente sutil. |
| Página Inicial | Seções Scroll | Cards com ícones tech, títulos em azul, conteúdo em branco/cinza, animações suaves de fade-in no scroll. |
| Página Inicial | Call to Action | Botão grande azul com hover effect, texto branco, borda arredondada, posicionado estrategicamente após conteúdo. |
| Página Produtos | Grid de Produtos | Layout responsivo com cards em grid, imagens com aspect-ratio 16:9, botões azuis com ícone externo. |
| Página Softwares | Lista Softwares | Cards verticais com ícone de download, badges de compatibilidade, botões de ação destacados. |
| Global | Navbar | Fundo escuro semi-transparente, links em branco com hover azul, logo à esquerda, menu responsivo. |
| Global | Footer | Texto centralizado em cinza claro, separador sutil do conteúdo principal. |

### 4.3 Responsiveness
Desktop-first com adaptação mobile completa. Breakpoints: 320px, 768px, 1024px, 1440px. Menu hamburger em mobile, cards empilhados verticalmente, tipografia escalonada, touch-friendly buttons.