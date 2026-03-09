import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { StatsService } from '../../services/stats.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return 0 for softballCount when no stats exist', () => {
    expect(component.softballCount()).toBe(0);
  });

  it('should return 0 for outdoorCount when no rounds exist', () => {
    expect(component.outdoorCount()).toBe(0);
  });

  it('should return 0 for indoorCount when no rounds exist', () => {
    expect(component.indoorCount()).toBe(0);
  });

  it('should reflect added softball stats in softballCount', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: '1', date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 2 });
    expect(component.softballCount()).toBe(1);
  });

  it('should update softballCount when multiple stats are added', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: '1', date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 2 });
    service.addSoftballStat({ id: '2', date: '2024-01-02', opponent: 'Team B', hits: 1, atBats: 3, runs: 0, rbis: 0 });
    expect(component.softballCount()).toBe(2);
  });

  it('should reflect added outdoor rounds in outdoorCount', () => {
    const service = TestBed.inject(StatsService);
    service.addOutdoorGolfRound({ id: '1', date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2 });
    expect(component.outdoorCount()).toBe(1);
  });

  it('should update outdoorCount when multiple rounds are added', () => {
    const service = TestBed.inject(StatsService);
    service.addOutdoorGolfRound({ id: '1', date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2 });
    service.addOutdoorGolfRound({ id: '2', date: '2024-01-02', course: 'Augusta', score: 90, pars: 8, birdies: 1 });
    expect(component.outdoorCount()).toBe(2);
  });

  it('should reflect added indoor rounds in indoorCount', () => {
    const service = TestBed.inject(StatsService);
    service.addIndoorGolfRound({ id: '1', date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [] });
    expect(component.indoorCount()).toBe(1);
  });

  it('should update indoorCount when multiple rounds are added', () => {
    const service = TestBed.inject(StatsService);
    service.addIndoorGolfRound({ id: '1', date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [] });
    service.addIndoorGolfRound({ id: '2', date: '2024-01-02', course: 'X-Golf', score: 34, teammates: [] });
    expect(component.indoorCount()).toBe(2);
  });

  it('should not mix counts between different stat types', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: '1', date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 2 });
    service.addSoftballStat({ id: '2', date: '2024-01-02', opponent: 'Team B', hits: 1, atBats: 3, runs: 0, rbis: 0 });
    service.addOutdoorGolfRound({ id: '3', date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2 });

    expect(component.softballCount()).toBe(2);
    expect(component.outdoorCount()).toBe(1);
    expect(component.indoorCount()).toBe(0);
  });
});
