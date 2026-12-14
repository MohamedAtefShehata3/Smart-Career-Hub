import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkShops } from './work-shops';

describe('WorkShops', () => {
  let component: WorkShops;
  let fixture: ComponentFixture<WorkShops>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkShops],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkShops);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
