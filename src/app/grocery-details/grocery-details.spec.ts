import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroceryDetails } from './grocery-details';

describe('GroceryDetails', () => {
  let component: GroceryDetails;
  let fixture: ComponentFixture<GroceryDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroceryDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroceryDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
