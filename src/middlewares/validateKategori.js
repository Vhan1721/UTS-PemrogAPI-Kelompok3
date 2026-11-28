
const validateKategori = (req, res, next) => {
    const data = req.body;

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

    if (
        typeof data.nama_kategori !== 'string' ||
        data.nama_kategori.trim() === ''
    ) {
        return res.status(400).json({
            status: 'error',
            message: 'Validasi gagal',
            errors: [
                {
                    field: 'nama_kategori',
                    message: 'Nama kategori wajib diisi dan tidak boleh kosong'
                }
            ]
        });
    }

    next();
};

module.exports = validateKategori;
