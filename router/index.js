const router = require("express").Router();

const userRouter = require("./user"); //用户接口
const fileRouter = require("./file"); //文件接口
const resourceRouter = require("./resource"); //资源接口

router.get("/", (req, res) => {
  res.send("API Home");
});

router.use(userRouter);
router.use(fileRouter);
router.use(resourceRouter);
module.exports = router;
