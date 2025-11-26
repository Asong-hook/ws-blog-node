const db = require("./db");
exports.getImageList = async (params) => {
  const [rows] = await db.query("SELECT * FROM file LIMIT ? OFFSET ?", [
    params.pageSize,
    params.offset,
  ]);
  return rows;
};

exports.getImageCount = async () => {
  const [rows] = await db.query("SELECT COUNT(*) as count FROM file");
  return rows[0].count;
};

exports.addImages = async (params) => {
  const [result] = await db.query(
    "INSERT INTO file (file_id, file_name, subset_id,url,moment,format) VALUES (?, ?, ?, ?, ?, ?)",
    [
      params.file_id,
      params.file_name,
      params.subset_id,
      params.url,
      params.moment,
      params.format,
    ]
  );
  return result.insertId;
};
