import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackModel } from './track-model';

describe('TrackModel', () => {
  let component: TrackModel;
  let fixture: ComponentFixture<TrackModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackModel],
    }).compileComponents();

    fixture = TestBed.createComponent(TrackModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
