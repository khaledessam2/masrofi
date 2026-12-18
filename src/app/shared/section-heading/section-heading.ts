import { Component, input } from '@angular/core';
import { Reveal } from '../directives/reveal';

/**
 * Section title (projected content) with an optional subtitle.
 * Colour is inherited; spacing under the subtitle is set with `--sub-gap` on the host.
 */
@Component({
  selector: 'app-section-heading',
  imports: [Reveal],
  template: `
    <h2 class="section-title" appReveal><ng-content /></h2>
    @if (sub()) {
      <p class="section-sub" appReveal>{{ sub() }}</p>
    }
  `,
  styles: `:host{display:block;color:inherit}`,
})
export class SectionHeading {
  readonly sub = input('');
}
