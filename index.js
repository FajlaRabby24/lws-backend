const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(a);
});

// 404 error handler
app.use((req, res, next) => {
  // res.status(404).send("Requested url was not found!");
  next("Requested url was not found!");
});

app.use((err, req, res, next) => {
  // console.log(err.message);
  if (err.message) {
    res.status(500).send(err.message);
  } else {
    res.status(500).send("There was an error");
  }
  // console.log(err);
});

app.get("/", (req, res) => {
  try {
    // code
  } catch (err) {
    // error code
  }
});

// by default  inviisble error handling middleware
app.listen(3000, () => console.log(`listening on port ${3000}`));
