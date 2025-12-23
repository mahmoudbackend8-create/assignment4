const express = require("express");
const path = require("node:path");
const fs = require("node:fs");
const { json } = require("body-parser");
const server = express();
const port = 3000;
const data = fs.readFileSync(path.resolve("./data.json"), {
  encoding: "utf-8",
});
const dataJ = JSON.parse(data);
server.use(express.json());

server.get("/filterUser{/:min}", (req, res, next) => {
  const min = req.params.min;
  const filterUser = dataJ.filter((value) => {
    return value.age >= min;
  });


  if (filterUser.length === 0) {
    res.status(404).json({ message: "no user match" });
  }
 return res.status(200).json({filterUser})
});
server.all("{/*dummy}", (req, res, next) => {
  return res.status(404).json({ message: "INVALIED URL OR METHOD" });
});

server.listen(port, () => {
  console.log(`server is running on port ::${port}`);
});
