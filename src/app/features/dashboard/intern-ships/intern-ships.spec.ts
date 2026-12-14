import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InternShips } from './intern-ships';

describe('InternShips', () => {
  let component: InternShips;
  let fixture: ComponentFixture<InternShips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternShips],
    }).compileComponents();

    fixture = TestBed.createComponent(InternShips);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
