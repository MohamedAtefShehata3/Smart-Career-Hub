import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoadMaps } from './road-maps';

describe('RoadMaps', () => {
  let component: RoadMaps;
  let fixture: ComponentFixture<RoadMaps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoadMaps],
    }).compileComponents();

    fixture = TestBed.createComponent(RoadMaps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
