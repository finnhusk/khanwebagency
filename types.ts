import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  niche: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface PricingTier {
  id: number;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}