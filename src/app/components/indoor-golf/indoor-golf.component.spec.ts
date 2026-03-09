import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndoorGolfComponent } from './indoor-golf.component';
import { StatsService } from '../../services/stats.service';

describe('IndoorGolfComponent', () => {
  let component: IndoorGolfComponent;
  let fixture: ComponentFixture<IndoorGolfComponent>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [IndoorGolfComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(IndoorGolfComponent);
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
    expect(component.newRound.score).toBe(36);
    expect(component.newRound.teammates).toEqual([]);
    expect(component.newRound.notes).toBe('');
    expect(component.teammatesInput).toBe('');
  });

  it('should return "-" for getAverageScore when no rounds exist', () => {
    expect(component.getAverageScore()).toBe('-');
  });

  it('should calculate average score for a single round', () => {
    const service = TestBed.inject(StatsService);
    service.addIndoorGolfRound({ id: '1', date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [] });
    expect(component.getAverageScore()).toBe('36.0');
  });

  it('should calculate average score correctly for multiple rounds', () => {
    const service = TestBed.inject(StatsService);
    service.addIndoorGolfRound({ id: '1', date: '2024-01-01', course: 'TopGolf', score: 34, teammates: [] });
    service.addIndoorGolfRound({ id: '2', date: '2024-01-02', course: 'TopGolf', score: 38, teammates: [] });
    expect(component.getAverageScore()).toBe('36.0');
  });

  it('should not add round when course is empty', () => {
    component.newRound.course = '';
    component.addRound();
    expect(component.rounds().length).toBe(0);
  });

  it('should add round when course is provided', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.addRound();
    expect(component.rounds().length).toBe(1);
    expect(component.rounds()[0].course).toBe('TopGolf');
  });

  it('should assign an id when adding a round', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.addRound();
    expect(component.rounds()[0].id).toBeTruthy();
  });

  it('should generate unique ids for each added round', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.addRound();
    component.newRound = { date: '2024-01-02', course: 'X-Golf', score: 34, teammates: [], notes: '' };
    component.addRound();
    const ids = component.rounds().map(r => r.id);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('should parse teammates from comma-separated input', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.teammatesInput = 'Alice,Bob,Charlie';
    component.addRound();
    expect(component.rounds()[0].teammates).toEqual(['Alice', 'Bob', 'Charlie']);
  });

  it('should trim whitespace from each teammate name', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.teammatesInput = '  Alice  ,  Bob  ';
    component.addRound();
    expect(component.rounds()[0].teammates).toEqual(['Alice', 'Bob']);
  });

  it('should filter out empty strings from teammates', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.teammatesInput = 'Alice,,Bob';
    component.addRound();
    expect(component.rounds()[0].teammates).toEqual(['Alice', 'Bob']);
  });

  it('should handle empty teammates input as an empty array', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.teammatesInput = '';
    component.addRound();
    expect(component.rounds()[0].teammates).toEqual([]);
  });

  it('should handle whitespace-only teammates input as an empty array', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.teammatesInput = '   ';
    component.addRound();
    expect(component.rounds()[0].teammates).toEqual([]);
  });

  it('should reset form after adding a round', () => {
    component.newRound = { date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [], notes: 'Fun night' };
    component.teammatesInput = 'Alice, Bob';
    component.addRound();
    expect(component.newRound.course).toBe('');
    expect(component.newRound.score).toBe(36);
    expect(component.newRound.notes).toBe('');
    expect(component.teammatesInput).toBe('');
  });

  it('should reset form date to today after adding a round', () => {
    const today = new Date().toISOString().split('T')[0];
    component.newRound = { date: '2020-01-01', course: 'TopGolf', score: 36, teammates: [], notes: '' };
    component.addRound();
    expect(component.newRound.date).toBe(today);
  });

  it('should delete a round by id', () => {
    const service = TestBed.inject(StatsService);
    service.addIndoorGolfRound({ id: 'abc', date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [] });
    expect(component.rounds().length).toBe(1);
    component.deleteRound('abc');
    expect(component.rounds().length).toBe(0);
  });

  it('should only delete the round with the matching id', () => {
    const service = TestBed.inject(StatsService);
    service.addIndoorGolfRound({ id: 'abc', date: '2024-01-01', course: 'TopGolf', score: 36, teammates: [] });
    service.addIndoorGolfRound({ id: 'def', date: '2024-01-02', course: 'X-Golf', score: 34, teammates: [] });
    component.deleteRound('abc');
    expect(component.rounds().length).toBe(1);
    expect(component.rounds()[0].id).toBe('def');
  });
});
