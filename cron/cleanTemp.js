const cron = require("node-cron");
const fs = require("fs");
const path = require("path");

cron.schedule("0 * * * *", () => {
  const dir = path.join(__dirname, "..", "uploads-temp");

  const files = fs.readdirSync(dir);
  const now = Date.now();

  files.forEach((file) => {
    const fullPath = `${dir}/${file}`;
    const stat = fs.statSync(fullPath);

    // 超过 24 小时删除
    if (now - stat.mtimeMs > 24 * 3600 * 1000) {
      fs.unlinkSync(fullPath);
      console.log("删除临时文件:", fullPath);
    }
  });

  console.log("临时文件清理完成");
});
