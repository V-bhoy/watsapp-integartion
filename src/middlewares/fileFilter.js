const { allowedMimeTypes } = require("../constants");

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true); // accept file
  } else {
    cb(new Error("Only PNG, JPG, and JPEG formats are allowed!"), false);
  }
};

exports = { fileFilter };