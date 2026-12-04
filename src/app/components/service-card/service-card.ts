import { Component, input } from '@angular/core';
import { Service } from '../../data/services';

@Component({
  selector: 'app-service-card',
  template: `
    <article class="card">
      <section class="proposition">
        <h3>{{ service().title }}</h3>
        <ul>
          @for (feature of service().features; track feature) {
            <li>{{ feature }}</li>
          }
          </ul>
      </section>

      <section class="implication">
        <p>{{ service().besoin }}</p>
        <ul>
          @for (solution of service().solutions; track solution) {
            <li>{{ solution }}</li>
          }
        </ul>
        <div class="cta">
          <h2>Vous avez un projet?</h2>
          <a routerLink="/contact" class="btn">Me contacter</a>
      </div>
      </section>
    </article>
  `,
  styleUrl: './service-card.scss',
})
export class ServiceCard {
  service = input.required<Service>();
}
