import { afterNextRender, Component, DestroyRef, DOCUMENT, ElementRef, inject, Injector, input, signal, viewChild } from '@angular/core';
import { Service } from '../../data/services';

type Direction = 1 | -1;

const TRANSITION_MS = 600;
const COOLDOWN_MS = TRANSITION_MS + 150;
const EXIT_MS = 900;
const QUIET_MS = 120;
const MIN_DELTA = 4;
const SWIPE_PX = 40;

@Component({
  selector: 'app-carrousel-services',
  host: {'[class.enhanced]': 'enhanced()', '[style.--duration]': 'duration'},
  template:`
    <section class="scene" #scene [style.--count]="services().length"
             role="region" aria-roledescription="carrousel" aria-label="CarrouselServices">
      <div class="pin" #pin>
        <div class="track" [style.--index]="index()">
          @for (service of services(); track service.title; let i = $index) {
            <article class="slide" role="group" aria-roledescription="diapositive"
                     [attr.aria-label]="(i + 1) + ' sur ' + services.length"
                     [attr.aria.hidden]="(enhanced() && i !== index()) || null">
              <h2 class="besoin">{{ service.besoin }}</h2>
              <h2 class="title">{{ service.title }}</h2>
              <ul class="features">
                @for (feature of service.features; track feature) {
                  <li class="feature">{{ feature }}</li>
                }
              </ul>
              <ul class="solutions">
                @for (solution of service.solutions; track solution) {
                  <li class="solution">{{ solution }}</li>
                }
              </ul>
              <button class="cta btn">Parlons-en</button>
            </article>
          }
        </div>

        <nav class="dots" aria-label="Services">
          @for (service of services(); track service.title; let i = $index) {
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
  services = input.required<Service[]>();
  index = signal(0);
  enhanced = signal(false);
  duration = `${TRANSITION_MS}ms`;
  startAt = input<number | null>(null);

  private scene = viewChild.required<ElementRef<HTMLElement>>('scene');
  private pin = viewChild.required<ElementRef<HTMLElement>>('pin');
  private doc = inject(DOCUMENT);
  private destroyRef = inject(DestroyRef);

  private locked = false;
  private lastY = 0;
  private busyUntil = 0;

  private armed = true;
  private lastAt = 0;
  private lastMagnitude = 0;

  private touchStartX = 0;
  private touchStartY = 0;
  private touchHandled = true;

  private injector = inject(Injector);

  constructor() {
    afterNextRender(() => this.setup());
  }

  goTo(i: number) {
    this.index.set(i);
  }

  private setup() {
    if (matchMedia('(prefers-reduced-motion : reduce)').matches || this.services().length < 2) return;

    this.enhanced.set(true);
    const root = this.doc.documentElement;
    root.style.setProperty('scollbar-gutter', 'stable');
    this.lastY = window.scrollY;

    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('touchstart', this.onTouchStart, { passive: true });
    window.addEventListener('touchmove', this.onTouchMove, { passive: false });
    window.addEventListener('keydown', this.onKeyDown);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('wheel', this.onWheel);
      window.removeEventListener('touchstart', this.onTouchStart);
      window.removeEventListener('touchmove', this.onTouchMove);
      window.removeEventListener('keydown', this.onKeyDown);
      this.unlock();
      root.style.removeProperty('scrollbar-gutter');
    });

    const target = this.startAt();
    if (target !== null && target >= 0 && target < this.services().length) {
      afterNextRender(() => this.openAt(target), { injector: this.injector });
    }
  }

  private measure() {
    const scene = this.scene().nativeElement;
    const pin = this.pin().nativeElement;
    const headerHeight = parseFloat(getComputedStyle(pin).top) || 0;
    const pinHeight = pin.offsetHeight;
    const zone = scene.offsetHeight - pinHeight;
    const start = window.scrollY + scene.getBoundingClientRect().top - headerHeight;
    return { start, end: start + zone, zone, pinHeight };
  }

  private onScroll = () => {
    const y = window.scrollY;
    const previous = this.lastY;
    this.lastY = y;
    if (this.locked) return;

    const { start, end } = this.measure();
    const fromAbove = previous < start && y >= start;
    const fromBelow = previous > end && y <= end;
    if (!fromAbove && !fromBelow) return;

    const clamped = Math.min(Math.max(y, start), end);
    if (clamped !== y) window.scrollTo({ top: clamped, behavior: 'instant' });

    this.lock(fromAbove ? 0 : this.services().length - 1);
  }

  private lock(startIndex: number) {
    const now = performance.now();
    this.locked = true;
    this.index.set(startIndex);

    this.armed = false;
    this.lastAt = now;
    this.lastMagnitude = Number.POSITIVE_INFINITY;
    this.touchHandled = true;
    this.busyUntil = now + 250;

    const root = this.doc.documentElement.style;
    root.setProperty('overflow', 'hidden');
    root.setProperty('touch-action', 'none');
    root.setProperty('overscroll-behavior', 'none');
  }

  private unlock() {
    this.locked = false;
    const root = this.doc.documentElement.style;
    root.removeProperty('overflow');
    root.removeProperty('touch-action');
    root.removeProperty('overscroll-behavior');
  }

  private step(direction: Direction) {
    const next = this.index() + direction;
    if (next < 0 || next >= this.services().length) {
      this.exit(direction);
      return;
    }
    this.index.set(next);
    this.busyUntil = performance.now() + COOLDOWN_MS;
  }

  private exit(direction: Direction) {
    const { start, zone, pinHeight } = this.measure();
    this.unlock();
    this.busyUntil = performance.now() + EXIT_MS;

    const target = direction > 0 ? start + zone + pinHeight : Math.max(0, start - pinHeight);
    window.scrollTo({ top: target, behavior: 'smooth'});
  }

  private openAt(index: number) {
    const { start } = this.measure();
    window.scrollTo({ top: start, behavior: 'instant'});
    this.lastY = window.scrollY;
    this.lock(index);
  }

  private onWheel = (e: WheelEvent) => {
    if (!this.locked || e.ctrlKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();

    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
    const magnitude = Math.abs(e.deltaY * unit);

    const now = performance.now();
    const gap = now - this.lastAt;
    const rising = magnitude > this.lastMagnitude * 1.5 + 5;
    this.lastAt = now;
    this.lastMagnitude = magnitude;

    if (now < this.busyUntil) return;

    if(!this.armed) {
      if (gap > QUIET_MS || rising) this.armed = true;
      else return;
    }
    if (magnitude < MIN_DELTA) return;

    this.armed = false;
    this.step(e.deltaY > 0 ? 1 : -1);
  }

  private onTouchStart = (e: TouchEvent) => {
    this.touchStartX = e.touches[0].clientX;
    this.touchStartY = e.touches[0].clientY;
    this.touchHandled = false;
  }

  private onTouchMove = (e: TouchEvent) => {
    if (!this.locked) return;
    if (e.cancelable) e.preventDefault();
    if (this.touchHandled) return;

    const dx = this.touchStartX - e.touches[0].clientX;
    const dy = this.touchStartY - e.touches[0].clientY;
    if (Math.abs(dy) < SWIPE_PX || Math.abs(dx) > Math.abs(dy)) return;

    this.touchHandled = true;
    if (performance.now() < this.busyUntil) return;
    this.step(dy > 0 ? 1 : -1);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (!this.locked || e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as Element | null)?.closest?.('input, textarea, select, button, a, [contenteditable]')) return;

    let direction: Direction;
    switch (e.key) {
      case 'ArrowDown':
      case 'PageDown': 
        direction = 1;
        break;
      case 'ArrowUp':
      case 'PageUp':
        direction = -1;
        break;
      case ' ':
        direction = e.shiftKey ? -1 : 1;
        break;
      default:
        return;
    }

    e.preventDefault();
    if (performance.now() < this.busyUntil) return;
    this.step(direction);
  }
}
