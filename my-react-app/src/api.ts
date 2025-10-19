import axios from "axios";

const API_URL = "http://localhost:5000/api/notes";

export const getNotes = () => axios.get(API_URL);
export const addNote = (data: { title: string; content: string }) => axios.post(API_URL, data);
export const updateNote = (id: string, data: { title: string; content: string }) => axios.put(`${API_URL}/${id}`, data);
export const deleteNote = (id: string) => axios.delete(`${API_URL}/${id}`);
