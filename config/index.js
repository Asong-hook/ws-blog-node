const config = {
  port: 3000,
  database: {
    host: "localhost",
    user: "root",
    password: "root",
    database: "wsblog",
    connectionLimit: 10, // 连接池中最大的连接数量
  },
  uuid: "ws-9422-hook-139892",
};

module.exports = config;
