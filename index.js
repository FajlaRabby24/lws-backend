const express = require("express");
const handle = require("./handle");
const app = express();
const admin = express();
// app.use("/admin", admin);

// app.locals.title = "Hello Bangladesh";
// app.get("/", handle);

// admin.get("/dashboard", (req, res) => {
//   console.log(admin.mountpath);
//   res.send("welcome to admin dashboard");
// });

// app.all("/", (req, res) => {
//   res.send("hello world all");
// });

// app.enable("case sensitive routing");
// app.disable("case sensitive routing");

// app.set("hello", "world");

// app.param("id", (req, res, next, id) => {
//   const user = {
//     userId: id,
//     name: "Bangladesh",
//   };
//   req.userDetails = user;
//   next();
// });

// app.get("/about/:id", (req, res) => {
//   // console.log(app.get("hello"));
//   console.log(req.userDetails);
//   res.send("Hello world");
// });

app
  .route("/about/mission")
  .get((req, res) => {
    res.send("home get");
  })
  .post((req, res) => {
    res.send("home post");
  })
  .put((req, res) => {
    res.send("home put");
  });

app.listen(3000, () => console.log(`listening on port ${3000}`));
