function errorHandler(_, res, err) {
  console.error("Error caught:", err);

  if (err.name === "MulterError") {
    return res.status(400).json({ error: `Multer error: ${err.message}` });
  }

  res.status(500).json({ error: "Something went wrong on the server." });
}

module.exports = { errorHandler };
