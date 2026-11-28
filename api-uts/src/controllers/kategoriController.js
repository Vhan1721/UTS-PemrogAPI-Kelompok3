
const kategoriRepository = require('../repositories/kategoriRepository');

// GET /api/kategori
const getAllKategori = async (req, res) => {
    try {
        const kategori = await kategoriRepository.findAll();

        return res.status(200).json({
            status: 'success',
            message: 'Berhasil mengambil seluruh kategori',
            count: kategori.length,
            data: kategori
        });
    } catch (error) {
        console.error('Error getAllKategori:', error);

        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// GET /api/kategori/:id
const getKategoriById = async (req, res) => {
    try {
        const kategori = await kategoriRepository.findById(req.id);

        if (!kategori) {
            return res.status(404).json({
                status: 'error',
                message: 'Kategori tidak ditemukan'
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Berhasil mengambil detail kategori',
            data: kategori
        });
    } catch (error) {
        console.error('Error getKategoriById:', error);

        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// POST /api/kategori
const createKategori = async (req, res) => {
    try {
        const kategori = await kategoriRepository.create({
            nama_kategori: req.body.nama_kategori.trim(),
            deskripsi: req.body.deskripsi ?? null
        });

        return res.status(201).json({
            status: 'success',
            message: 'Kategori berhasil ditambahkan',
            data: kategori
        });
    } catch (error) {
        console.error('Error createKategori:', error);

        if (error.code === '23505') {
            return res.status(409).json({
                status: 'error',
                message: 'Nama kategori sudah digunakan'
            });
        }

        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// DELETE /api/kategori/:id (Hard Delete)
const deleteKategori = async (req, res) => {
    try {
        const kategori = await kategoriRepository.remove(req.id);

        if (!kategori) {
            return res.status(404).json({
                status: 'error',
                message: 'Kategori tidak ditemukan'
            });
        }

        return res.status(204).send();
    } catch (error) {
        console.error('Error deleteKategori:', error);

        if (error.code === '23503') {
            return res.status(409).json({
                status: 'error',
                message: 'Kategori tidak dapat dihapus karena masih digunakan oleh produk'
            });
        }

        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

module.exports = {
    getAllKategori,
    getKategoriById,
    createKategori,
    deleteKategori
};
