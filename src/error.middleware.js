function errorResponder(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  res
    .status(statusCode)
    .type("application/json")
    .json({ error: err.message || "Internal Server Error" });
}

module.exports = { errorResponder };
