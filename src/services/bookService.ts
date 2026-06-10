import axios from 'axios'
import type { Book, BookInput } from '../types/book'

// import.meta.env.VITE_API_URL dibaca dari:
// - .env.local (saat development lokal)
// - Vercel Environment Variables (saat production)
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
})

export const bookService = {
  getAll:  ()                            => api.get<Book[]>('/books'),
  getById: (id: number)                  => api.get<Book>(`/books/${id}`),
  create:  (data: BookInput)             => api.post<Book>('/books', data),
  update:  (id: number, data: BookInput) => api.put<Book>(`/books/${id}`, data),
  remove:  (id: number)                  => api.delete(`/books/${id}`),
}