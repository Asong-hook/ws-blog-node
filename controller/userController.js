const userModel = require("../model/userModal");
const dayJs = require("dayjs");
const { hashPassword } = require("../utils/md5");
const { createToken } = require("../utils/jwt");

//注册
exports.register = async (req, res) => {
  const { password, mail, name, imgurl } = req.body;
  if (!password || !mail || !name) {
    return res.status(400).json({ message: "邮箱或者密码或者用户名不能为空" });
  }
  try {
    const user = await userModel.findUserByMail(mail);
    if (user) {
      return res.json({ message: "用户已存在", user: null });
    }
    const moment = dayJs().format("YYYY-MM-DD HH:mm:ss");
    //对密码进行加密
    const hashedPassword = hashPassword(password);
    const userId = await userModel.createUser({
      password: hashedPassword,
      mail,
      name,
      moment,
      imgurl,
    });
    res.json({
      message: "注册成功",
      user: {
        id: userId,
        name: name,
      },
    });
  } catch (error) {
    console.error("注册错误:", error);
    res.status(500).json({ message: "服务器错误" });
  }
};

//登录
exports.login = async (req, res) => {
  const { password, name } = req.body;

  if (!password || !name) {
    return res.status(400).json({ message: "用户名或者密码不能为空" });
  }
  try {
    const user = await userModel.findUserByMail({
      name,
      password: hashPassword(password),
    });
    if (!user) {
      return res
        .status(401)
        .json({ message: "用户不存在", user: null, code: 401 });
    }
    const token = await createToken({
      id: user.id,
      name: user.name,
    });
    res.json({
      code: 200,
      message: "登录成功",
      token,
      user: {
        id: user.id,
        name: user.name,
      },
    });
  } catch (error) {
    console.error("登录错误:", error);
    res.status(500).json({ message: "服务器错误" });
  }
};

//获取用户列表
exports.getUserList = async (req, res) => {
  try {
    const users = await userModel.getUserList();
    res.json({
      code: 200,
      message: "获取用户列表成功",
      users,
    });
  } catch (error) {}
};
