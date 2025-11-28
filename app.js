const express = require("express");
const path = require("path");
const {engine} = require("express-handlebars");
const userRouter = require("./routes/users");
const adminRouter = require("./routes/admin");
const connectDb = require("./database/connectDb");
const session = require("express-session");
const nocache = require("nocache");
const dotenv = require("dotenv").config();

const app = express();

app.use("/public", express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(nocache());
app.use(session({
    secret: process.env.secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000*60*60*24
    }
}))

app.use("/users", userRouter);
app.use("/admin", adminRouter);


app.engine("hbs", engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views", "layout"),
    helpers: {
        inc: function(value) {
            return Number(value) + 1;
        }
    }
}));

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

connectDb();

app.listen(process.env.port, ()=> console.log("Server is running"));