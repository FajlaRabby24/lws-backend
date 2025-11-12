const express = require("express");
const publicRouter = express.Router();

const log = (req, res, next) => {
  console.log("i am logging something");
  next();
};

// এখানে ঠিকঠাক wildcard route
publicRouter.use(log);

publicRouter.get("/", (req, res) => {
  res.send("products");
});

publicRouter.get("/add-product", (req, res) => {
  res.send("add Product");
});

module.exports = publicRouter;
