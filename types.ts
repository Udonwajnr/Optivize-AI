import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface FeatureTab {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

export interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: string;
  icon?: ReactNode;
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}

export interface Testimonial {
  id: number;
  quote: string;
  text: string;
  author: string;
  role: string;
  rating: number;
  image: string;
}