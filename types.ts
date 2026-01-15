
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SectionId {
  Home = 'home',
  Services = 'services',
  WhyUs = 'why-us',
  Mission = 'mission',
  Contact = 'contact'
}
