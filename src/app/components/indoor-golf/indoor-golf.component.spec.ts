import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndoorGolfComponent } from './indoor-golf.component';

describe('IndoorGolfComponent', () => {
  let component: IndoorGolfComponent;
  let fixture: ComponentFixture<IndoorGolfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndoorGolfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndoorGolfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
