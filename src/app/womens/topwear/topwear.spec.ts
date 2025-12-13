import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Topwear } from './topwear';

describe('Topwear', () => {
  let component: Topwear;
  let fixture: ComponentFixture<Topwear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Topwear]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Topwear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
