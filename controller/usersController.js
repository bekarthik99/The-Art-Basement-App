const userModel = require("../model/userModel");
const bcrypt = require("bcrypt");

const registerUser = async (req, res)=>{
    try{
        const {firstname, lastname, email, password} = req.body;
        const user = await userModel.findOne({email});
        if(user) return res.render("signup", {message: "User already exists"});
        const hashedPwd = await bcrypt.hash(password, 10);
        const newUser = new userModel({
            firstname,
            lastname,
            email,
            password: hashedPwd
        })
        console.log(newUser);
        await newUser.save();
        res.render("login", {message: "User registered successfully.\nPlease login."});
    }catch(err){
        console.log(err);
        return res.render("signup", { message: "Something went wrong!" });
    }
}

const loginUser = async(req, res)=>{
    try{
        const {email, password} = req.body;
        const user = await userModel.findOne({email});
        if(!user) return res.render("login", {message: "User does not exist"});
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.render("login", {message: "Incorrect password"});
        req.session.user = {
            _id: user._id,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email
        };
        res.redirect("/users/home");
    }catch(err){
        console.log(err);
        return res.render("login", { message: "Something went wrong!" });
    }
}

const loadRegister = (req, res)=>{
    res.render("signup")
}

const loadLogin = (req, res)=>{
    res.render("login")
}

const loadHome = (req, res)=>{
    res.render("home", {user: req.session.user});
}

const logout = (req, res)=>{
    req.session.user = null;
    res.redirect("/users/login");
}

module.exports = {
    registerUser,
    loadRegister,
    loadLogin,
    loginUser,
    loadHome,
    logout
};