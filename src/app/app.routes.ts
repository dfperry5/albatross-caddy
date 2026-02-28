import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SoftballStatsComponent } from './components/softball-stats/softball-stats.component';
import { OutdoorGolfComponent } from './components/outdoor-golf/outdoor-golf.component';
import { IndoorGolfComponent } from './components/indoor-golf/indoor-golf.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'softball', component: SoftballStatsComponent },
  { path: 'outdoor-golf', component: OutdoorGolfComponent },
  { path: 'indoor-golf', component: IndoorGolfComponent },
  { path: '**', redirectTo: '' }
];
