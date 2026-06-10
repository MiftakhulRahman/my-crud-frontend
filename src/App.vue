<template>
  <div class="container py-5">
    <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
      <h1 class="h3 mb-0 text-primary d-flex align-items-center gap-2 fw-semibold">
        <i class="ph ph-books text-primary"></i> Manajemen Buku
      </h1>
      <button class="btn btn-primary d-flex align-items-center gap-2 no-shadow" @click="openAddModal">
        <i class="ph ph-plus-circle"></i> Tambah Buku
      </button>
    </div>

    <!-- Data Table Card -->
    <div class="card border border-light-subtle rounded-3 bg-white no-shadow">
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0 custom-table">
            <thead class="table-light">
              <tr>
                <th class="py-3 px-4 text-secondary fw-semibold border-bottom-0" style="width: 80px;">ID</th>
                <th class="py-3 px-4 text-secondary fw-semibold border-bottom-0">Judul Buku</th>
                <th class="py-3 px-4 text-secondary fw-semibold border-bottom-0">Penulis</th>
                <th class="py-3 px-4 text-secondary fw-semibold border-bottom-0" style="width: 120px;">Tahun</th>
                <th class="py-3 px-4 text-secondary fw-semibold border-bottom-0 text-end" style="width: 200px;">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="books.length === 0">
                <td colspan="5" class="text-center py-5 text-muted">
                  <div class="d-flex flex-column align-items-center gap-2">
                    <i class="ph ph-folder-open text-muted" style="font-size: 3rem;"></i>
                    <span class="fw-medium">Belum ada buku. Tambahkan buku pertama kamu!</span>
                  </div>
                </td>
              </tr>
              <tr v-for="book in books" :key="book.id">
                <td class="px-4 py-3 border-light text-muted">#{{ book.id }}</td>
                <td class="px-4 py-3 border-light fw-medium text-dark">{{ book.title }}</td>
                <td class="px-4 py-3 border-light text-muted">{{ book.author }}</td>
                <td class="px-4 py-3 border-light text-muted">{{ book.year }}</td>
                <td class="px-4 py-3 border-light text-end">
                  <div class="d-flex justify-content-end gap-2">
                    <button class="btn btn-sm btn-outline-primary d-flex align-items-center gap-1 no-shadow" @click="openEditModal(book)">
                      <i class="ph ph-pencil-simple"></i> Edit
                    </button>
                    <button class="btn btn-sm btn-outline-danger d-flex align-items-center gap-1 no-shadow" @click="deleteBook(book.id)">
                      <i class="ph ph-trash"></i> Hapus
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal Form (Add / Edit) -->
    <div class="modal fade" id="bookModal" tabindex="-1" aria-labelledby="bookModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-light-subtle rounded-3 no-shadow">
          <div class="modal-header border-bottom-0 pb-0">
            <h5 class="modal-title d-flex align-items-center gap-2 fw-semibold text-dark" id="bookModalLabel">
              <i :class="isEditing ? 'ph ph-note-pencil text-primary' : 'ph ph-plus-circle text-primary'"></i> 
              {{ isEditing ? 'Edit Buku' : 'Tambah Buku Baru' }}
            </h5>
            <button type="button" class="btn-close no-shadow" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body pt-4">
            <form @submit.prevent="handleSubmit">
              <div class="mb-3">
                <label class="form-label text-secondary small fw-medium">Judul Buku</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0 text-muted"><i class="ph ph-book-open"></i></span>
                  <input v-model="form.title" type="text" class="form-control border-start-0 ps-0 bg-light no-shadow" placeholder="Masukkan judul buku" required />
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label text-secondary small fw-medium">Penulis</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0 text-muted"><i class="ph ph-user"></i></span>
                  <input v-model="form.author" type="text" class="form-control border-start-0 ps-0 bg-light no-shadow" placeholder="Masukkan nama penulis" required />
                </div>
              </div>
              <div class="mb-4">
                <label class="form-label text-secondary small fw-medium">Tahun Terbit</label>
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0 text-muted"><i class="ph ph-calendar-blank"></i></span>
                  <input v-model.number="form.year" type="number" class="form-control border-start-0 ps-0 bg-light no-shadow" placeholder="Masukkan tahun terbit" required />
                </div>
              </div>
              <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                <button type="button" class="btn btn-light text-secondary border mt-3 no-shadow fw-medium" data-bs-dismiss="modal">Batal</button>
                <button type="submit" class="btn btn-primary d-flex align-items-center gap-2 mt-3 no-shadow fw-medium">
                  <i class="ph ph-floppy-disk"></i> {{ isEditing ? 'Simpan Perubahan' : 'Simpan Data' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { bookService } from './services/bookService'
import type { Book, BookInput } from './types/book'

const books = ref<Book[]>([])
const isEditing = ref<boolean>(false)
const editingId = ref<number | null>(null)

const form = ref<BookInput>({
  title: '',
  author: '',
  year: 0,
})

let modalInstance: any = null

onMounted(() => {
  fetchBooks()
  // Ensure bootstrap is loaded from CDN
  const bootstrap = (window as any).bootstrap
  if (bootstrap) {
    modalInstance = new bootstrap.Modal(document.getElementById('bookModal') as HTMLElement)
  }
})

async function fetchBooks(): Promise<void> {
  const Swal = (window as any).Swal
  try {
    const response = await bookService.getAll()
    books.value = response.data
  } catch {
    if (Swal) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Gagal memuat data buku!',
        confirmButtonColor: '#0d6efd',
      })
    }
  }
}

