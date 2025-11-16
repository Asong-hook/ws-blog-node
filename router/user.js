//用户接口
const router = require("express").Router();
const userController = require("../controller/userController");
const { verifyToken } = require("../utils/jwt");

//注册用户
router.post("/register", userController.register);

//登录
router.post("/login", userController.login);

//获取用户列表
router.get("/userList", verifyToken, userController.getUserList);

module.exports = router;
