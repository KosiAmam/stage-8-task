export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  platform: 'instagram' | 'x' | 'facebook';
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}