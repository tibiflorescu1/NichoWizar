

export type Language = 'ro' | 'en';
export type Currency = 'EUR' | 'RON' | 'USD';

export interface Category {
  id: string;
  label: { [key in Language]: string };
  imageUrl: string;
}

export interface Brand {
  id: string;
  categoryId: string;
  name: string;
  imageUrl: string;
}

export interface ExtraOption {
  id: string;
  name: { [key in Language]: string };
  price: number; 
  imageUrl: string;
}

export interface Product {
  id: string;
  categoryId: string;
  brandId: string;
  name: string;
  startYear: number;
  endYear: number;
  basePrice: number; 
  imageUrl: string;
  description: { [key in Language]: string };
  extraOptions: ExtraOption[];
}

export interface Material {
  id: string;
  name: { [key in Language]: string };
  percentageMarkup: number;
  imageUrl: string;
  supportsWhitePrint: boolean;
  whitePrintExampleUrl?: string;
}

export interface Finish {
  id: string;
  name: { [key in Language]: string };
  percentageMarkup: number;
  imageUrl: string;
}

export interface CustomFile {
  id: string;
  name: string;
  size: number;
  type: string;
  preview?: string;
  file: File;
}

export interface DesignPreferences {
  styleId: string | null;
  riderName: string;
  riderNumber: string;
  notes: string;
  colorTheme: string;
  inspirationFiles: CustomFile[];
  vehicleFiles: CustomFile[];
  logoFiles: CustomFile[];
  modifiedParts: string;
}

export interface WizardState {
  step: number;
  category: string | null;
  brand: string | null;
  product: Product | null;
  selectedYear: number | null;
  selectedExtras: string[];
  material: Material | null;
  finish: Finish | null;
  whitePrint: boolean;
  design: DesignPreferences;
  language: Language;
  currency: Currency;
}
