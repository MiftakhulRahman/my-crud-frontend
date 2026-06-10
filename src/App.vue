<template>
  <div class="container">
    <h1>📚 Manajemen Buku</h1>

    <!-- Form Tambah / Edit -->
    <div class="form-card">
      <h2>{{ isEditing ? 'Edit Buku' : 'Tambah Buku' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label>Judul</label>
          <input v-model="form.title" type="text" placeholder="Judul buku" required />
        </div>
        <div class="form-group">
          <label>Penulis</label>
          <input v-model="form.author" type="text" placeholder="Nama penulis" required />
        </div>
        <div class="form-group">
          <label>Tahun</label>
          <input v-model.number="form.year" type="number" placeholder="Tahun terbit" required />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">
            {{ isEditing ? 'Simpan Perubahan' : 'Tambah Buku' }}
          </button>
          <button v-if="isEditing" type="button" class="btn btn-secondary" @click="cancelEdit">
            Batal
          </button>
        </div>
      </form>
    </div>

    <!-- Pesan Error -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <!-- Tabel Daftar Buku -->
    <div class="table-card">
      <h2>Daftar Buku</h2>
      <p v-if="books.length === 0" class="empty-message">Belum ada buku. Tambahkan buku pertama kamu!</p>
      <div class="table-responsive" v-else>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Judul</th>
              <th>Penulis</th>
              <th>Tahun</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="book in books" :key="book.id">
              <td>{{ book.id }}</td>
              <td>{{ book.title }}</td>
              <td>{{ book.author }}</td>
              <td>{{ book.year }}</td>
              <td>
                <button class="btn btn-edit btn-sm" @click="editBook(book)">Edit</button>
                <button class="btn btn-delete btn-sm" @click="deleteBook(book.id)">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { bookService } from './services/bookService'
import type { Book, BookInput } from './types/book'

const books = ref<Book[]>([])
const errorMessage = ref<string>('')
const isEditing = ref<boolean>(false)
const editingId = ref<number | null>(null)

const form = ref<BookInput>({
  title: '',
  author: '',
  year: 0,
})

onMounted(fetchBooks)

async function fetchBooks(): Promise<void> {
  try {
    const response = await bookService.getAll()
    books.value = response.data
  } catch {
    errorMessage.value = 'Gagal memuat data buku.'
  }
}

async function handleSubmit(): Promise<void> {
  errorMessage.value = ''
  try {
    if (isEditing.value && editingId.value !== null) {
      await bookService.update(editingId.value, form.value)
    } else {
      await bookService.create(form.value)
    }
    resetForm()
    await fetchBooks()
  } catch {
    errorMessage.value = 'Gagal menyimpan data buku.'
  }
}

function editBook(book: Book): void {
  isEditing.value = true
  editingId.value = book.id
  form.value = {
    title: book.title,
    author: book.author,
    year: book.year,
  }
}

async function deleteBook(id: number): Promise<void> {
  if (!confirm('Hapus buku ini?')) return
  try {
    await bookService.remove(id)
    await fetchBooks()
  } catch {
    errorMessage.value = 'Gagal menghapus buku.'
  }
}

function cancelEdit(): void {
  resetForm()
}

function resetForm(): void {
  isEditing.value = false
  editingId.value = null
  form.value = { title: '', author: '', year: 0 }
}
</script>

<style scoped>
/* ========== Global & Container ========== */
* {
  box-sizing: border-box;
}

.container {
  max-width: 960px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  color: #212529;
}

h1 {
  text-align: center;
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #0d6efd;
}

/* ========== Card Style (tanpa shadow) ========== */
.form-card,
.table-card {
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 1.25rem 1.5rem;
  margin-bottom: 1.5rem;
  /* tidak ada box-shadow */
}

.form-card h2,
.table-card h2 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #dee2e6;
}

.empty-message {
  color: #6c757d;
  font-style: italic;
  margin: 1rem 0;
}

/* ========== Form ========== */
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 0.75rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
  color: #495057;
}

.form-group input {
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.5;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  background: #fff;
  transition: border-color 0.15s ease-in-out;
  color: #212529;
}

.form-group input:focus {
  border-color: #86b7fe;
  outline: 0;
  /* tanpa box-shadow */
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

/* ========== Buttons ========== */
.btn {
  display: inline-block;
  font-weight: 500;
  text-align: center;
  vertical-align: middle;
  user-select: none;
  border: 1px solid transparent;
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.5;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out;
  /* tanpa shadow */
}

.btn-primary {
  background-color: #0d6efd;
  border-color: #0d6efd;
  color: #fff;
}
.btn-primary:hover {
  background-color: #0b5ed7;
  border-color: #0a58ca;
}

.btn-secondary {
  background-color: #6c757d;
  border-color: #6c757d;
  color: #fff;
}
.btn-secondary:hover {
  background-color: #5c636a;
  border-color: #565e64;
}

.btn-edit {
  background-color: #ffc107;
  border-color: #ffc107;
  color: #212529;
}
.btn-edit:hover {
  background-color: #e0a800;
  border-color: #d39e00;
}

.btn-delete {
  background-color: #dc3545;
  border-color: #dc3545;
  color: #fff;
}
.btn-delete:hover {
  background-color: #c82333;
  border-color: #bd2130;
}

/* Ukuran tombol kecil untuk aksi tabel */
.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  line-height: 1.5;
  border-radius: 0.2rem;
}

/* ========== Error Message ========== */
.error {
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  color: #721c24;
  padding: 0.75rem 1.25rem;
  border-radius: 0.25rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
}

/* ========== Table (DataTables Bootstrap style) ========== */
.table-responsive {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

table {
  width: 100%;
  margin-bottom: 0;
  border-collapse: collapse;
  border: 1px solid #dee2e6;
  font-size: 0.875rem;
}

th,
td {
  padding: 0.5rem;
  vertical-align: middle;
  border: 1px solid #dee2e6;
  text-align: left;
}

thead th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #495057;
  border-bottom: 2px solid #dee2e6;
}

/* Striped rows */
tbody tr:nth-of-type(odd) {
  background-color: rgba(0, 0, 0, 0.02);
}

/* Hover effect */
tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.075);
}

/* Jarak antar tombol di kolom aksi */
td .btn + .btn {
  margin-left: 0.25rem;
}
</style>