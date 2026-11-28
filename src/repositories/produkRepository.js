
const pool = require('../config/db');

// Mengambil seluruh produk aktif
const findAll = async () => {
    const result = await pool.query(
        `SELECT * FROM produk
         WHERE deleted_at IS NULL
         ORDER BY id ASC`
    );

    return result.rows;
};

// Mengambil produk aktif berdasarkan ID
const findById = async (id) => {
    const result = await pool.query(
        `SELECT * FROM produk
         WHERE id = $1 AND deleted_at IS NULL`,
        [id]
    );

    return result.rows[0];
};

// Mengambil produk aktif berdasarkan kategori
const findByKategoriId = async (kategoriId) => {
    const result = await pool.query(
        `SELECT * FROM produk
         WHERE kategori_id = $1
         AND deleted_at IS NULL
         ORDER BY id ASC`,
        [kategoriId]
    );

    return result.rows;
};

// Menambahkan produk
const create = async (data) => {
    const {
        kategori_id,
        kode_produk,
        nama_produk,
        harga,
        stok
    } = data;

    const result = await pool.query(
        `INSERT INTO produk
         (kategori_id, kode_produk, nama_produk, harga, stok)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [kategori_id, kode_produk, nama_produk, harga, stok]
    );

    return result.rows[0];
};

// Mengganti seluruh data produk
const update = async (id, data) => {
    const {
        kategori_id,
        kode_produk,
        nama_produk,
        harga,
        stok
    } = data;

    const result = await pool.query(
        `UPDATE produk
         SET kategori_id = $1,
             kode_produk = $2,
             nama_produk = $3,
             harga = $4,
             stok = $5
         WHERE id = $6 AND deleted_at IS NULL
         RETURNING *`,
        [kategori_id, kode_produk, nama_produk, harga, stok, id]
    );

    return result.rows[0];
};

// Mengubah sebagian data produk
const patch = async (id, data) => {
    const allowedFields = [
        'kategori_id',
        'kode_produk',
        'nama_produk',
        'harga',
        'stok'
    ];

    const fields = [];
    const values = [];

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(data, field)) {
            values.push(data[field]);
            fields.push(`${field} = $${values.length}`);
        }
    }

    values.push(id);

    const result = await pool.query(
        `UPDATE produk
         SET ${fields.join(', ')}
         WHERE id = $${values.length}
         AND deleted_at IS NULL
         RETURNING *`,
        values
    );

    return result.rows[0];
};

// Soft delete produk
const remove = async (id) => {
    const result = await pool.query(
        `UPDATE produk
         SET deleted_at = NOW()
         WHERE id = $1 AND deleted_at IS NULL
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};

// Restore produk
const restore = async (id) => {
    const result = await pool.query(
        `UPDATE produk
         SET deleted_at = NULL
         WHERE id = $1 AND deleted_at IS NOT NULL
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};

module.exports = {
    findAll,
    findById,
    findByKategoriId,
    create,
    update,
    patch,
    remove,
    restore
};
