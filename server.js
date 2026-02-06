const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let transactions = [];

app.post("/add", (req, res) => {
  transactions.push(req.body);
  res.send({ message: "Transaction added" });
});

app.get("/all", (req, res) => {
  res.json(transactions);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
