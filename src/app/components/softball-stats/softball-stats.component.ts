import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StatsService } from '../../services/stats.service';
import { SoftballStat } from '../../models/stats.model';

@Component({
  selector: 'app-softball-stats',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './softball-stats.component.html'
})
export class SoftballStatsComponent {
  private statsService = inject(StatsService);
  
  stats = () => this.statsService.softballStats().softball;

  newStat: Partial<SoftballStat> = {
    date: new Date().toISOString().split('T')[0],
    opponent: '',
    hits: 0,
    atBats: 0,
    runs: 0,
    rbis: 0
  };

  addStat() {
    if (!this.newStat.opponent) return;
    
    const stat: SoftballStat = {
      ...(this.newStat as SoftballStat),
      id: crypto.randomUUID()
    };
    
    this.statsService.addSoftballStat(stat);
    this.resetForm();
  }

  deleteStat(id: string) {
    this.statsService.deleteSoftballStat(id);
  }

  resetForm() {
    this.newStat = {
      date: new Date().toISOString().split('T')[0],
      opponent: '',
      hits: 0,
      atBats: 0,
      runs: 0,
      rbis: 0
    };
  }

  getAverage() {
    const s = this.stats();
    if (s.length === 0) return '.000';
    const totalHits = s.reduce((acc, curr) => acc + curr.hits, 0);
    const totalAtBats = s.reduce((acc, curr) => acc + curr.atBats, 0);
    if (totalAtBats === 0) return '.000';
    return (totalHits / totalAtBats).toFixed(3);
  }
}
