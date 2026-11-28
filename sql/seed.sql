INSERT INTO kategori (nama_kategori, deskripsi)
VALUES
    ('Elektronik', 'Produk elektronik dan perangkat teknologi'),
    ('Aksesoris', 'Berbagai aksesoris komputer dan gadget'),
    ('Peralatan Rumah', 'Peralatan untuk kebutuhan rumah tangga')
ON CONFLICT (nama_kategori) DO NOTHING;

INSERT INTO produk
    (kategori_id, kode_produk, nama_produk, harga, stok)
VALUES
    (
        (SELECT id FROM kategori WHERE nama_kategori = 'Elektronik'),
        'PRD001',
        'Mouse Wireless',
        85000,
        20
    ),
    (
        (SELECT id FROM kategori WHERE nama_kategori = 'Elektronik'),
        'PRD002',
        'Keyboard Mechanical',
        250000,
        15
    ),
    (
        (SELECT id FROM kategori WHERE nama_kategori = 'Aksesoris'),
        'PRD003',
        'Mouse Pad',
        35000,
        30
    ),
    (
        (SELECT id FROM kategori WHERE nama_kategori = 'Aksesoris'),
        'PRD004',
        'USB Hub',
        75000,
        12
    ),
    (
        (SELECT id FROM kategori WHERE nama_kategori = 'Peralatan Rumah'),
        'PRD005',
        'Lampu LED',
        45000,
        25
    )
ON CONFLICT (kode_produk) DO NOTHING;
