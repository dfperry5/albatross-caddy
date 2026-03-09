import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutdoorGolfComponent } from './outdoor-golf.component';
import { StatsService } from '../../services/stats.service';

describe('OutdoorGolfComponent', () => {
  let component: OutdoorGolfComponent;
  let fixture: ComponentFixture<OutdoorGolfComponent>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [OutdoorGolfComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(OutdoorGolfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize newRound with today\'s date and default values', () => {
    const today = new Date().toISOString().split('T')[0];
    expect(component.newRound.date).toBe(today);
    expect(component.newRound.course).toBe('');
    expect(component.newRound.score).toBe(72);
    expect(component.newRound.pars).toBe(0);
    expect(component.newRound.birdies).toBe(0);
    expect(component.newRound.notes).toBe('');
  });

  it('should return "-" for getAverageScore when no rounds exist', () => {
    expect(component.getAverageScore()).toBe('-');
  });

  it('should calculate average score for a single round', () => {
    const service = TestBed.inject(StatsService);
    service.addOutdoorGolfRound({ id: '1', date: '2024-01-01', course: 'Course A', score: 85, pars: 10, birdies: 2 });
    expect(component.getAverageScore()).toBe('85.0');
  });

  it('should calculate average score correctly for multiple rounds', () => {
    const service = TestBed.inject(StatsService);
    service.addOutdoorGolfRound({ id: '1', date: '2024-01-01', course: 'Course A', score: 80, pars: 10, birdies: 2 });
    service.addOutdoorGolfRound({ id: '2', date: '2024-01-02', course: 'Course B', score: 90, pars: 8, birdies: 1 });
    expect(component.getAverageScore()).toBe('85.0');
  });

  it('should not add round when course is empty', () => {
    component.newRound.course = '';
    component.addRound();
    expect(component.rounds().length).toBe(0);
  });

  it('should add round when course is provided', () => {
    component.newRound = { date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2, notes: '' };
    component.addRound();
    expect(component.rounds().length).toBe(1);
    expect(component.rounds()[0].course).toBe('Pine Valley');
  });

  it('should assign an id when adding a round', () => {
    component.newRound = { date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2, notes: '' };
    component.addRound();
    expect(component.rounds()[0].id).toBeTruthy();
  });

  it('should generate unique ids for each added round', () => {
    component.newRound = { date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2, notes: '' };
    component.addRound();
    component.newRound = { date: '2024-01-02', course: 'Augusta', score: 90, pars: 8, birdies: 1, notes: '' };
    component.addRound();
    const ids = component.rounds().map(r => r.id);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('should reset form after adding a round', () => {
    component.newRound = { date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2, notes: 'Great round' };
    component.addRound();
    expect(component.newRound.course).toBe('');
    expect(component.newRound.score).toBe(72);
    expect(component.newRound.pars).toBe(0);
    expect(component.newRound.birdies).toBe(0);
    expect(component.newRound.notes).toBe('');
  });

  it('should reset form date to today after adding a round', () => {
    const today = new Date().toISOString().split('T')[0];
    component.newRound = { date: '2020-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2, notes: '' };
    component.addRound();
    expect(component.newRound.date).toBe(today);
  });

  it('should delete a round by id', () => {
    const service = TestBed.inject(StatsService);
    service.addOutdoorGolfRound({ id: 'xyz', date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2 });
    expect(component.rounds().length).toBe(1);
    component.deleteRound('xyz');
    expect(component.rounds().length).toBe(0);
  });

  it('should only delete the round with the matching id', () => {
    const service = TestBed.inject(StatsService);
    service.addOutdoorGolfRound({ id: 'abc', date: '2024-01-01', course: 'Pine Valley', score: 85, pars: 10, birdies: 2 });
    service.addOutdoorGolfRound({ id: 'def', date: '2024-01-02', course: 'Augusta', score: 90, pars: 8, birdies: 1 });
    component.deleteRound('abc');
    expect(component.rounds().length).toBe(1);
    expect(component.rounds()[0].id).toBe('def');
  });
});
