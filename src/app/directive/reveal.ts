import { afterNextRender, Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: {
    '[attr.data-reveal]': 'variant()',
    '[style.--reveal-delay]': 'delay() + "ms"',
  }
})
export class Reveal {
  variant = input<'up' | 'left' | 'right' | 'zoom' | 'fade'>('up', { alias: 'appReveal'});
  delay = input(0, { alias: 'revealDelay' });

  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (this.el.getBoundingClientRect().top < window.innerHeight) return;

      this.el.classList.add('reveal');

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        this.el.classList.add('revealed');
        observer.disconnect();

        this.el.addEventListener('transitionend', () => {
          this.el.classList.remove('reveal', 'revealed');
        }, { once: true });
      }, { threshold: 0.03, rootMargin: '0px 0px -8% 0px' });

      observer.observe(this.el);
    });
  }
}
