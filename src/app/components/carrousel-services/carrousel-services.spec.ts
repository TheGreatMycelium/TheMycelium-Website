import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarrouselServices } from './carrousel-services';

describe('CarrousselServices', () => {
  let component: CarrouselServices;
  let fixture: ComponentFixture<CarrouselServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrouselServices],
    }).compileComponents();

    fixture = TestBed.createComponent(CarrouselServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
