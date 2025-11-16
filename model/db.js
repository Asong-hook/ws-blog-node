const mysql = require("mysql2");
const config = require("../config");

//数据库连接
const connection = mysql.createConnection({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
});

//连接指定数据库
const pool = mysql.createPool({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  connectionLimit: config.database.connectionLimit, // 最大连接数
});

//直接连接
const query = (sql, values) => {
  return new Promise((resolve, reject) => {
    connection.query(sql, values, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

const query2 = (sql, values) => {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        reject(err);
      } else {
        connection.query(sql, values, (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
          connection.release(); // 释放连接
        });
      }
    });
  });
};

//数据库创建语句
let wsblog =
  "create database if not exists wsblog default charset utf8 collate utf8_general_ci;";

//创建数据库
let createDatabase = async (db) => {
  return await query(db, []);
};

//数据表
const users = `CREATE TABLE IF NOT EXISTS users(
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL COMMENT '用户名',
  mail VARCHAR(100) NOT NULL COMMENT '邮箱',
  password VARCHAR(100) NOT NULL COMMENT '密码',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  imgurl VARCHAR(100) COMMENT '头像地址',
  PRIMARY KEY (id)
);`;

const subset = `CREATE TABLE IF NOT EXISTS subset(
  id INT NOT NULL AUTO_INCREMENT,
  subset_name VARCHAR(100) NOT NULL COMMENT '分类名称',
  classify INT NOT NULL COMMENT '类型0文章，1图片，2资源',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

const file = `CREATE TABLE IF NOT EXISTS file(
  id INT NOT NULL AUTO_INCREMENT,
  url VARCHAR(100) NOT NULL COMMENT '地址',
  file_name VARCHAR(100) NOT NULL COMMENT '名称',
  format VARCHAR(32) NOT NULL COMMENT '格式',
  subset_id INT COMMENT '所属分类',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

const article = `CREATE TABLE IF NOT EXISTS article(
  id INT NOT NULL AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL COMMENT '标题',
  subset_id INT COMMENT '所属分类',
  classify INT NOT NULL COMMENT '类型0文章，1图片',
  label VARCHAR(200) COMMENT '标签',
  introduce VARCHAR(1000) COMMENT '简介',
  content VARCHAR(5000) COMMENT '内容',
  cover VARCHAR(100) COMMENT '封面地址',
  views INT DEFAULT 0 COMMENT '查看次数',
  state INT DEFAULT 0 COMMENT '文章状态',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

const praise = `CREATE TABLE IF NOT EXISTS praise(
  id INT NOT NULL AUTO_INCREMENT,
  user_id VARCHAR(100) NOT NULL COMMENT '用户',
  user_type INT NOT NULL COMMENT '用户类型',
  article_id INT NOT NULL COMMENT '所属文章',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

const comment = `CREATE TABLE IF NOT EXISTS comment(
  id INT NOT NULL AUTO_INCREMENT,
  user_id VARCHAR(100) NOT NULL COMMENT '用户',
  user_type INT NOT NULL COMMENT '用户类型',
  user_name VARCHAR(100) COMMENT '用户名称',
  article_id INT NOT NULL COMMENT '所属文章',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  content VARCHAR(1000) NOT NULL COMMENT '内容',
  complaint INT DEFAULT 0 COMMENT '举报次数',
  isread INT DEFAULT 0 COMMENT '是否已读',
  PRIMARY KEY (id)
);`;

const label = `CREATE TABLE IF NOT EXISTS label(
  id INT NOT NULL AUTO_INCREMENT,
  label_name VARCHAR(100) NOT NULL COMMENT '名称',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

const diary = `CREATE TABLE IF NOT EXISTS diary(
  id INT NOT NULL AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL COMMENT '标题',
  content VARCHAR(5000) NOT NULL COMMENT '内容',
  picture VARCHAR(500) COMMENT '图片地址',
  weather_id INT COMMENT '天气',
  mood INT DEFAULT 0 COMMENT '心情',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

const weather = `CREATE TABLE IF NOT EXISTS weather(
  id INT NOT NULL AUTO_INCREMENT,
  weather_name VARCHAR(32) NOT NULL COMMENT '名称',
  icon VARCHAR(100) COMMENT '图标',
  PRIMARY KEY (id)
);`;

const message = `CREATE TABLE IF NOT EXISTS message(
  id INT NOT NULL AUTO_INCREMENT,
  user_id VARCHAR(100) NOT NULL COMMENT '用户',
  user_type INT NOT NULL COMMENT '用户类型',
  user_name VARCHAR(100) COMMENT '用户名称',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  content VARCHAR(1000) NOT NULL COMMENT '内容',
  isread INT DEFAULT 0 COMMENT '是否已读',
  PRIMARY KEY (id)
);`;

const record = `CREATE TABLE IF NOT EXISTS record(
  id INT NOT NULL AUTO_INCREMENT,
  user_id VARCHAR(100) NOT NULL COMMENT '用户',
  user_type INT NOT NULL COMMENT '用户类型',
  position VARCHAR(100) COMMENT '位置',
  isread INT DEFAULT 0 COMMENT '设备',
  moment VARCHAR(100) NOT NULL COMMENT '时间',
  PRIMARY KEY (id)
);`;

//创建数据表
let createTable = async (sql) => {
  return await query2(sql, []);
};

async function create() {
  await createDatabase(wsblog);
  createTable(users);
  createTable(subset);
  createTable(file);
  createTable(article);
  createTable(praise);
  createTable(comment);
  createTable(label);
  createTable(diary);
  createTable(weather);
  createTable(message);
  createTable(record);
}

//开启连接数据库
connection.connect();

// create();

const db = pool.promise();
module.exports = db;
