
const express = require('express');
const router = express.Router();

const produkController = require('../controllers/produkController');

const parseId = require('../middlewares/parseId');
const validateProduk = require('../middlewares/validateProduk');

// GET seluruh produk aktif
router.get('/', produkController.getAllProduk);

// GET detail produk aktif
router.get('/:id', parseId, produkController.getProdukById);

// POST tambah produk
router.post('/', validateProduk, produkController.createProduk);

// PUT mengganti seluruh data produk
router.put('/:id', parseId, validateProduk, produkController.updateProduk);

// PATCH mengubah sebagian data produk
router.patch('/:id', parseId, validateProduk, produkController.patchProduk);

// DELETE soft delete produk
router.delete('/:id', parseId, produkController.deleteProduk);

// PATCH restore produk
router.patch('/:id/restore', parseId, produkController.restoreProduk);

module.exports = router;
