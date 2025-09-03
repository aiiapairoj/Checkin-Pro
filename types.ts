
export interface User {
  id: string;
  name: string;
  position: string;
  isManager: boolean;
  profilePicture: string;
}

export interface CheckInRecord {
  id: string;
  userId: string;
  checkInTime: Date;
  checkOutTime: Date | null;
  location: string;
}

export enum RequestStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  type: string;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: RequestStatus;
}

export interface OtRequest {
  id: string;
  userId: string;
  userName: string;
  date: Date;
  hours: number;
  reason: string;
  status: RequestStatus;
}

export enum View {
  Dashboard = 'DASHBOARD',
  History = 'HISTORY',
  Request = 'REQUEST',
  Approvals = 'APPROVALS',
  Profile = 'PROFILE',
}