function openAddModal() {
  isEditing.value = false
  editingId.value = null
  form.value = { title: '', author: '', year: 0 }
  modalInstance?.show()
}

function openEditModal(book: Book) {
  isEditing.value = true
  editingId.value = book.id
  form.value = {
    title: book.title,
    author: book.author,
    year: book.year,
  }
  modalInstance?.show()
}

async function handleSubmit(): Promise<void> {
  const Swal = (window as any).Swal
  try {
    if (isEditing.value && editingId.value !== null) {
      await bookService.update(editingId.value, form.value)
      if (Swal) {
        Swal.fire({
          icon: 'success',
          title: 'Berhasil!',
          text: 'Data buku berhasil diperbarui.',
          timer: 1500,
          showConfirmButton: false,
        })
      }
    } else {
      await bookService.create(form.value)
      if (Swal) {
        Swal.fire({
          icon: 'success',
          title: 'Berhasil!',
          text: 'Buku baru berhasil ditambahkan.',
          timer: 1500,
          showConfirmButton: false,
        })
      }
    }
    modalInstance?.hide()
    await fetchBooks()
  } catch {
    if (Swal) {
      Swal.fire({
        icon: 'error',
        title: 'Gagal Menyimpan',
        text: 'Terjadi kesalahan saat menyimpan data buku.',
        confirmButtonColor: '#0d6efd',
      })
    }
  }
}

async function deleteBook(id: number): Promise<void> {
  const Swal = (window as any).Swal
  if (!Swal) return;

  const result = await Swal.fire({
    title: 'Hapus Buku?',
    text: "Data yang dihapus tidak dapat dikembalikan!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#f8f9fa',
    cancelButtonClasses: 'text-dark border border-secondary text-secondary',
    confirmButtonText: 'Ya, Hapus!',
    cancelButtonText: 'Batal',
    reverseButtons: true
  })

  if (result.isConfirmed) {
    try {
      await bookService.remove(id)
      Swal.fire({
        icon: 'success',
        title: 'Terhapus!',
        text: 'Buku berhasil dihapus.',
        timer: 1500,
        showConfirmButton: false,
      })
      await fetchBooks()
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Gagal menghapus buku.',
        confirmButtonColor: '#0d6efd',
      })
    }
  }
}
</script>

<style scoped>
/* Utility for disabling shadows as requested */
.no-shadow {
  box-shadow: none !important;
}
.custom-table th {
  font-size: 0.85rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
/* Focus rings override for input-groups to avoid shadows */
.form-control:focus {
  border-color: #dee2e6;
  box-shadow: none;
}
.input-group-text {
  background-color: #f8f9fa;
  border-color: #dee2e6;
}
.form-control.bg-light {
  border-color: #dee2e6;
}
</style>