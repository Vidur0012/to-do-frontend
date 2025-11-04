import type { IToDo } from "../components/Todos";
import api from "./api";

export const getToDos = async (onlyCompleted: boolean = false) => {
  const response = await api.get("/todo", { params: { completed: onlyCompleted } });
  return response.data;
};

export const updateToDo = async (data: IToDo) => {
  const response = await api.put(`/todo/${data._id}`, data);
  return response.data;
};

export const addToDo = async (data: IToDo) => {
  const response = await api.post("/todo",data);
  return response.data;
};

export const deleteToDo = async (id: string) => {
  const response = await api.delete(`/todo/${id}`);
  return response.data;
};

export const toggleStatusToDo = async (id: string, status: boolean) => {
  const response = await api.patch(`/todo/${id}`, { status });
  return response.data;
};

export const getReports = async () => {
  const response = await api.get("/todo/report");
  return response.data;
};