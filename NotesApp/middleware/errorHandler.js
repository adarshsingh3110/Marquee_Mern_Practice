function errorHandler(err, req, res, next) {
    res.status(err.statusCode || err.status || 500).json({
        success: false,
        message: err.message
    })
}

export default errorHandler