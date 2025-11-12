const express = require("express");
const server = express();

server.use(express.json());
server.use(express.urlencoded({extended: true}));

let text = "";

server.get("/sinh-vien", (req, res) => {
  res.send(text);
});

server.post("/sinh-vien", (req, res) => {
  const data = req.body;
  text = `Đã nhận được sinh viên với tên: ${data.name}, tuổi: ${data.age}`;
  res.send(`Đã nhận được sinh viên với tên: ${data.name}, tuổi: ${data.age}`);
});

server.listen(3000, () => {
  console.log("Server ExpressJS đã chạy ở cổng 3000");
});
