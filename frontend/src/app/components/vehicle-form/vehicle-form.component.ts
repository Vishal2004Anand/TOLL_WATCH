import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TollLogService } from '../../services/toll-log.service';
import { CreateTollLogDto, VehicleType, TollStatus } from '../../models/toll-log.model';
import { TollLog } from '../../models/toll-log.model';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicle-form.component.html',
  styleUrls: ['./vehicle-form.component.css'],
})
export class VehicleFormComponent {
  @Output() entryAdded = new EventEmitter<TollLog>();

  formData: CreateTollLogDto = {
    licensePlate: '',
    vehicleType: 'Car',
    isOfficial: false,
    status: 'Pending',
  };

  vehicleTypes: VehicleType[] = ['Car', 'Motorcycle', 'Truck'];
  statusOptions: TollStatus[] = ['Paid', 'Pending', 'Violation'];
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(private tollLogService: TollLogService) {}

  get estimatedFee(): number {
    if (this.formData.isOfficial) return 0;
    const fees: Record<VehicleType, number> = { Car: 5, Motorcycle: 2, Truck: 10 };
    return fees[this.formData.vehicleType];
  }

  onSubmit(): void {
    if (!this.formData.licensePlate.trim()) {
      this.errorMessage = 'License plate is required.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.tollLogService.createLog(this.formData).subscribe({
      next: (newLog) => {
        this.isSubmitting = false;
        this.successMessage = `Vehicle ${newLog.licensePlate} logged. Fee: $${newLog.tollFee.toFixed(2)}`;
        this.entryAdded.emit(newLog);
        this.resetForm();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.error?.message || 'Failed to submit. Is the backend running?';
      },
    });
  }

  private resetForm(): void {
    this.formData = {
      licensePlate: '',
      vehicleType: 'Car',
      isOfficial: false,
      status: 'Pending',
    };
  }
}
