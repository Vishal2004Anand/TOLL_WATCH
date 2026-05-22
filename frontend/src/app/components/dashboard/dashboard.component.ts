import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TollLogService } from '../../services/toll-log.service';
import { TollLog } from '../../models/toll-log.model';
import { VehicleFormComponent } from '../vehicle-form/vehicle-form.component';
import { VehicleTableComponent } from '../vehicle-table/vehicle-table.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, VehicleFormComponent, VehicleTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  logs: TollLog[] = [];
  isLoading = true;
  errorMessage = '';
  showForm = false;

  constructor(private tollLogService: TollLogService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.tollLogService.getLogs().subscribe({
      next: (data) => {
        this.logs = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Cannot connect to backend. Make sure the server is running on port 3000.';
        this.isLoading = false;
      },
    });
  }

  onEntryAdded(newLog: TollLog): void {
    this.logs = [newLog, ...this.logs];
    this.showForm = false;
  }

  onLogsChange(updated: TollLog[]): void {
    this.logs = updated;
  }

  get stats() {
    const total = this.logs.length;
    const paid = this.logs.filter((l) => l.status === 'Paid').length;
    const violations = this.logs.filter((l) => l.status === 'Violation').length;
    const revenue = this.logs.reduce((s, l) => s + l.tollFee, 0);
    return { total, paid, violations, revenue };
  }
}
