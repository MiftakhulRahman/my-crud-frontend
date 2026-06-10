// Tipe untuk data buku yang diterima dari API
export interface Book {
  id: number
  title: string
  author: string
  year: number
}

// Tipe untuk input form (tanpa id, karena id dibuat oleh server)
export interface BookInput {
  title: string
  author: string
  year: number
}