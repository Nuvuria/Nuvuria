import React from 'react';

// Layout Components
export interface LayoutProps {
  children: React.ReactNode;
}

export interface NavbarProps {
  currentPath?: string;
}

export interface FooterProps {
  companyName: string;
}

// Page Components
export interface HeroSectionProps {
  logo?: string;
  headline: string;
  subheadline: string;
}

export interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  mercadoLivreUrl: string;
}

export interface SoftwareItemProps {
  id: string;
  name: string;
  compatibility: string[];
  description: string;
  downloadUrl: string;
}

// UI Components
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
  external?: boolean;
}

export interface ScrollSectionProps {
  title: string;
  content?: string;
  items?: string[];
  icon?: React.ReactNode;
  id?: string;
}
