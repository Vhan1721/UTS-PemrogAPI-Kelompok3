
const express = require('express');
const app = express();

// Import routes
const kategoriRoutes = require('./routes/kategoriRoutes');
const produkRoutes = require('./routes/produkRoutes');

// Middleware membaca JSON
app.use(express.json());

// Endpoint utama
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'REST API UTS berhasil dijalankan!'
    });
});

// Routes kategori
app.use('/api/kategori', kategoriRoutes);

// Routes produk
app.use('/api/produk', produkRoutes);

// Menangani JSON rusak
app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({
            status: 'error',
            message: 'Format JSON tidak valid'
        });
    }

    next(error);
});

// Menangani URL tidak dikenal
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Route tidak ditemukan'
    });
});

// Menangani error server
app.use((error, req, res, next) => {
    console.error('Unexpected server error:', error);

    res.status(500).json({
        status: 'error',
        message: 'Terjadi kesalahan pada server'
    });
});

module.exports = app;
