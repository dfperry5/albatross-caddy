import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatsService } from '../../services/stats.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private statsService = inject(StatsService);
  
  softballCount = () => this.statsService.softballStats().softball.length;
  outdoorCount = () => this.statsService.outdoorGolfRounds().outdoorGolf.length;
  indoorCount = () => this.statsService.indoorGolfRounds().indoorGolf.length;
}
