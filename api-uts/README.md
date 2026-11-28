# REST API UTS

REST API sederhana untuk mengelola kategori dan produk, dibuat dengan Node.js, Express, dan PostgreSQL.

## Struktur proyek

```text
.
├── sql/
│   ├── schema.sql                 # Definisi tabel kategori dan produk
│   └── seed.sql                   # Data awal
└── src/
    ├── app.js                     # Konfigurasi Express, middleware global, dan mount route
    ├── server.js                  # Memuat environment dan menjalankan server
    ├── config/
    │   └── db.js                  # PostgreSQL connection pool
    ├── controllers/
    │   ├── kategoriController.js  # Handler request kategori
    │   └── produkController.js    # Handler request produk
    ├── middlewares/
    │   ├── parseId.js             # Validasi dan konversi parameter ID
    │   ├── validateKategori.js    # Validasi body kategori
    │   └── validateProduk.js      # Validasi body produk
    ├── repositories/
    │   ├── kategoriRepository.js  # Query database kategori
    │   └── produkRepository.js    # Query database produk
    └── routes/
        ├── kategoriRoutes.js      # Endpoint /api/kategori
        └── produkRoutes.js        # Endpoint /api/produk
```

Alur request: **route → middleware (jika ada) → controller → repository → PostgreSQL**. Repository menjalankan query menggunakan parameter SQL, sedangkan controller menentukan status HTTP dan format respons.

## Persiapan dan menjalankan server

Persyaratan: Node.js/npm dan PostgreSQL.

1. Pasang dependency:

   ```bash
   npm install
   ```

2. Buat database PostgreSQL, misalnya `db_uts`, lalu jalankan schema dan data awal dari direktori proyek:

   ```bash
   psql -U postgres -d db_uts -f sql/schema.sql
   psql -U postgres -d db_uts -f sql/seed.sql
   ```

   Sesuaikan nama database dan user dengan konfigurasi PostgreSQL lokal Anda.

3. Buat file `.env` dari `.env.example`, lalu isi kredensial database lokal:

   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=db_uts
   DB_PASSWORD=<password-postgres-anda>
   DB_PORT=5432
   PORT=3000
   ```

   Jangan membagikan atau meng-commit `.env`.

4. Jalankan server:

   ```bash
   node src/server.js
   ```

   Server secara default berjalan di `http://localhost:3000`. Port dapat diubah lewat `PORT`. Endpoint `GET /` dapat digunakan untuk memastikan server aktif. `package.json` saat ini belum menyediakan script `start` atau `dev`.

## Routing API

Base URL lokal: `http://localhost:3000`. Semua endpoint menerima dan mengembalikan JSON kecuali respons `204 No Content`.

### Umum

| Method | Path | Keterangan |
| --- | --- | --- |
| `GET` | `/` | Mengecek server aktif |

### Kategori

| Method | Path | Keterangan |
| --- | --- | --- |
| `GET` | `/api/kategori` | Mengambil semua kategori |
| `POST` | `/api/kategori` | Membuat kategori |
| `GET` | `/api/kategori/:id` | Mengambil detail kategori |
| `GET` | `/api/kategori/:id/produk` | Mengambil produk aktif dalam kategori |
| `DELETE` | `/api/kategori/:id` | Menghapus kategori secara permanen (hard delete) |

Kategori tidak dapat dihapus jika masih digunakan oleh produk; API mengembalikan `409 Conflict`.

### Produk

| Method | Path | Keterangan |
| --- | --- | --- |
| `GET` | `/api/produk` | Mengambil semua produk aktif |
| `POST` | `/api/produk` | Membuat produk |
| `GET` | `/api/produk/:id` | Mengambil detail produk aktif |
| `PUT` | `/api/produk/:id` | Mengganti seluruh field produk |
| `PATCH` | `/api/produk/:id` | Mengubah satu atau lebih field produk |
| `DELETE` | `/api/produk/:id` | Menghapus produk secara lunak (soft delete) |
| `PATCH` | `/api/produk/:id/restore` | Memulihkan produk yang di-soft-delete |

Daftar dan detail produk hanya menampilkan produk yang belum dihapus. Soft delete menyimpan waktu penghapusan di `deleted_at`; produk yang dihapus dapat dipulihkan melalui route restore.

