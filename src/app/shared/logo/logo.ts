import { Component } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-logo',
  imports: [Icon],
  template: `<a href="#" aria-label="Masroofi home"><app-icon name="coin" />masroofi</a>`,
  styles: `
    :host{display:inline-block}
    a{display:flex;align-items:center;gap:10px;color:var(--yellow);font-size:26px;font-weight:500;letter-spacing:-.01em}
    app-icon{width:44px;height:50px}
    :focus-visible{outline-color:var(--yellow)}
  `,
})
export class Logo {}
