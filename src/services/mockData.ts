import { 
  User, Employee, LeaveRequest, Attendance, Timesheet, 
  Project, Task
} from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@hrms.com',
    firstName: 'John',
    lastName: 'Admin',
    role: 'Admin',
    department: 'HR',
    employeeId: 'EMP001',
    phone: '+1234567890',
  },
  {
    id: '2',
    email: 'manager@hrms.com',
    firstName: 'Sarah',
    lastName: 'Manager',
    role: 'Manager',
    department: 'Engineering',
    employeeId: 'EMP002',
    phone: '+1234567891',
  },
  {
    id: '3',
    email: 'employee@hrms.com',
    firstName: 'Mike',
    lastName: 'Employee',
    role: 'Employee',
    department: 'Engineering',
    employeeId: 'EMP003',
    phone: '+1234567892',
  },
];

// Mock Employees
export const mockEmployees: Employee[] = [
  {
    ...mockUsers[0],
    hireDate: '2020-01-15',
    position: 'HR Director',
    leaveBalance: { casual: 12, sick: 10, earned: 20 },
  },
  {
    ...mockUsers[1],
    hireDate: '2021-03-20',
    position: 'Engineering Manager',
    managerId: '1',
    leaveBalance: { casual: 10, sick: 8, earned: 18 },
  },
  {
    ...mockUsers[2],
    hireDate: '2022-06-10',
    position: 'Software Engineer',
    managerId: '2',
    leaveBalance: { casual: 8, sick: 6, earned: 15 },
  },
  {
    id: '4',
    email: 'jane.doe@hrms.com',
    firstName: 'Jane',
    lastName: 'Doe',
    role: 'Employee',
    department: 'Sales',
    employeeId: 'EMP004',
    phone: '+1234567893',
    hireDate: '2022-08-15',
    position: 'Sales Representative',
    managerId: '2',
    leaveBalance: { casual: 7, sick: 5, earned: 12 },
  },
  {
    id: '5',
    email: 'bob.smith@hrms.com',
    firstName: 'Bob',
    lastName: 'Smith',
    role: 'Employee',
    department: 'Finance',
    employeeId: 'EMP005',
    phone: '+1234567894',
    hireDate: '2023-01-10',
    position: 'Financial Analyst',
    managerId: '1',
    leaveBalance: { casual: 5, sick: 4, earned: 10 },
  },
];

// Mock Leave Requests
export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '3',
    employeeName: 'Mike Employee',
    leaveType: 'Casual',
    startDate: '2024-01-15',
    endDate: '2024-01-16',
    days: 2,
    reason: 'Family event',
    status: 'approved',
    submittedAt: '2024-01-10T10:00:00Z',
    approvedBy: '2',
    approvedAt: '2024-01-11T14:30:00Z',
  },
  {
    id: '2',
    employeeId: '4',
    employeeName: 'Jane Doe',
    leaveType: 'Sick',
    startDate: '2024-01-20',
    endDate: '2024-01-20',
    days: 1,
    reason: 'Medical appointment',
    status: 'pending',
    submittedAt: '2024-01-18T09:00:00Z',
  },
  {
    id: '3',
    employeeId: '3',
    employeeName: 'Mike Employee',
    leaveType: 'Earned',
    startDate: '2024-02-01',
    endDate: '2024-02-05',
    days: 5,
    reason: 'Vacation',
    status: 'draft',
  },
];

// Mock Attendance
export const mockAttendance: Attendance[] = [
  {
    id: '1',
    employeeId: '3',
    employeeName: 'Mike Employee',
    date: '2024-01-15',
    checkIn: '09:00',
    checkOut: '18:00',
    hours: 8,
    status: 'present',
  },
  {
    id: '2',
    employeeId: '3',
    employeeName: 'Mike Employee',
    date: '2024-01-16',
    checkIn: '09:15',
    checkOut: '17:45',
    hours: 7.5,
    status: 'present',
  },
  {
    id: '3',
    employeeId: '4',
    employeeName: 'Jane Doe',
    date: '2024-01-15',
    checkIn: '08:30',
    checkOut: '17:30',
    hours: 8,
    status: 'present',
  },
];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'HRMS System Development',
    description: 'Complete HRMS system with all modules',
    managerId: '2',
    managerName: 'Sarah Manager',
    startDate: '2024-01-01',
    endDate: '2024-06-30',
    status: 'active',
    assignedEmployees: ['3', '4'],
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    description: 'Redesign and rebuild mobile application',
    managerId: '2',
    managerName: 'Sarah Manager',
    startDate: '2024-02-01',
    status: 'active',
    assignedEmployees: ['3'],
  },
  {
    id: '3',
    name: 'Q4 Sales Campaign',
    description: 'Marketing and sales campaign for Q4',
    managerId: '1',
    managerName: 'John Admin',
    startDate: '2023-10-01',
    endDate: '2023-12-31',
    status: 'completed',
    assignedEmployees: ['4'],
  },
];

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: '1',
    projectId: '1',
    name: 'Design Database Schema',
    description: 'Create database schema for HRMS',
    assignedTo: '3',
    assignedToName: 'Mike Employee',
    status: 'completed',
    priority: 'high',
    dueDate: '2024-01-20',
    estimatedHours: 16,
    createdAt: '2024-01-05T10:00:00Z',
  },
  {
    id: '2',
    projectId: '1',
    name: 'Implement Authentication',
    description: 'Build login and registration system',
    assignedTo: '3',
    assignedToName: 'Mike Employee',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2024-02-01',
    estimatedHours: 24,
    createdAt: '2024-01-10T10:00:00Z',
  },
  {
    id: '3',
    projectId: '2',
    name: 'UI/UX Design',
    description: 'Create new UI designs for mobile app',
    assignedTo: '3',
    assignedToName: 'Mike Employee',
    status: 'todo',
    priority: 'medium',
    dueDate: '2024-02-15',
    estimatedHours: 32,
    createdAt: '2024-01-15T10:00:00Z',
  },
];

// Mock Timesheets
export const mockTimesheets: Timesheet[] = [
  {
    id: '1',
    employeeId: '3',
    employeeName: 'Mike Employee',
    projectId: '1',
    projectName: 'HRMS System Development',
    taskId: '2',
    taskName: 'Implement Authentication',
    date: '2024-01-15',
    hours: 8,
    description: 'Worked on login functionality',
    status: 'approved',
    submittedAt: '2024-01-15T18:00:00Z',
    approvedBy: '2',
    approvedAt: '2024-01-16T10:00:00Z',
  },
  {
    id: '2',
    employeeId: '3',
    employeeName: 'Mike Employee',
    projectId: '1',
    projectName: 'HRMS System Development',
    taskId: '2',
    taskName: 'Implement Authentication',
    date: '2024-01-16',
    hours: 7.5,
    description: 'Continued authentication work',
    status: 'submitted',
    submittedAt: '2024-01-16T18:00:00Z',
  },
];

// Helper functions to get mock data
export const getMockData = () => ({
  users: mockUsers,
  employees: mockEmployees,
  leaveRequests: mockLeaveRequests,
  attendance: mockAttendance,
  projects: mockProjects,
  tasks: mockTasks,
  timesheets: mockTimesheets,
});

