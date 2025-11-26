const router = require("express").Router();
const resourceController = require("../controller/resourceController");
const { verifyToken } = require("../utils/jwt");

router.post("/addImages", verifyToken, resourceController.addImages);
router.get("/imageList", verifyToken, resourceController.getImageList);

module.exports = router;
