## 1.Architecture design

```mermaid
graph TD
  A[User Browser] --> B[Next.js App Router]
  B --> C[React Components]
  C --> D[Tailwind CSS]
  C --> E[TypeScript]

  subgraph "Frontend Layer"
    B
    C
    D
    E
  end

  subgraph "External Services"
    F[Mercado Livre Links]
    G[Download Links]
  end
```

## 2.Technology Description
- Frontend: Next.js@14 (App Router) + React@18 + TypeScript@5
- Styling: Tailwind CSS@3
- Initialization Tool: create-next-app
- Backend: None (static export)
- Deployment: Static export ready for Vercel/Netlify/CDN

## 3.Route definitions
| Route | Purpose |
|-------|---------|
| / | Página inicial com hero section e scroll vertical |
| /produtos | Grid de produtos com cards e links para Mercado Livre |
| /softwares | Lista de softwares disponíveis para download |

## 4.Component Architecture

### 4.1 Core Components
```typescript
// Layout Components
interface LayoutProps {
  children: React.ReactNode;
}

interface NavbarProps {
  currentPath: string;
}

interface FooterProps {
  companyName: string;
}

// Page Components
interface HeroSectionProps {
  logo: string;
  headline: string;
  subheadline: string;
}

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  mercadoLivreUrl: string;
}

interface SoftwareItemProps {
  id: string;
  name: string;
  compatibility: string;
  description: string;
  downloadUrl: string;
}

// UI Components
interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}

interface ScrollSectionProps {
  title: string;
  content: string;
  icon?: string;
}
```

### 4.2 Static Data Structure
```typescript
// Product Data
interface Product {
  id: string;
  name: string;
  model: string;
  image: string;
  description: string;
  features: string[];
  mercadoLivreUrl: string;
}

// Software Data
interface Software {
  id: string;
  name: string;
  version: string;
  compatibility: string[];
  description: string;
  downloadUrl: string;
  fileSize: string;
}

// Page Content
interface PageContent {
  hero: {
    headline: string;
    subheadline: string;
  };
  sections: {
    whoWeAre: string;
    howItWorks: string[];
    advantages: string[];
  };
}
```

## 5.File Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout with navbar/footer
│   ├── page.tsx            # Home page
│   ├── produtos/
│   │   └── page.tsx        # Products page
│   ├── softwares/
│   │   └── page.tsx        # Softwares page
│   └── globals.css         # Global styles + Tailwind
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ScrollSection.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       └── ProductGrid.tsx
├── data/
│   ├── products.ts         # Static product data
│   ├── softwares.ts         # Static software data
│   └── content.ts          # Page content
└── types/
    ├── components.ts        # Component interfaces
    └── data.ts             # Data interfaces
```

## 6.Styling Guidelines
- Dark theme primário (#0A0A0A, #1A1A1A)
- Azul tecnológico accent (#0066FF)
- Sistema de cores Tailwind customizado
- Animações com CSS transitions e transforms
- Layout responsivo com Tailwind breakpoints
- Componentes reutilizáveis com variantes

## 7.Performance Optimizations
- Static generation com Next.js
- Image optimization com next/image
- Font optimization built-in
- CSS minification automática
- Code splitting por rota
- Prefetch de links internos

## 8.Deployment Configuration
```typescript
// next.config.js
module.exports = {
  output: 'export',
  images: {
    unoptimized: true
  },
  trailingSlash: true,
  assetPrefix: process.env.NODE_ENV === 'production' ? './' : ''
}
```