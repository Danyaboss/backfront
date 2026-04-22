import { apiFetch } from './http';

export const register = (username, password) => {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: { username, password }
  });
};

export const login = (username, password) => {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: { username, password }
  });
};