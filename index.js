const express = require("express");
const app = express();

// app.use() //app.use() মূলত middleware ফাংশন অথবা static files, route handlers ইত্যাদি অ্যাপ্লিকেশনে প্রয়োগ করার জন্য ব্যবহৃত হয়।
// app.use(express.json());
// app.use(express.raw());
// app.use(express.text());
// app.use(express.urlencoded());
// app.use(
//   express.static(`${__dirname}/public/`, {
//     index: "home.html",
//   })
// );
const router = express.Router({
  caseSensitive: true,
});
app.use(router);

router.get("/about", (req, res) => {
  res.send("This is home page");
});

app.post("/", (req, res) => {
  // console.log(req.body);
  // console.log(req.body.toString());
  // console.log(req.body);
  // console.log(req.body);
  res.send(
    "this is home page with post route Enable Sync to create a workspace."
  );
});

app.listen(3000, () => console.log(`listening on port ${3000}`));
