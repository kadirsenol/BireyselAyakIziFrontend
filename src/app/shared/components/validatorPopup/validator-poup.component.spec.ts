import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidatorPoupComponent } from './validator-poup.component';

describe('ValidatorPoupComponent', () => {
  let component: ValidatorPoupComponent;
  let fixture: ComponentFixture<ValidatorPoupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ValidatorPoupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidatorPoupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
