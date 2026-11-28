
const produkRepository = require('../repositories/produkRepository');
const kategoriRepository = require('../repositories/kategoriRepository');

// Penanganan error database
const handleDatabaseError = (res, error) => {
    console.error('Database error:', error);

    if (error.code === '23505') {
        return res.status(409).json({
            status: 'error',
            message: 'Kode produk sudah digunakan'
        });
    }

    if (error.code === '23503') {
        return res.status(422).json({
            status: 'error',
            message: 'Kategori tidak ditemukan'
        });
    }

    if (['23502', '23514', '22001', '22P02'].includes(error.code)) {
        return res.status(400).json({
            status: 'error',
            message: 'Data produk tidak valid'
        });
    }

    return res.status(500).json({
        status: 'error',
        message: 'Terjadi kesalahan pada server'
    });
};

// GET /api/produk
const getAllProduk = async (req, res) => {
    try {
        const produk = await produkRepository.findAll();

        return res.status(200).json({
            status: 'success',
            message: 'Berhasil mengambil seluruh produk aktif',
            count: produk.length,
            data: produk
        });
    } catch (error) {
        console.error('Error getAllProduk:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// GET /api/produk/:id
const getProdukById = async (req, res) => {
    try {
        const produk = await produkRepository.findById(req.id);

        if (!produk) {
            return res.status(404).json({
                status: 'error',
                message: 'Produk tidak ditemukan'
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Berhasil mengambil detail produk',
            data: produk
        });
    } catch (error) {
        console.error('Error getProdukById:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// GET /api/kategori/:id/produk
const getProdukByKategoriId = async (req, res) => {
    try {
        const kategori = await kategoriRepository.findById(req.id);

        if (!kategori) {
            return res.status(404).json({
                status: 'error',
                message: 'Kategori tidak ditemukan'
            });
        }

        const produk = await produkRepository.findByKategoriId(req.id);

        return res.status(200).json({
            status: 'success',
            message: 'Berhasil mengambil produk berdasarkan kategori',
            count: produk.length,
            data: produk
        });
    } catch (error) {
        console.error('Error getProdukByKategoriId:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// POST /api/produk
const createProduk = async (req, res) => {
    try {
        const input = {
            ...req.body,
            kode_produk: req.body.kode_produk.trim(),
            nama_produk: req.body.nama_produk.trim(),
            stok: req.body.stok ?? 0
        };

        const produk = await produkRepository.create(input);

        return res.status(201).json({
            status: 'success',
            message: 'Produk berhasil ditambahkan',
            data: produk
        });
    } catch (error) {
        return handleDatabaseError(res, error);
    }
};

// PUT /api/produk/:id
const updateProduk = async (req, res) => {
    try {
        const input = {
            ...req.body,
            kode_produk: req.body.kode_produk.trim(),
            nama_produk: req.body.nama_produk.trim()
        };

        const produk = await produkRepository.update(req.id, input);

        if (!produk) {
            return res.status(404).json({
                status: 'error',
                message: 'Produk tidak ditemukan'
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Produk berhasil diperbarui',
            data: produk
        });
    } catch (error) {
        return handleDatabaseError(res, error);
    }
};

// PATCH /api/produk/:id
const patchProduk = async (req, res) => {
    try {
        const input = { ...req.body };

        if (input.kode_produk !== undefined) {
            input.kode_produk = input.kode_produk.trim();
        }

        if (input.nama_produk !== undefined) {
            input.nama_produk = input.nama_produk.trim();
        }

        const produk = await produkRepository.patch(req.id, input);

        if (!produk) {
            return res.status(404).json({
                status: 'error',
                message: 'Produk tidak ditemukan'
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Produk berhasil diperbarui',
            data: produk
        });
    } catch (error) {
        return handleDatabaseError(res, error);
    }
};

// DELETE /api/produk/:id (Soft Delete)
const deleteProduk = async (req, res) => {
    try {
        const produk = await produkRepository.remove(req.id);

        if (!produk) {
            return res.status(404).json({
                status: 'error',
                message: 'Produk tidak ditemukan atau sudah dihapus'
            });
        }

        return res.status(204).send();
    } catch (error) {
        console.error('Error deleteProduk:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

// PATCH /api/produk/:id/restore
const restoreProduk = async (req, res) => {
    try {
        const produk = await produkRepository.restore(req.id);

        if (!produk) {
            return res.status(404).json({
                status: 'error',
                message: 'Produk tidak ditemukan atau belum dihapus'
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Produk berhasil dipulihkan',
            data: produk
        });
    } catch (error) {
        console.error('Error restoreProduk:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        });
    }
};

module.exports = {
    getAllProduk,
    getProdukById,
    getProdukByKategoriId,
    createProduk,
    updateProduk,
    patchProduk,
    deleteProduk,
    restoreProduk
};
