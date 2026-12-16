import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarrouselServices } from '../../components/carrousel-services/carrousel-services';
import { Seo } from '../../services/seo';
import { SERVICES } from '../../data/services';

@Component({
  selector: 'app-services',
  imports: [RouterLink, CarrouselServices],
  template: `
    <section class="propositions">

      <div class="intro">
        <h1>Les propositions du Mycélium</h1>
        <span>⇟⇣</span>
      </div>

      <app-carrousel-services id="services" [services]="services" [startAt]="startIndex()"/>
    </section>

    <section class="processes">
      <h2>Mon process</h2>
      <ol>
        @for (step of steps; track step.title) {
          <li>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        }
      </ol>
    </section>

    <section class="cta">
      <h2>Un projet en tête ?</h2>
      <p>Parlons-en : Je vous réponds rapidement.</p>
      <a routerLink="/contact" class="btn">Me contacter</a>
    </section>
  `,
  styleUrl: './services.scss',
})

export class Services {
  services = SERVICES;

  service = input<string>();
  
  steps = [
    { title: 'Échange', text: 'On définit ensemble vos besoins, vos objectifs et votre budget.' },
    { title: 'Conception', text: 'Je propose une maquette et une structure adaptées à votre activité.' },
    { title: 'Réalisation', text: 'Je développe le site, avec des points d\'étape réguliers.' },
    { title: 'Mise en ligne', text: 'Je déploie le site, je configure le domaine et je vous accompagne ensuite.' },
  ];
  
  constructor(){
    inject(Seo).update({
      title: 'Services',
      description: 'Création de sites et Webmastering',
      path: '/services',
    })
  }

  startIndex = computed(() => {
    const id = this.service();
    const i = id ? this.services.findIndex(s => s.title === id) : -1;
    return i >= 0 ? i : null;
  })

}
