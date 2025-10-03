const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { fileFilter } = require("./middlewares/fileFilter.js");

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folderPath;
    if (req.originalUrl.includes("profile")) {
      folderPath = "images/profile";
    } else {
      folderPath = "images/service";
    }

    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    cb(null, folderPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();

    if (req.originalUrl.includes("profile")) {
      const customerId = req.params.customerId;
      cb(null, `profile_${customerId}${ext}`);
    } else {
      const customerId = req.params.customerId;
      const serviceNo = req.params.serviceNo;
      cb(null, `service${serviceNo}_${customerId}${ext}`);
    }
  },
});

const upload = multer({ storage, fileFilter });

module.exports = { upload };
