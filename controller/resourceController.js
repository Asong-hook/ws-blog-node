const resourceModel = require("../model/resourceModel");
const path = require("path");
const fs = require("fs");
const dayJs = require("dayjs");

exports.addImages = async (req, res) => {
  try {
    const { ids, file_name } = req.body;
    ids?.forEach((id) => {
      // 找到 upload-temp 中对应的文件名
      const tempFile = fs
        .readdirSync(path.join(process.cwd(), "uploads-temp"))
        .find((f) => f.startsWith(id));
      if (!tempFile) return;
      const ext = path.extname(tempFile);
      console.log("扩展名:", ext);
      console.log("tempFile:", tempFile);
      const oldPath = path.join(process.cwd(), "uploads-temp", tempFile);
      //新路径
      const newPath = path.join(process.cwd(), "uploads", `${id}${ext}`);
      // 移动文件
      if (fs.existsSync(oldPath)) fs.renameSync(oldPath, newPath);
      // 保存到数据库
      resourceModel.addImages({
        file_id: id,
        file_name,
        subset_id: 1,
        url: `/uploads/${id}`,
        format: ext.replace(".", ""),
        moment: dayJs().format("YYYY-MM-DD HH:mm:ss"),
      });
    });
    res.json({
      code: 200,
      message: "成功",
    });
  } catch (error) {
    console.error("保存错误:", error);
    res.json({
      code: 500,
      message: "服务器错误",
    });
  }
};

exports.getImageList = async (req, res) => {
  try {
    console.log("获取图片列表的参数", req.query);
    let { pageNo, pageSize, classify } = req.query;
    if (!pageNo || !pageSize || !classify) {
      res.json({
        code: 400,
        message: "参数错误",
      });
    }
    const offset = (parseInt(pageNo) - 1) * parseInt(pageSize); //偏移量
    pageSize = parseInt(pageSize);
    const lists = await resourceModel.getImageList({
      offset,
      pageSize,
    });
    lists?.forEach((item) => {
      item.url = `http://localhost:3000${item.url}.${item.format}`;
    });
    //获取总数
    const total = await resourceModel.getImageCount();
    res.json({
      code: 200,
      message: "获取图片列表成功",
      rows: lists,
      total,
    });
  } catch (error) {
    console.error("获取图片列表错误:", error);
    res.json({
      code: 500,
      message: "服务器错误",
    });
  }
};
