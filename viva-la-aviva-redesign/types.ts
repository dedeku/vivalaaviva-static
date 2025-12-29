
export interface NavItem {
  label: string;
  href: string;
}

export interface BenefitItem {
  id: number;
  text: string;
}

export interface Course {
  title: string;
  description: string;
  image: string;
  price: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
