const multer = require("multer");
const fs = require("fs");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {

    let uploadPath;

    if (file.fieldname === "image") {
      uploadPath = path.join(__dirname, "../uploads/images");
    } else {
      uploadPath = path.join(__dirname, "../uploads/songs");
    }

    // Folder agar nahi hai tabhi banao
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

module.exports = multer({ storage });