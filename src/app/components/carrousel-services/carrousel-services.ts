import { afterNextRender, Component, DestroyRef, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
import { SERVICES } from '../../data/services';

@Component({
  imports: [],
  selector: 'app-carrousel-services',
  template:`
    <section class="scene" #scene [style.--count]="services.length"
             role="region" aria-roledescription="carrousel" aria-label="CarrouselServices">
      <div class="pin" #pin>
        <div class="track" [style.--index]="index()">
          @for (service of services; track service.title; let i = $index) {
            <article class="slide" 
                     role="group" aria-roledescription="diapositive"
                     [attr.aria-label]="(i + 1) + ' sur ' + services.length">
              <h2>{{ service.title }}</h2>
            </article>
          }
        </div>

        <nav class="dots" aria-label="Services">
          @for (service of services; track service.title; let i = $index) {
            <button type="button" [class.active]="i === index()"
                    [attr.aria-label]="'Voir le service ' + (i + 1)"
                    [attr.aria-current]="i === index()"
                    (click)="goTo(i)"></button>
          }
        </nav>
      </div>
    </section>
  `,
  styleUrl: './carrousel-services.scss',
})
export class CarrouselServices {
  services = SERVICES;
  index = signal(0);

  private scene = viewChild.required<ElementRef<HTMLElement>>('scene');
  private pin = viewChild.required<ElementRef<HTMLElement>>('pin');
  private reduceMotion = false;
  
  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const scene = this.scene().nativeElement;
      const pin = this.pin().nativeElement;
      this.reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let frame = 0;

      const update = () => {
        frame = 0;
        const travel = this.travel();
        if (travel <= 0) return;
        const progress = -scene.getBoundingClientRect().top / travel;
        const clamped = Math.min(Math.max(progress, 0), 0.9999);
        this.index.set(Math.floor(clamped * this.services.length));
      };
      
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      }
      

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      update();

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
      });
    });
  }

  goTo(i: number) {
    const scene = this.scene().nativeElement;
    
    const sceneTop = window.scrollY + scene.getBoundingClientRect().top;
    const target = sceneTop + ((i + 0.5) / this.services.length) * this.travel();
    window.scrollTo({ top:target, behavior: this.reduceMotion ? 'auto' : 'smooth' });
  }

  private travel() {
    return this.scene().nativeElement.offsetHeight - this.pin().nativeElement.offsetHeight;
  }
}
