import { Injectable, signal } from '@angular/core';
import { CardColor } from '../models';

/** Shared card colour so the picker and the register section stay in sync. */
@Injectable({ providedIn: 'root' })
export class CardThemeService {
  readonly color = signal<CardColor>('black');

  /** Image path for a card, e.g. images/green-text.png */
  image(color: CardColor, withDetails = false) {
    return `images/${color}${withDetails ? '-text' : ''}.png`;
  }
}
