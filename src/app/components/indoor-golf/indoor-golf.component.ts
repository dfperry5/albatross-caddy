import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StatsService } from '../../services/stats.service';
import { IndoorGolfRound } from '../../models/stats.model';

@Component({
  selector: 'app-indoor-golf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './indoor-golf.component.html'
})
export class IndoorGolfComponent {
  private statsService = inject(StatsService);
  
  rounds = () => this.statsService.indoorGolfRounds().indoorGolf;

  newRound: Partial<IndoorGolfRound> = {
    date: new Date().toISOString().split('T')[0],
    course: '',
    score: 36,
    teammates: [],
    notes: ''
  };

  teammatesInput = '';

  addRound() {
    if (!this.newRound.course) return;
    
    const round: IndoorGolfRound = {
      ...(this.newRound as IndoorGolfRound),
      id: crypto.randomUUID(),
      teammates: this.teammatesInput.split(',').map(t => t.trim()).filter(t => t !== '')
    };
    
    this.statsService.addIndoorGolfRound(round);
    this.resetForm();
  }

  deleteRound(id: string) {
    this.statsService.deleteIndoorGolfRound(id);
  }

  resetForm() {
    this.newRound = {
      date: new Date().toISOString().split('T')[0],
      course: '',
      score: 36,
      teammates: [],
      notes: ''
    };
    this.teammatesInput = '';
  }

  getAverageScore() {
    const r = this.rounds();
    if (r.length === 0) return '-';
    const totalScore = r.reduce((acc, curr) => acc + curr.score, 0);
    return (totalScore / r.length).toFixed(1);
  }
}
