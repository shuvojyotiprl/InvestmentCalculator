import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvenstmentResultComponent } from './invenstment-result.component';

describe('InvenstmentResultComponent', () => {
  let component: InvenstmentResultComponent;
  let fixture: ComponentFixture<InvenstmentResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvenstmentResultComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvenstmentResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
