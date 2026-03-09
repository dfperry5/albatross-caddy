import { TestBed } from '@angular/core/testing';

import { StatsService } from './stats.service';
import { SoftballStat, OutdoorGolfRound, IndoorGolfRound } from '../models/stats.model';

describe('StatsService', () => {
  let service: StatsService;

  const mockSoftballStat: SoftballStat = {
    id: '1',
    date: '2024-01-01',
    opponent: 'Team A',
    hits: 2,
    atBats: 4,
    runs: 1,
    rbis: 2
  };

  const mockOutdoorRound: OutdoorGolfRound = {
    id: '2',
    date: '2024-01-01',
    course: 'Pine Valley',
    score: 85,
    pars: 10,
    birdies: 2,
    notes: 'Good round'
  };

  const mockIndoorRound: IndoorGolfRound = {
    id: '3',
    date: '2024-01-01',
    course: 'TopGolf',
    score: 38,
    teammates: ['Alice', 'Bob'],
    notes: 'Fun night'
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatsService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with empty arrays when localStorage is empty', () => {
    expect(service.softballStats().softball).toEqual([]);
    expect(service.outdoorGolfRounds().outdoorGolf).toEqual([]);
    expect(service.indoorGolfRounds().indoorGolf).toEqual([]);
  });

  it('should load existing stats from localStorage on creation', () => {
    const stored = {
      softball: [mockSoftballStat],
      outdoorGolf: [mockOutdoorRound],
      indoorGolf: [mockIndoorRound]
    };
    localStorage.setItem('albatross_caddy_stats', JSON.stringify(stored));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const newService = TestBed.inject(StatsService);

    expect(newService.softballStats().softball.length).toBe(1);
    expect(newService.outdoorGolfRounds().outdoorGolf.length).toBe(1);
    expect(newService.indoorGolfRounds().indoorGolf.length).toBe(1);
  });

  describe('Softball Stats', () => {
    it('should add a softball stat', () => {
      service.addSoftballStat(mockSoftballStat);
      expect(service.softballStats().softball.length).toBe(1);
      expect(service.softballStats().softball[0]).toEqual(mockSoftballStat);
    });

    it('should persist softball stat to localStorage', () => {
      service.addSoftballStat(mockSoftballStat);
      const stored = JSON.parse(localStorage.getItem('albatross_caddy_stats')!);
      expect(stored.softball.length).toBe(1);
      expect(stored.softball[0].id).toBe('1');
    });

    it('should add multiple softball stats', () => {
      const stat2: SoftballStat = { ...mockSoftballStat, id: '2', opponent: 'Team B' };
      service.addSoftballStat(mockSoftballStat);
      service.addSoftballStat(stat2);
      expect(service.softballStats().softball.length).toBe(2);
    });

    it('should delete a softball stat by id', () => {
      service.addSoftballStat(mockSoftballStat);
      service.deleteSoftballStat('1');
      expect(service.softballStats().softball.length).toBe(0);
    });

    it('should only delete the softball stat with the matching id', () => {
      const stat2: SoftballStat = { ...mockSoftballStat, id: '2', opponent: 'Team B' };
      service.addSoftballStat(mockSoftballStat);
      service.addSoftballStat(stat2);
      service.deleteSoftballStat('1');
      expect(service.softballStats().softball.length).toBe(1);
      expect(service.softballStats().softball[0].id).toBe('2');
    });

    it('should not affect other stats when deleting a softball stat', () => {
      service.addSoftballStat(mockSoftballStat);
      service.addOutdoorGolfRound(mockOutdoorRound);
      service.deleteSoftballStat('1');
      expect(service.outdoorGolfRounds().outdoorGolf.length).toBe(1);
    });
  });

  describe('Outdoor Golf Rounds', () => {
    it('should add an outdoor golf round', () => {
      service.addOutdoorGolfRound(mockOutdoorRound);
      expect(service.outdoorGolfRounds().outdoorGolf.length).toBe(1);
      expect(service.outdoorGolfRounds().outdoorGolf[0]).toEqual(mockOutdoorRound);
    });

    it('should persist outdoor golf round to localStorage', () => {
      service.addOutdoorGolfRound(mockOutdoorRound);
      const stored = JSON.parse(localStorage.getItem('albatross_caddy_stats')!);
      expect(stored.outdoorGolf.length).toBe(1);
      expect(stored.outdoorGolf[0].id).toBe('2');
    });

    it('should add multiple outdoor golf rounds', () => {
      const round2: OutdoorGolfRound = { ...mockOutdoorRound, id: '4', course: 'Augusta' };
      service.addOutdoorGolfRound(mockOutdoorRound);
      service.addOutdoorGolfRound(round2);
      expect(service.outdoorGolfRounds().outdoorGolf.length).toBe(2);
    });

    it('should delete an outdoor golf round by id', () => {
      service.addOutdoorGolfRound(mockOutdoorRound);
      service.deleteOutdoorGolfRound('2');
      expect(service.outdoorGolfRounds().outdoorGolf.length).toBe(0);
    });

    it('should only delete the outdoor round with the matching id', () => {
      const round2: OutdoorGolfRound = { ...mockOutdoorRound, id: '4', course: 'Augusta' };
      service.addOutdoorGolfRound(mockOutdoorRound);
      service.addOutdoorGolfRound(round2);
      service.deleteOutdoorGolfRound('2');
      expect(service.outdoorGolfRounds().outdoorGolf.length).toBe(1);
      expect(service.outdoorGolfRounds().outdoorGolf[0].id).toBe('4');
    });

    it('should not affect other stats when deleting an outdoor round', () => {
      service.addSoftballStat(mockSoftballStat);
      service.addOutdoorGolfRound(mockOutdoorRound);
      service.deleteOutdoorGolfRound('2');
      expect(service.softballStats().softball.length).toBe(1);
    });
  });

  describe('Indoor Golf Rounds', () => {
    it('should add an indoor golf round', () => {
      service.addIndoorGolfRound(mockIndoorRound);
      expect(service.indoorGolfRounds().indoorGolf.length).toBe(1);
      expect(service.indoorGolfRounds().indoorGolf[0]).toEqual(mockIndoorRound);
    });

    it('should persist indoor golf round to localStorage', () => {
      service.addIndoorGolfRound(mockIndoorRound);
      const stored = JSON.parse(localStorage.getItem('albatross_caddy_stats')!);
      expect(stored.indoorGolf.length).toBe(1);
      expect(stored.indoorGolf[0].id).toBe('3');
    });

    it('should add multiple indoor golf rounds', () => {
      const round2: IndoorGolfRound = { ...mockIndoorRound, id: '5', course: 'X-Golf' };
      service.addIndoorGolfRound(mockIndoorRound);
      service.addIndoorGolfRound(round2);
      expect(service.indoorGolfRounds().indoorGolf.length).toBe(2);
    });

    it('should delete an indoor golf round by id', () => {
      service.addIndoorGolfRound(mockIndoorRound);
      service.deleteIndoorGolfRound('3');
      expect(service.indoorGolfRounds().indoorGolf.length).toBe(0);
    });

    it('should only delete the indoor round with the matching id', () => {
      const round2: IndoorGolfRound = { ...mockIndoorRound, id: '5', course: 'X-Golf' };
      service.addIndoorGolfRound(mockIndoorRound);
      service.addIndoorGolfRound(round2);
      service.deleteIndoorGolfRound('3');
      expect(service.indoorGolfRounds().indoorGolf.length).toBe(1);
      expect(service.indoorGolfRounds().indoorGolf[0].id).toBe('5');
    });

    it('should not affect other stats when deleting an indoor round', () => {
      service.addSoftballStat(mockSoftballStat);
      service.addIndoorGolfRound(mockIndoorRound);
      service.deleteIndoorGolfRound('3');
      expect(service.softballStats().softball.length).toBe(1);
    });
  });
});
