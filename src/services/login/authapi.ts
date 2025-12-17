import { apiService } from '../api';

class AuthApiService {
  async login(payload: any) {
    const query = new URLSearchParams({
      email: payload.email,
      password: payload.password,
    }).toString();

    const response = await apiService.request(`/auth/login?${query}`, {
      method: 'POST',
    });

    this.updateTokens(response);
    return response;
  }

  async register(userData: any) {
    return await apiService.requestWithForm('/auth/register', {
      method: 'POST',
      body: userData,
    });
  }

  async logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('hrms_user');
  }

  private updateTokens(response: any) {
    // 🧹 Always start by clearing old tokens
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('hrms_user');

  
    const accessToken = response?.data?.access_token || response?.access_token;
    const refreshToken = response?.data?.refresh_token || response?.refresh_token;
    const user = response?.data?.user || response?.user;

    if (accessToken) {
      localStorage.setItem('access_token', accessToken);
    }
    if (refreshToken) {
      localStorage.setItem('refresh_token', refreshToken);
    }
    if (user) {
      localStorage.setItem('hrms_user', JSON.stringify(user));
    }
  }
}

export const authApiService = new AuthApiService();

