import api from './auth';
import { UserData } from '../types';

export const userAPI = {
  getAllUsers: async () => {
    const response = await api.get<{ success: boolean; data: UserData[]; count: number }>('/users');
    return response.data;
  },

  getUserById: async (id: string) => {
    const response = await api.get<{ success: boolean; data: UserData }>(`/users/${id}`);
    return response.data;
  },
};
