import { apiService } from '../api';

class EmployeesApiService {
  async getEmployees(params: URLSearchParams) {
    return await apiService.request(`/employees?${params.toString()}`, {
      method: 'GET',
    });
  }
}

export const employeesApiService = new EmployeesApiService();

