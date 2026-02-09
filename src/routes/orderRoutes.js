const express = require("express");
const router = express.Router();

const { broadcastOrder } = require("../controllers/orderController");

router.post("/broadcastOrder", broadcastOrder);

module.exports = router;
