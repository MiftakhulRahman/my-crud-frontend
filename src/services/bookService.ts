import axios from 'axios'
import type { Book, BookInput } from '../types/book'

// Instance axios dengan base URL backend
const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
})

export const bookService = {
  // GET /books → kembalikan array Book
  getAll: () => api.get<Book[]>('/books'),

  // GET /books/:id → kembalikan satu Book
  getById: (id: number) => api.get<Book>(`/books/${id}`),

  // POST /books → kirim BookInput, terima Book
  create: (data: BookInput) => api.post<Book>('/books', data),

  // PUT /books/:id → kirim BookInput, terima Book yang diupdate
  update: (id: number, data: BookInput) => api.put<Book>(`/books/${id}`, data),

  // DELETE /books/:id → tidak ada response body yang berarti
  remove: (id: number) => api.delete(`/books/${id}`),
}