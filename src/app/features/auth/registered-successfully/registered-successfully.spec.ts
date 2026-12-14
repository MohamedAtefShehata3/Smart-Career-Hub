import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisteredSuccessfully } from './registered-successfully';

describe('RegisteredSuccessfully', () => {
  let component: RegisteredSuccessfully;
  let fixture: ComponentFixture<RegisteredSuccessfully>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisteredSuccessfully],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisteredSuccessfully);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
