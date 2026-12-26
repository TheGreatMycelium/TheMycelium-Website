import { Component, input } from '@angular/core';
import { Project } from '../../data/projects';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../directive/reveal';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, Reveal],
  template: `
    <article class="project-card">
      <div class="resume flex-pod column styling-pod" appReveal="left">
        <a class="h3-custom" [routerLink]="['/realisations', project().slug]">{{ project().title }}</a>
        <p>{{ project().description }}</p>
        <ul class="tags">
          @for (tag of project().tags; track tag) {
            <li>{{ tag }}</li>
          }
        </ul>
        @if (project().details) {
          <ul class="tags details">
            @for (detail of project().details; track detail) {
              <li>{{ detail }}</li>
            }
          </ul>
        }
        <button [routerLink]="['/realisations', project().slug]" class="btn">Plus de détails ➯</button>
      </div>
      <div class="video styling-pod warmer"  appReveal="right">
        <a [href]="project().url" target="_blank" rel="noopener" alt="Vidéo du Projet">Voir le projet</a>
      </div>
    </article>
  `,
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  project = input.required<Project>();
}
