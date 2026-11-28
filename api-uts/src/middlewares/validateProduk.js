
const validateProduk = (req, res, next) => {
    const data = req.body;

    const allowedFields = [
        'kategori_id',
        'kode_produk',
        'nama_produk',
        'harga',
        'stok'
    ];

    const requiredFields = [
        'kategori_id',
        'kode_produk',
        'nama_produk',
        'harga',
        'stok'
    ];

    const errors = [];

    // Memeriksa format body
    if (
        data === null ||
        typeof data !== 'object' ||
        Array.isArray(data)
    ) {
        return res.status(400).json({
            status: 'error',
            message: 'Validasi gagal',
            errors: [
                {
                    field: 'body',
                    message: 'Body request tidak valid'
                }
            ]
        });
    }

    // Memeriksa field yang tidak dikenal
    for (const field of Object.keys(data)) {
        if (!allowedFields.includes(field)) {
            errors.push({
                field,
                message: 'Field tidak dikenal'
            });
        }
    }

    // PUT dan PATCH tidak boleh kosong
    if (
        (req.method === 'PUT' || req.method === 'PATCH') &&
        Object.keys(data).length === 0
    ) {
        errors.push({
            field: 'body',
            message: 'Body request tidak boleh kosong'
        });
    }

    // PUT wajib mengirim semua field
    if (req.method === 'PUT') {
        for (const field of requiredFields) {
            if (!Object.prototype.hasOwnProperty.call(data, field)) {
                errors.push({
                    field,
                    message: `Field ${field} wajib diisi`
                });
            }
        }
    }

    // POST wajib mengirim field berikut
    if (req.method === 'POST') {
        const postRequiredFields = [
            'kategori_id',
            'kode_produk',
            'nama_produk',
            'harga'
        ];

        for (const field of postRequiredFields) {
            if (!Object.prototype.hasOwnProperty.call(data, field)) {
                errors.push({
                    field,
                    message: `Field ${field} wajib diisi`
                });
            }
        }
    }

    // Memeriksa nilai setiap field
    for (const [field, value] of Object.entries(data)) {
        let valid = false;

        switch (field) {
            case 'kategori_id':
                valid = Number.isInteger(value) && value >= 1;
                break;

            case 'kode_produk':
            case 'nama_produk':
                valid = typeof value === 'string' &&
                    value.trim() !== '';
                break;

            case 'harga':
                valid = Number.isInteger(value) && value > 0;
                break;

            case 'stok':
                valid = Number.isInteger(value) && value >= 0;
                break;
        }

        if (!valid && allowedFields.includes(field)) {
            errors.push({
                field,
                message: `Field ${field} tidak valid`
            });
        }
    }

    // Mengirim seluruh kesalahan validasi
    if (errors.length > 0) {
        return res.status(400).json({
            status: 'error',
            message: 'Validasi gagal',
            errors
        });
    }

    next();
};

module.exports = validateProduk;
