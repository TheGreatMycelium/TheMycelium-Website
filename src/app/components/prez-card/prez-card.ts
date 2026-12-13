import { Component, input } from '@angular/core';
import { About } from '../../data/about';

@Component({
  selector: 'app-prez-card',
  template: `
    <article class="card text-colored-pod">
      <div class="proposition">
        <h3>{{ presentation().title }}</h3>
        <p>{{ presentation().content }}</p>
      </div>
    </article>
  `,
  styleUrl: './prez-card.scss',
})
export class PrezCard {
  presentation = input.required<About>();
}
