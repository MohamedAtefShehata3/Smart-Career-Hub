import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MassageHr } from './massage-hr';

describe('MassageHr', () => {
  let component: MassageHr;
  let fixture: ComponentFixture<MassageHr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MassageHr],
    }).compileComponents();

    fixture = TestBed.createComponent(MassageHr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
