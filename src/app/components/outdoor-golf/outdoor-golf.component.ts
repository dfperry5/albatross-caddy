import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StatsService } from '../../services/stats.service';
import { OutdoorGolfRound } from '../../models/stats.model';

@Component({
  selector: 'app-outdoor-golf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './outdoor-golf.component.html'
})
export class OutdoorGolfComponent {
  private statsService = inject(StatsService);
  
  rounds = () => this.statsService.outdoorGolfRounds().outdoorGolf;

  newRound: Partial<OutdoorGolfRound> = {
    date: new Date().toISOString().split('T')[0],
    course: '',
    score: 72,
    pars: 0,
    birdies: 0,
    notes: ''
  };

  addRound() {
    if (!this.newRound.course) return;
    
    const round: OutdoorGolfRound = {
      ...(this.newRound as OutdoorGolfRound),
      id: crypto.randomUUID()
    };
    
    this.statsService.addOutdoorGolfRound(round);
    this.resetForm();
  }

  deleteRound(id: string) {
    this.statsService.deleteOutdoorGolfRound(id);
  }

  resetForm() {
    this.newRound = {
      date: new Date().toISOString().split('T')[0],
      course: '',
      score: 72,
      pars: 0,
      birdies: 0,
      notes: ''
    };
  }

  getAverageScore() {
    const r = this.rounds();
    if (r.length === 0) return '-';
    const totalScore = r.reduce((acc, curr) => acc + curr.score, 0);
    return (totalScore / r.length).toFixed(1);
  }
}
