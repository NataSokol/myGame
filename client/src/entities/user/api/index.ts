import { axiosInstance, setAccessToken } from '@/shared/lib/axiosInstance';
import { User } from '../model';

export class UserService {
  //* Метод для получения текущего пользователя
  static async refreshAccessToken(): Promise<{
    accessToken: string;
    user: User;
  }> {
    const response = await axiosInstance.get('/tokens/refresh');
    setAccessToken(response.data.accessToken);
    return response.data;
  }

  //* Метод для входа пользователя
  static async signIn(
    email: string,
    password: string
  ): Promise<{ accessToken: string; user: User }> {
    const response = await axiosInstance.post('/auth/signin', {
      email,
      password,
    });

    setAccessToken(response.data.accessToken);

    return response.data;
  }

  //* Метод для регистрации пользователя
  static async signUp(
    username: string,
    email: string,
    password: string
  ): Promise<{ accessToken: string; user: User }> {
    const response = await axiosInstance.post('/auth/signup', {
      username,
      email,
      password,
    });

    setAccessToken(response.data.accessToken);

    return response.data;
  }

  //* Метод для выхода пользователя
  static async logout(): Promise<void> {
    await axiosInstance.get('/auth/logout');
    setAccessToken('');
  }
}
