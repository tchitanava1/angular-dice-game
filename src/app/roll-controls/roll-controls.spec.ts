import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RollControls } from './roll-controls';

describe('RollControls', () => {
  let component: RollControls;
  let fixture: ComponentFixture<RollControls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RollControls]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RollControls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
