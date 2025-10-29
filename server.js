const express = require("express");
const bodyParser = require("body-parser");
const server = express();
server.use(bodyParser.json());

let items = require("./thingsOnMyTable.json");

server.get("/api/items", (req, res) => res.json(items));

server.listen(13001, () => console.log("server running on port 13001"));
