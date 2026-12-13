import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrezCard } from './prez-card';

describe('ServiceCard', () => {
  let component: PrezCard;
  let fixture: ComponentFixture<PrezCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrezCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PrezCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
