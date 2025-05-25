const express = require("express");
const app = express();

const adminRoute = express.Router();
const publicRoute = express.Router();
adminRoute.get("/dashboard", (req, res) => {
  console.log(req.baseUrl);
  res.send("we are in admin dashboardd");
});
publicRoute.get("/login", (req, res) => {
  console.log(req.baseUrl);
  res.send("we are in public login");
});

app.use("/admin", adminRoute);
app.use("/public", publicRoute);

app.get("/user/:id", (req, res) => {
  console.log(req.baseUrl);
  res.send("hello world");
});

app.listen(3000, () => console.log(`listening on port ${3000}`));
