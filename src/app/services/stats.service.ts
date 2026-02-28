import { Injectable, signal } from '@angular/core';
import { AppStats, SoftballStat, OutdoorGolfRound, IndoorGolfRound } from '../models/stats.model';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private STORAGE_KEY = 'albatross_caddy_stats';

  // Use Angular Signals for reactivity
  private stats = signal<AppStats>(this.loadStats());

  softballStats = this.stats.asReadonly();
  outdoorGolfRounds = this.stats.asReadonly();
  indoorGolfRounds = this.stats.asReadonly();

  constructor() { }

  private loadStats(): AppStats {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return {
      softball: [],
      outdoorGolf: [],
      indoorGolf: []
    };
  }

  private saveStats(newStats: AppStats): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(newStats));
    this.stats.set(newStats);
  }

  addSoftballStat(stat: SoftballStat): void {
    const current = this.stats();
    this.saveStats({
      ...current,
      softball: [...current.softball, stat]
    });
  }

  deleteSoftballStat(id: string): void {
    const current = this.stats();
    this.saveStats({
      ...current,
      softball: current.softball.filter(s => s.id !== id)
    });
  }

  addOutdoorGolfRound(round: OutdoorGolfRound): void {
    const current = this.stats();
    this.saveStats({
      ...current,
      outdoorGolf: [...current.outdoorGolf, round]
    });
  }

  deleteOutdoorGolfRound(id: string): void {
    const current = this.stats();
    this.saveStats({
      ...current,
      outdoorGolf: current.outdoorGolf.filter(r => r.id !== id)
    });
  }

  addIndoorGolfRound(round: IndoorGolfRound): void {
    const current = this.stats();
    this.saveStats({
      ...current,
      indoorGolf: [...current.indoorGolf, round]
    });
  }

  deleteIndoorGolfRound(id: string): void {
    const current = this.stats();
    this.saveStats({
      ...current,
      indoorGolf: current.indoorGolf.filter(r => r.id !== id)
    });
  }
}
