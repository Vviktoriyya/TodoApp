export const SERVER_URL = import.meta.env.VITE_SERVER_URL; // /api
export const API_URL = SERVER_URL; // залишаємо просто /api

export const getTodoList = () => "/todos";
export const deleteTodo = (id: string) => `/todos/${id}`;
