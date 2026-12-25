import { Component, inject} from "@angular/core";
import { RouterLink } from "@angular/router";
import { ProjectCard } from "../../components/project-card/project-card";
import { SERVICES } from "../../data/services";
import { PROJECTS } from "../../data/projects";
import { Seo } from "../../services/seo";
import { ABOUT } from "../../data/about";
import { PrezCard } from "../../components/prez-card/prez-card";
import { Reveal } from "../../directive/reveal";

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProjectCard, PrezCard, Reveal],
  template: `
    <section class="hero" #hero>
      <img src="/the_mycelium_logo_round_web.svg" alt="" />
      <h1>Développement Web et Webmastering</h1>
      <p>Rejoins le Mycélium. Travailles l'esprit tranquille.</p>
    </section>

    <section class="services">
      <div class="text-colored-pod">
        <h2 class="bg-card-h2">
          Besoin différent 
          <span>Site différent</span>
        </h2>
        @for (service of services; track service.title; let i = $index) {
          <div appReveal="right" [revealDelay]="i * 150" class="text-frame">
            <a [routerLink]="['/services']" [queryParams]="{ service: service.title }" fragment="services" class="fakesite">
              <img src="{{ service.imageUrl }}">
              <h1>{{ service.title }}</h1>
              <ul>
                @for (feature of service.features; track feature) {
                  <li>{{ feature }}</li>
                }
              </ul>
            </a>
          </div>
        }
      </div>
    </section>

    <section class="why-exemples">
      <div class="why">
        <div class="text-colored-pod text-card">
          <h2 class="bg-card-h2">Un site Web en 2027, <span>encore pertinent?</span></h2>
          <p class="text-colored-pod surface-muted">
            Un site Web, c'est une visibilité instantanée. Une porte ouverte sur votre activité, sur votre quotidien et votre manière de travailler, c'est un moyen très rapide de vous faire connaitre. Vous êtes seul maitre à bord, laissez votre créativité s'exprimer et résonner chez les autres.
          </p>
          <p class="text-colored-pod surface-muted">
            Un site web, c'est aussi un argument de stabilité. Toute grande enseigne, toute entreprise sérieuse possède un site web, c'est un outil rassurant pour le client ou le patient, encore plus aujourd'hui où la création de site web est devenue beaucoup plus simple et accessible qu'avant.
          </p>
          <p class="text-colored-pod surface-muted">
            Un site web, c'est aussi un endroit où vous pouvez vous permettre d'aller plus loin, de proposer des explications plus poussées, des tests, des réflexions, des jeux interactifs, des expériences pour mettre en avant votre activité, vos talents et vos créations.
          </p>
          <p class="text-colored-pod surface-muted">
            Un site, c'est aussi une valeur sûre dans le monde de l'IA. Les gens ne cherchent plus sur google, il demande à ChatGPT, et les réponses qu'il donnera seront directement liées à votre présence en ligne, aux commentaires des gens, aux mentions qui sont faites de vous et à la solidité de votre image sur le web.
          </p>
        </div>
      </div>

      <div class="exemples">
        <div class="text-colored-pod">
          <h2 class="bg-card-h2">Les dernières créations du <span>Mycélium</span></h2>
          <div class="projects">
            @for (project of latestProjects; track project.slug) {
              <app-project-card [project]="project" />
            }
          </div>
          <a routerLink="realisations" class="more">Toutes les réalisations →</a>
        </div>
      </div>
    </section>

    <section class="presentation">
      <div class="text-colored-pod surface-muted">
        <h2 class="bg-card-h2">Le Mycélium, <span>qu'est-ce que c'est?</span></h2>
        <div class="presentation-grid">
          @for (prez of about; track prez) {
            <app-prez-card [presentation]="prez" />
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './home.scss',
})
export class Home {
  services = SERVICES;
  about = ABOUT;
  latestProjects = PROJECTS.slice(0,3);

  constructor(){
    inject(Seo).update({
      title: 'Bienvenu',
      description: 'Un projet, une expansion, un renouveau? Je vous aide à concrétiser votre présence en ligne',
      path: '',
    });
  }
}
