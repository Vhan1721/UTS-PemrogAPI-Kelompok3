
const pool = require('../config/db');

// Mengambil seluruh kategori
const findAll = async () => {
    const result = await pool.query(
        'SELECT * FROM kategori ORDER BY id ASC'
    );

    return result.rows;
};

// Mengambil kategori berdasarkan ID
const findById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM kategori WHERE id = $1',
        [id]
    );

    return result.rows[0];
};

// Menambahkan kategori
const create = async (data) => {
    const { nama_kategori, deskripsi } = data;

    const result = await pool.query(
        `INSERT INTO kategori (nama_kategori, deskripsi)
         VALUES ($1, $2)
         RETURNING *`,
        [nama_kategori, deskripsi]
    );

    return result.rows[0];
};

// Hard delete kategori
const remove = async (id) => {
    const result = await pool.query(
        'DELETE FROM kategori WHERE id = $1 RETURNING id',
        [id]
    );

    return result.rows[0];
};

module.exports = {
    findAll,
    findById,
    create,
    remove
};
