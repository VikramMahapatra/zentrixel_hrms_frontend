export type Role = 'Admin' | 'Manager' | 'Employee';
export type Department = 'Engineering' | 'Sales' | 'HR' | 'Finance';
export type LeaveType = 'Casual' | 'Sick' | 'Earned';
export type LeaveStatus = 'draft' | 'pending' | 'approved' | 'rejected';
export type AttendanceStatus = 'present' | 'leave' | 'holiday' | 'absent';
export type TimesheetStatus = 'draft' | 'submitted' | 'approved' | 'rejected';
export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  department: Department;
  employeeId: string;
  phone?: string;
  avatar?: string;
}

export interface Employee extends User {
  hireDate: string;
  position: string;
  managerId?: string;
  leaveBalance: {
    casual: number;
    sick: number;
    earned: number;
  };
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  comments?: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  hours: number;
  status: AttendanceStatus;
  notes?: string;
}

export interface Timesheet {
  id: string;
  employeeId: string;
  employeeName: string;
  projectId: string;
  projectName: string;
  taskId: string;
  taskName: string;
  date: string;
  hours: number;
  description: string;
  status: TimesheetStatus;
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface WeeklyTimesheetEntry {
  id: string;
  employeeId: string;
  projectId: string;
  projectName: string;
  taskId: string;
  taskName: string;
  weekStart: string; // Start date of the week (Monday)
  weekEnd: string; // End date of the week (Sunday)
  dailyHours: {
    monday: number;
    tuesday: number;
    wednesday: number;
    thursday: number;
    friday: number;
    saturday: number;
    sunday: number;
  };
  description?: string;
  status: TimesheetStatus;
  submittedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  managerId: string;
  managerName: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'on_hold';
  assignedEmployees: string[];
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
  description: string;
  assignedTo: string;
  assignedToName: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  estimatedHours?: number;
  createdAt: string;
}

export interface WeeklySummary {
  employeeId: string;
  employeeName: string;
  weekStart: string;
  weekEnd: string;
  totalHours: number;
  days: Attendance[];
}

