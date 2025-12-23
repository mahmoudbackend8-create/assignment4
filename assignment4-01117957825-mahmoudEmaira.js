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
//#region 1
server.post("/addNewUser", (req, res, next) => {
  const { email } = req.body;
  const findEmail = dataJ.find((value) => {
    return email == value.email;
  });

  if (findEmail) {
    return res.status(404).json({ message: "Email Already Exist !!!!!!" });
  }

  dataJ.push(req.body);

  fs.writeFileSync(path.resolve("./data.json"), JSON.stringify(dataJ));

  res.status(201).json(req.body);
});

//#endregion
//#region 2
server.patch("/updateUser/:id{/:age/:email}", (req, res, next) => {
  const findId = dataJ.find((value) => {
    return req.params.id == value.id;
  });

  if (findId == undefined) {
    return res.status(404).json({ message: "user Not Found !!!!" });
  }

  findId.email = req.body.email;
  fs.writeFileSync(path.resolve("./data.json"), JSON.stringify(dataJ));
  return res.status(200).json({ message: "User Updated" });
});
//#endregion
//#region 3
server.delete("/deleteUser/:id", (req, res, next) => {
  const findIdUD = dataJ.findIndex((value) => {
    return req.params.id == value.id;
  });
  console.log(findIdUD);
  if (findIdUD == -1) {
    return res.status(404).json({ message: "UserNotFound!!" });
  }
  dataJ.splice(findIdUD, 1);
  fs.writeFileSync(path.resolve("./data.json"), JSON.stringify(dataJ));
  return res.status(200).json({ message: "User Deleted...." });
});
//#endregion
//#region 4
server.get("/getUserName/:name", (req, res, next) => {
  const FindName = dataJ.findIndex((value) => {
    return req.params.name == value.name;
  });
  if (FindName == -1) {
    return res.status(404).json({ message: "User Not Found...." });
  }
  console.log(FindName);

  const UserName = dataJ[FindName];
  res.status(200).json(UserName);
});

//#endregion
//#region 5
server.get("/getAllUsers", (req, res, next) => {
  res.status(200).json(dataJ);
});

//#endregion
//#region 6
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
//#endregion 6
//#region 7

server.get("/getUserID/:id", (req, res, next) => {
  const FindUID = dataJ.findIndex((value) => {
    return req.params.id == value.id;
  });
  if (FindUID == -1) {
    return res.status(404).json({ message: "User Not Found...." });
  }

  const UserId = dataJ[FindUID];
  res.status(200).json(UserId);
});
//#endregion 7
server.all("{/*dummy}", (req, res, next) => {
  return res.status(404).json({ message: "INVALIED URL OR METHOD" });
});

server.listen(port, () => {
  console.log(`server is running on port ::${port}`);
});
