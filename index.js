const express = require("express");
const app = express();
const config = require("./config");
const cors = require("cors");
const router = require("./router");
require("./cron/cleanTemp"); //引入定时任务

//设置静态资源目录
app.use("/public", express.static(__dirname + "/public"));
app.use("/uploads", express.static(__dirname + "/uploads"));

//设置跨域
app.use(cors());
//解析前端数据
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //对请求体式xx-www-urlencoded格式的数据进行处理

app.use(router);

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
