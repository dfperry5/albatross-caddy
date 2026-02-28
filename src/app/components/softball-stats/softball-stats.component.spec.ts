import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftballStatsComponent } from './softball-stats.component';

describe('SoftballStatsComponent', () => {
  let component: SoftballStatsComponent;
  let fixture: ComponentFixture<SoftballStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoftballStatsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoftballStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
