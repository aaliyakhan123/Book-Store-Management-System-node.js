const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const uploadsPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath);
}

mongoose.connect("mongodb://127.0.0.1:27017/bookstore")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(uploadsPath));

app.use((req, res, next) => {
    const render = res.render.bind(res);

    res.render = (view, options = {}, callback) => {
        render(view, options, (err, html) => {
            if (err) {
                if (callback) return callback(err);
                return next(err);
            }

            return render("layout", { ...options, body: html }, callback);
        });
    };

    next();
});

app.use("/", bookRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