## Controller dan middleware

- **`kategoriController`** menangani daftar, detail, pembuatan, dan penghapusan kategori. Nama kategori duplikat menghasilkan `409 Conflict`; penghapusan kategori yang masih dipakai produk juga menghasilkan `409`.
- **`produkController`** menangani operasi produk, termasuk filter berdasarkan kategori, soft delete, dan restore. Kode produk duplikat menghasilkan `409`; kategori yang tidak ditemukan menghasilkan `422`.
- **`parseId`** memvalidasi `:id` sebagai bilangan bulat positif. ID tidak valid menghasilkan `400 Bad Request`; ID valid disimpan di `req.id`.
- **`validateKategori`** memastikan body berupa object JSON dan `nama_kategori` berupa string yang tidak kosong.
- **`validateProduk`** menolak body bukan object, field yang tidak dikenal, dan nilai yang tidak sesuai. Field produk yang dikenal: `kategori_id`, `kode_produk`, `nama_produk`, `harga`, dan `stok`. Nilai kategori harus integer positif; kode/nama berupa string tidak kosong; harga integer positif; stok integer minimal nol. `POST` mewajibkan kategori, kode, nama, dan harga (stok default `0`); `PUT` mewajibkan semua field; `PATCH` memerlukan setidaknya satu field.
- Di `app.js`, `express.json()` membaca body JSON. JSON yang tidak valid menghasilkan `400`, route yang tidak ditemukan menghasilkan `404`, dan error server tak terduga menghasilkan `500`.

Respons sukses umumnya berisi `status`, `message`, dan `data`; respons daftar juga berisi `count`. Kesalahan validasi mengembalikan `400` dengan detail di `errors`.

## Menggunakan API di Postman

1. Pastikan server dan PostgreSQL berjalan.
2. Buat request baru dan atur URL ke `http://localhost:3000`.
3. Untuk request dengan body, pilih **Body → raw → JSON**. Pastikan header `Content-Type: application/json`.
4. Contoh request berikut menggunakan kategori dengan ID `1` (data seed menyediakan kategori tersebut).

### Cek server dan baca data

- `GET http://localhost:3000/`
- `GET http://localhost:3000/api/kategori`
- `GET http://localhost:3000/api/kategori/1`
- `GET http://localhost:3000/api/kategori/1/produk`
- `GET http://localhost:3000/api/produk`
- `GET http://localhost:3000/api/produk/1`

### Membuat kategori

`POST http://localhost:3000/api/kategori`

```json
{
  "nama_kategori": "Perlengkapan kantor",
  "deskripsi": "Alat tulis dan kebutuhan kantor"
}
```

### Membuat produk

`POST http://localhost:3000/api/produk`

```json
{
  "kategori_id": 1,
  "kode_produk": "PRD006",
  "nama_produk": "Webcam",
  "harga": 175000,
  "stok": 8
}
```

`stok` boleh tidak disertakan; nilainya akan menjadi `0`.

### Mengganti atau mengubah produk

`PUT http://localhost:3000/api/produk/1` mengganti seluruh data, sehingga semua field wajib dikirim:

```json
{
  "kategori_id": 1,
  "kode_produk": "PRD001",
  "nama_produk": "Mouse Wireless",
  "harga": 90000,
  "stok": 18
}
```

`PATCH http://localhost:3000/api/produk/1` hanya mengubah field yang dikirim:

```json
{
  "harga": 95000,
  "stok": 10
}
```

### Hapus dan pulihkan produk

Urutannya:

1. `DELETE http://localhost:3000/api/produk/1` — menghapus secara lunak, respons `204 No Content`.
2. `PATCH http://localhost:3000/api/produk/1/restore` — memulihkan produk, respons `200 OK`.

Ganti `1` dengan ID data yang ingin diproses. `DELETE http://localhost:3000/api/kategori/1` menghapus kategori secara permanen hanya jika belum dipakai produk.

## Skema database

- `kategori`: `id`, `nama_kategori` (unik), `deskripsi`, `created_at`.
- `produk`: `id`, `kategori_id` (foreign key ke kategori), `kode_produk` (unik), `nama_produk`, `harga` (> 0), `stok` (>= 0), `created_at`, dan `deleted_at`.