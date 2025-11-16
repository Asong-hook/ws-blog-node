const crypto = require("crypto");
module.exports = {
  hashPassword: function (str) {
    return crypto.createHash("md5").update(str).digest("hex");
  },
};
