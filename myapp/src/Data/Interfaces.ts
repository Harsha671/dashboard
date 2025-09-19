export interface Customer {
  name: string;
  email: string;
  country: string;
}

export interface Order {
  id: string;
  customer: string;
  amount: string;
  status: string;
}

export interface Discount {
  id: string;
  title: string;
  details: string;
}

export interface Ledger {
  date: string;
  description: string;
  amount: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  stock: number;
}

export interface Tax {
  year: string;
  quarter: string;
  amount: string;
}
export interface Shipment {
  id: string;
  orderId: string;
  status: string;
  eta: string;
}
export interface SummaryCard {
  title: string;
  value: string;
  change: string;
}
 export interface SidebarProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export type Theme = 'light' | 'dark'; 
 export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}