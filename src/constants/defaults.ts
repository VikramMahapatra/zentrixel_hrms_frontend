import { Role, Department, LeaveType } from '@/types';

/**
 * Default system data that is automatically initialized
 */

// Default Roles
export const DEFAULT_ROLES: Role[] = ['Admin', 'Manager', 'Employee'];

// Default Departments
export const DEFAULT_DEPARTMENTS: Department[] = ['Engineering', 'Sales', 'HR', 'Finance'];

// Default Leave Types
export const DEFAULT_LEAVE_TYPES: LeaveType[] = ['Casual', 'Sick', 'Earned'];

// Helper to get all default data
export const getDefaultData = () => ({
  roles: DEFAULT_ROLES,
  departments: DEFAULT_DEPARTMENTS,
  leaveTypes: DEFAULT_LEAVE_TYPES,
});

