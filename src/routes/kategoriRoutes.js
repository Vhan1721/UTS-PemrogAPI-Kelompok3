
const express = require('express');
const router = express.Router();

const kategoriController = require('../controllers/kategoriController');
const produkController = require('../controllers/produkController');

const parseId = require('../middlewares/parseId');
const validateKategori = require('../middlewares/validateKategori');

// GET seluruh kategori
router.get('/', kategoriController.getAllKategori);

// POST tambah kategori
router.post('/', validateKategori, kategoriController.createKategori);

// GET produk berdasarkan kategori
router.get('/:id/produk', parseId, produkController.getProdukByKategoriId);

// GET detail kategori
router.get('/:id', parseId, kategoriController.getKategoriById);

// DELETE kategori (Hard Delete)
router.delete('/:id', parseId, kategoriController.deleteKategori);

module.exports = router;
