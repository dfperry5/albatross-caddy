import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutdoorGolfComponent } from './outdoor-golf.component';

describe('OutdoorGolfComponent', () => {
  let component: OutdoorGolfComponent;
  let fixture: ComponentFixture<OutdoorGolfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutdoorGolfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutdoorGolfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
