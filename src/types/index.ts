// Domain Data Interfaces
export interface ServiceItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Destination {
  id: number;
  image: string;
  title: string;
  location: string;
  price: string;
  rating: number;
  duration: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  initials: string;
  rating: number;
  quote: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinks {
  company: FooterLink[];
  support: FooterLink[];
  legal: FooterLink[];
}

// Generic Types for API & Data handling (Criteria: At least one generic type created and used)
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export type QueryFilter<T> = {
  [K in keyof T]?: T[K] | string | number;
};
