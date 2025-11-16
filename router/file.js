const multer = require("multer");
const express = require("express");
const path = require("path");
const db = require("../model/db");
const { verifyToken } = require("../utils/jwt");
const dayJs = require("dayjs");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

const tempUpload = multer({
  storage: multer.diskStorage({
    destination: "uploads-temp/",
    filename(req, file, cb) {
      const ext = path.extname(file.originalname);
      const filename = Date.now() + ext;
      cb(null, filename);
    },
  }),
});

router.post(
  "/file/upload",
  verifyToken,
  tempUpload.single("file"),
  async (req, res) => {
    const file = req.file;

    const fileId = "temp_" + uuidv4(); // 临时 ID
    const ext = path.extname(file.originalname);
    const newFileName = `${fileId}${ext}`; // temp_xxx.png
    const originalName = Buffer.from(file.originalname, "latin1").toString(
      "utf8"
    );
    // 移动文件
    fs.renameSync(file.path, `uploads-temp/${newFileName}`);
    res.json({
      fileId,
      url: `/uploads-temp/${newFileName}`, // 临时访问路径
      fileName: originalName,
      format: ext.replace(".", ""),
    });
  }
);

module.exports = router;
