
export interface Article {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  cpcValue: 'High' | 'Very High';
  slug: string;
}

export enum NicheType {
  FINANCE = 'Finance & Loans',
  INSURANCE = 'Insurance',
  LEGAL = 'Legal Services',
  REAL_ESTATE = 'Real Estate',
  EDUCATION = 'Education',
  HEALTH = 'Health & Wellness'
}

export interface ToolProps {
  onClose?: () => void;
}
