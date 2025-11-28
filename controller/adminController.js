const adminModel = require("../model/adminModel");
const userModel = require("../model/userModel");
const bcrypt = require("bcrypt");

const adminLogin = async (req, res)=>{
    res.render("adminLogin");
};

const login = async (req, res)=>{
    try{
        const {email, password} = req.body;
        const admin = await adminModel.findOne({email});
        if(!admin) return res.render("adminLogin", {message: "Invalid credentials"});
        const isMatch = await bcrypt.compare(password, admin.password);
        if(!isMatch) return res.render("adminLogin", {message: "Invalid password"});
        req.session.admin = true;
        res.redirect("/admin/dashboard")
    }catch(err){
        console.log(err);
        return res.render("adminLogin", {message: "Something went wrong"});
    }
}

const dashboard = async (req, res)=>{
    try{
        const admin = req.session.admin;
        if(!admin) return res.redirect("/admin/login");
        const users = await userModel.find().lean();
        res.render("adminDashboard", {users});
    }catch(err){
        console.log(err);
        return res.render("adminLogin", {message: "Something went wrong"});
    }
}

const addUser = async (req, res) => {
    try {
        const { firstname, lastname, email, password } = req.body;

        if (!firstname || !lastname || !email || !password) {
            return res.redirect("/admin/dashboard?message=All fields are required");
        }

        const existing = await userModel.findOne({ email });
        if (existing) {
            return res.redirect("/admin/dashboard?message=User already exists");
        }
        const hashedPwd = await bcrypt.hash(password, 10);
        const newUser = new userModel({ firstname, lastname, email, password:hashedPwd });
        await newUser.save();

        return res.redirect("/admin/dashboard?message=User created successfully");
    } catch (err) {
        console.log(err);
        return res.redirect("/admin/dashboard?message=Internal server error");
    }
};


const editUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { firstname, lastname, email } = req.body;

        await userModel.updateOne(
            { _id: userId },
            { $set: { firstname, lastname, email } }
        );

        return res.redirect("/admin/dashboard?message=User updated successfully");
    } catch (err) {
        console.log(err);
        return res.redirect("/admin/dashboard?message=Error updating user");
    }
};


const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        await userModel.deleteOne({ _id: userId });

        return res.redirect("/admin/dashboard?message=User deleted");
    } catch (err) {
        console.log(err);
        return res.redirect("/admin/dashboard?message=Error deleting user");
    }
};

const logoutAdmin = async(req, res)=>{
    try{
        req.session.admin = null;
        res.redirect("/admin/login?message=Logged out successfully");
    }catch(err){
        console.log(err);
        res.redirect("/admin/login?message=Error logging out");
    }
}

module.exports = {
    adminLogin,
    login,
    dashboard,
    addUser,
    editUser,
    deleteUser,
    logoutAdmin
};