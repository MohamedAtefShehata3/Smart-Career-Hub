import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InterViews } from './inter-views';

describe('InterViews', () => {
  let component: InterViews;
  let fixture: ComponentFixture<InterViews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterViews],
    }).compileComponents();

    fixture = TestBed.createComponent(InterViews);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
