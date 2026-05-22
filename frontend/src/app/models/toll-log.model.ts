export interface TollLog {
  id: string;
  licensePlate: string;
  vehicleType: VehicleType;
  timestamp: string;
  tollFee: number;
  status: TollStatus;
  isOfficial: boolean;
  flagged: boolean;
}

export type VehicleType = 'Car' | 'Truck' | 'Motorcycle';
export type TollStatus = 'Paid' | 'Pending' | 'Violation';

export interface CreateTollLogDto {
  licensePlate: string;
  vehicleType: VehicleType;
  isOfficial?: boolean;
  status?: TollStatus;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  total?: number;
  message?: string;
}
