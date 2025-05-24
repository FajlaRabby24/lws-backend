import express from "express";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("This is home page");
});

app.post("/", (req, res) => {
  console.log(req.body);
  res.send(
    "this is home page with post route Enable Sync to create a workspace."
  );
});

app.listen(3000, () => console.log(`listening on port ${3000}`));
