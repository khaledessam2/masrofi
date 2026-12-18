import { Injectable } from '@angular/core';
import { AppPoint, CardOption, FaqItem, Feature, NavLink, Stat, Step } from '../models';

/** Single source for the site's copy, so components stay presentational. */
@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly navLinks: NavLink[] = [
    { id: 'features', label: 'Why Masroofi' },
    { id: 'cards', label: 'Cards' },
    { id: 'app', label: 'App' },
    { id: 'how', label: 'How it works' },
    { id: 'faq', label: 'FAQ' },
  ];

  readonly taglines = ['Easy, Safe & Witty!', 'Tcha Ching!', 'All With One Click.', 'More than one face to spending.'];

  readonly stats: Stat[] = [
    { value: 3, suffix: '', label: 'card colours to pick from' },
    { value: 24, suffix: '/7', label: 'real-time spending view' },
    { value: 1, suffix: ' tap', label: 'to top up instantly' },
    { value: 100, suffix: '%', label: 'parent-controlled' },
  ];

  readonly features: Feature[] = [
    {
      id: 'control', title: 'Control', cls: 'c-black',
      text: 'Top up instantly, set spending limits and see every purchase in real time from your phone.',
      more: 'Freeze the card in one tap, set daily limits and get notified the second your child spends.',
    },
    {
      id: 'challenge', title: 'Challenge', cls: 'c-green',
      text: 'Missions and goals reward kids for saving, so every coin earned feels like leveling up.',
      more: 'Parents create missions like “tidy your room”, and kids earn coins that count toward their goals.',
    },
    {
      id: 'teach', title: 'Teach', cls: 'c-red',
      text: 'Build smart money habits early. There are two sides to the same coin: spending and saving.',
      more: 'Split money between spending and savings and watch good habits grow, one coin at a time.',
    },
  ];

  readonly cardOptions: CardOption[] = [
    { id: 'black', label: 'Charcoal', hex: '#191919' },
    { id: 'green', label: 'Green', hex: '#02956E' },
    { id: 'red', label: 'Red', hex: '#F0493E' },
  ];

  readonly appPoints: AppPoint[] = [
    { title: 'Live balance', text: 'Available to spend, savings and total earnings at a glance.' },
    { title: 'Request money', text: 'Kids ask, parents approve with one tap.' },
    { title: 'Missions & goals', text: 'Fun challenges that turn chores into coins.' },
  ];

  readonly steps: Step[] = [
    { title: 'Register', text: 'Fill in your family details below. It takes a minute.' },
    { title: 'Download', text: "Get the Masroofi app and set up each child's profile." },
    { title: 'Top up', text: 'Send pocket money instantly and set limits that fit your family.' },
    { title: 'Tcha Ching!', text: 'Kids spend, save and complete missions while you watch them grow.' },
  ];

  readonly faqs: FaqItem[] = [
    { q: 'Where can the card be used?', a: 'Masroofi is a Visa Prepaid card, so it works in shops and online anywhere Visa is accepted.' },
    { q: 'Can I control how much my child spends?', a: 'Yes. Set spending limits, freeze the card instantly and see every purchase in real time in the app.' },
    { q: 'How do I add money?', a: "Top up from your phone in one tap. The balance reaches your child's card instantly." },
    { q: 'Can I register more than one child?', a: 'Absolutely. The registration form lets you add two kids, and each gets their own card and profile.' },
  ];
}
