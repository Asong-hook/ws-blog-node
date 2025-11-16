const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const config = require("../config");
const tojwt = promisify(jwt.sign);
const verify = promisify(jwt.verify);

//创建token
const createToken = async (userInfo) => {
  return await tojwt({ userInfo }, config.uuid, {
    expiresIn: "1d",
  });
};

//验证token
const verifyToken = async (req, res, next) => {
  let token = req.headers["authorization"];
  token = token ? token.split("Bearer ")[1] : null;
  if (!token) {
    return res.json({ message: "请传入token", code: 401 });
  }
  try {
    let result = await verify(token, config.uuid);
    console.log(result);
    req.userInfo = result.userInfo;
    next();
  } catch (error) {
    res.json({ message: "无效的token", code: 401 });
  }
};

module.exports = {
  createToken,
  verifyToken,
};
