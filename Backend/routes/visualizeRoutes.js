const express = require("express");
const router = express.Router();

const {
  visualizeAlgorithm,
  visualizeManualAlgorithm,
} = require("../controllers/visualizerController");

router.post("/", visualizeAlgorithm);
router.post("/manual", visualizeManualAlgorithm);

module.exports = router;