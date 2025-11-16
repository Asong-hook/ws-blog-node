const db = require("./db");

// 根据mail和 password查找用户
exports.findUserByMail = async ({ name, password }) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE name = ? and password = ?",
    [name, password]
  );
  return rows[0];
};

//注册用户
exports.createUser = async ({ name, password, mail, imgurl, moment }) => {
  const [result] = await db.query(
    "INSERT INTO users (name, password, mail, imgurl, moment) VALUES (?, ?, ?, ?, ?)",
    [name, password, mail, imgurl, moment]
  );
  return result.insertId;
};

//获取用户列表
exports.getUserList = async () => {
  const [rows] = await db.query("SELECT id,mail,name,imgurl FROM users");
  return rows;
};
