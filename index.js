const express = require("express");
const app = express();

const adminRoute = express.Router();

adminRoute.get("/dashboard", (req, res) => {
  console.log(req.originalUrl); // /admin/dashboard
  console.log(req.url); // /dashboard
  res.send("we are in admin dashboardd");
});

app.use("/admin", adminRoute);

app.get("/user/:id", (req, res) => {
  console.log(req.originalUrl); // user/4
  console.log(req.url); //user/4
  res.send("hello world");
});

app.listen(3000, () => console.log(`listening on port ${3000}`));
