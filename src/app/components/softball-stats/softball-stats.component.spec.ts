import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftballStatsComponent } from './softball-stats.component';
import { StatsService } from '../../services/stats.service';

describe('SoftballStatsComponent', () => {
  let component: SoftballStatsComponent;
  let fixture: ComponentFixture<SoftballStatsComponent>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [SoftballStatsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SoftballStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize newStat with today\'s date and default values', () => {
    const today = new Date().toISOString().split('T')[0];
    expect(component.newStat.date).toBe(today);
    expect(component.newStat.opponent).toBe('');
    expect(component.newStat.hits).toBe(0);
    expect(component.newStat.atBats).toBe(0);
    expect(component.newStat.runs).toBe(0);
    expect(component.newStat.rbis).toBe(0);
  });

  it('should return ".000" for getAverage when no stats exist', () => {
    expect(component.getAverage()).toBe('.000');
  });

  it('should return ".000" for getAverage when total at-bats is zero', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: '1', date: '2024-01-01', opponent: 'Team A', hits: 0, atBats: 0, runs: 0, rbis: 0 });
    expect(component.getAverage()).toBe('.000');
  });

  it('should calculate batting average correctly', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: '1', date: '2024-01-01', opponent: 'Team A', hits: 3, atBats: 4, runs: 1, rbis: 2 });
    service.addSoftballStat({ id: '2', date: '2024-01-02', opponent: 'Team B', hits: 1, atBats: 4, runs: 0, rbis: 0 });
    // 4 hits / 8 at-bats = 0.500
    expect(component.getAverage()).toBe('0.500');
  });

  it('should calculate batting average with a single stat', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: '1', date: '2024-01-01', opponent: 'Team A', hits: 1, atBats: 3, runs: 0, rbis: 0 });
    expect(component.getAverage()).toBe('0.333');
  });

  it('should not add stat when opponent is empty', () => {
    component.newStat.opponent = '';
    component.addStat();
    expect(component.stats().length).toBe(0);
  });

  it('should add stat when opponent is provided', () => {
    component.newStat = { date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 };
    component.addStat();
    expect(component.stats().length).toBe(1);
    expect(component.stats()[0].opponent).toBe('Team A');
  });

  it('should assign an id when adding a stat', () => {
    component.newStat = { date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 };
    component.addStat();
    expect(component.stats()[0].id).toBeTruthy();
  });

  it('should generate unique ids for each added stat', () => {
    component.newStat = { date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 };
    component.addStat();
    component.newStat = { date: '2024-01-02', opponent: 'Team B', hits: 1, atBats: 3, runs: 0, rbis: 0 };
    component.addStat();
    const ids = component.stats().map(s => s.id);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('should reset form after adding a stat', () => {
    component.newStat = { date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 };
    component.addStat();
    expect(component.newStat.opponent).toBe('');
    expect(component.newStat.hits).toBe(0);
    expect(component.newStat.atBats).toBe(0);
    expect(component.newStat.runs).toBe(0);
    expect(component.newStat.rbis).toBe(0);
  });

  it('should reset form date to today after adding a stat', () => {
    const today = new Date().toISOString().split('T')[0];
    component.newStat = { date: '2020-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 };
    component.addStat();
    expect(component.newStat.date).toBe(today);
  });

  it('should delete a stat by id', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: 'abc', date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 });
    expect(component.stats().length).toBe(1);
    component.deleteStat('abc');
    expect(component.stats().length).toBe(0);
  });

  it('should only delete the stat with the matching id', () => {
    const service = TestBed.inject(StatsService);
    service.addSoftballStat({ id: 'abc', date: '2024-01-01', opponent: 'Team A', hits: 2, atBats: 4, runs: 1, rbis: 1 });
    service.addSoftballStat({ id: 'def', date: '2024-01-02', opponent: 'Team B', hits: 1, atBats: 3, runs: 0, rbis: 0 });
    component.deleteStat('abc');
    expect(component.stats().length).toBe(1);
    expect(component.stats()[0].id).toBe('def');
  });
});
