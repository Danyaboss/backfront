import { useState, useEffect } from 'react';
import * as authAPI from '../api/auth';
import * as storage from '../utils/storage';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = storage.getToken();
    const savedUser = storage.getUser();
    if (token && savedUser) {
      setUser(savedUser);
    }
    setLoading(false);
  }, []);
  
  const register = async (username, password) => {
    try {
      const data = await authAPI.register(username, password);
      console.log('��� Регистрация успешна, токен:', data.token);
      storage.setToken(data.token);
      storage.setUser(data.user);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.error('Ошибка регистрации:', error);
      return { success: false, error: error.message };
    }
  };
  
  const login = async (username, password) => {
    try {
      const data = await authAPI.login(username, password);
      console.log('��� Вход успешен, токен:', data.token);
      storage.setToken(data.token);
      storage.setUser(data.user);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.error('Ошибка входа:', error);
      return { success: false, error: error.message };
    }
  };
  
  const logout = () => {
    storage.removeToken();
    storage.removeUser();
    setUser(null);
  };
  
  return { user, loading, register, login, logout };
};
