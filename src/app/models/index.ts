export interface NavLink {
  id: string;
  label: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Feature {
  id: 'control' | 'challenge' | 'teach';
  title: string;
  text: string;
  more: string;
  /** colour class: c-black | c-green | c-red */
  cls: string;
}

export type CardColor = 'black' | 'green' | 'red';

export interface CardOption {
  id: CardColor;
  label: string;
  hex: string;
}

export interface AppPoint {
  title: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Registration {
  parentName: string;
  email: string;
  phone: string;
  kid1: string;
  kid2: string;
  jobTitle: string;
  school: string;
  address: string;
}

export interface RegistrationResult {
  message: string;
}
