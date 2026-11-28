const parseId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            status: 'error',
            message: 'Validasi gagal',
            errors: [
                {
                    field: 'id',
                    message: 'ID harus berupa bilangan bulat lebih dari atau sama dengan 1'
                }
            ]
        });
    }

    req.id = id;

    next();
};

module.exports = parseId;