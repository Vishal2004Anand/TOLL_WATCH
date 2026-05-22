import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TollLog, VehicleType, TollStatus } from '../../models/toll-log.model';
import { TollLogService } from '../../services/toll-log.service';

@Component({
  selector: 'app-vehicle-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicle-table.component.html',
  styleUrls: ['./vehicle-table.component.css'],
})
export class VehicleTableComponent implements OnChanges {
  @Input() logs: TollLog[] = [];
  @Output() logsChange = new EventEmitter<TollLog[]>();

  searchPlate = '';
  filterType: VehicleType | '' = '';
  filterStatus: TollStatus | '' = '';

  vehicleTypes: VehicleType[] = ['Car', 'Motorcycle', 'Truck'];
  statusOptions: TollStatus[] = ['Paid', 'Pending', 'Violation'];

  filteredLogs: TollLog[] = [];
  openStatusId: string | null = null;

  constructor(private tollLogService: TollLogService) {}

  toggleStatusMenu(id: string): void {
    this.openStatusId = this.openStatusId === id ? null : id;
  }

  ngOnChanges(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredLogs = this.logs.filter((log) => {
      const plateMatch = log.licensePlate
        .toLowerCase()
        .includes(this.searchPlate.toLowerCase());
      const typeMatch = this.filterType ? log.vehicleType === this.filterType : true;
      const statusMatch = this.filterStatus ? log.status === this.filterStatus : true;
      return plateMatch && typeMatch && statusMatch;
    });
  }

  toggleFlag(log: TollLog): void {
    this.tollLogService.updateLog(log.id, { flagged: !log.flagged }).subscribe({
      next: (updated) => {
        const index = this.logs.findIndex((l) => l.id === updated.id);
        if (index !== -1) {
          this.logs[index] = updated;
          this.logsChange.emit([...this.logs]);
          this.applyFilters();
        }
      },
    });
  }

  changeStatus(log: TollLog, status: TollStatus): void {
    this.openStatusId = null;
    this.tollLogService.updateLog(log.id, { status }).subscribe({
      next: (updated) => {
        const index = this.logs.findIndex((l) => l.id === updated.id);
        if (index !== -1) {
          this.logs[index] = updated;
          this.logsChange.emit([...this.logs]);
          this.applyFilters();
        }
      },
    });
  }

  deleteLog(id: string): void {
    if (!confirm('Delete this record?')) return;
    this.tollLogService.deleteLog(id).subscribe({
      next: () => {
        this.logs = this.logs.filter((l) => l.id !== id);
        this.logsChange.emit([...this.logs]);
        this.applyFilters();
      },
    });
  }

  clearFilters(): void {
    this.searchPlate = '';
    this.filterType = '';
    this.filterStatus = '';
    this.applyFilters();
  }

  get totalRevenue(): number {
    return this.filteredLogs.reduce((sum, l) => sum + l.tollFee, 0);
  }
}
