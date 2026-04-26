const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookController");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: path.join(__dirname, "..", "uploads"),
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });


router.get("/", controller.getBooks);
router.get("/add", controller.addForm);
router.post("/add", upload.single("image"), controller.addBook);
router.get("/edit/:id", controller.editForm);
router.post("/update/:id", upload.single("image"), controller.updateBook);
router.get("/delete/:id", controller.deleteBook);

module.exports = router;
