const express = require("express");
const cors = require("cors");
const server = express();

server.use(express.json());
server.use(express.urlencoded({extended: true}));
server.use(cors());

const danhSachBaiViet = [
  {
    tieuDe: "Bài viết 1",
    tacGia: "Nguyễn Văn A",
    id: 1,
  },
  {
    tieuDe: "Bài viết 2",
    tacGia: "Nguyễn Văn B",
    id: 2,
  },
];

server.get("/bai-viet", (req, res) => {
  res.status(200).json({
    data: danhSachBaiViet,
  });
});

server.post("/bai-viet", (req, res) => {
  const data = req.body;
  const baiVietMoi = {...data, id: danhSachBaiViet.length + 1};
  danhSachBaiViet.push(baiVietMoi);
  res.status(201).json({
    message: "Tạo bài viết thành công",
    data: baiVietMoi,
  });
});

server.put("/bai-viet/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const dataCapNhat = req.body;
  const index = danhSachBaiViet.findIndex((baiViet) => baiViet.id === id);
  if (index === -1) {
    server.status(404).json({
      messege: "Không tìm thấy bài viết",
    });
    return;
  }
  danhSachBaiViet[index] = {
    ...danhSachBaiViet[index],
    ...dataCapNhat,
    id: id,
  };
  res.json({
    message: "Cập nhật bài viết thành công",
    data: danhSachBaiViet[index],
  });
});

server.delete("/bai-viet/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = danhSachBaiViet.findIndex((baiViet) => baiViet.id === id);
  if (index === -1) {
    return res.status(404).json({
      message: "Không tìm thấy bài viết",
    });
  }
  const baiVietDaXoa = danhSachBaiViet[index];
  danhSachBaiViet.splice(index, 1);
  res.json({
    message: "Xóa bài viết thành công",
    data: baiVietDaXoa,
  });
});

server.listen(3000, () => {
  console.log("Server ExpressJS đã chạy ở cổng 3000");
});
