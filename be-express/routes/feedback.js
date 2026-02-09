var express = require("express");
var router = express.Router();

const feedbackController = require("../controllers/feedback");

router.get("/", async function (req, res, next) {
  try {
    const result = await feedbackController.getQuery(req.query);
    return res.status(result.status).json(result);
  } catch (error) {
    return res
      .status(500)
      .json({ status: 500, message: "Internal Server Error" });
  }
});

module.exports = router;
