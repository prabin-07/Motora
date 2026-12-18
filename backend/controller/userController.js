const User = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const login = async (req,res)=>{
    let {useremail,userpass} = req.body;
    if(!useremail || !userpass){
        let error = new Error("All fields required!")
        error.statusCode=400;
        throw error;
    }

    let foundUser = await User.findOne({useremail:useremail})
    if(!foundUser){
        let error = new Error("Invalid Email! Check again")
        error.statusCode=400;
        throw error;
    }

    let match = await bcrypt.compare(userpass,foundUser.userpass)
    if(!match){
        let error = new Error("Invalid Password")
        error.statusCode=400;
        throw error;
    }

    const accessToken = jwt.sign({
        User : {
            username : foundUser.username,
            useremail : foundUser.useremail,
            id : foundUser._id,
            tokenType : "access"
        }
    },
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn:"15min"}
    );

    const refreshToken = jwt.sign({
        userid : foundUser._id,
        tokenType : "refresh"
    },
    process.env.REFRESH_TOKEN_SECRET,
    {expiresIn:"7d"}
    );

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure : false,
        sameSite : "lax",
        maxAge : 7*24*60*60*1000
    });

    res.status(200).json({
        message : "Login Successful",
        accessToken
    })
}

const register = async (req,res) =>{
    const {username,useremail,userpass} = req.body
    if(!username || !useremail || !userpass){
        const error = new Error("all fields are required")
        error.statusCode = 400
        throw error
    }
    const existUser = await User.findOne({useremail})
    if(existUser){
        const error = new Error("Email already Exist")
        error.statusCode = 400
        throw error
    }
    const hashpass = await bcrypt.hash(userpass,10)
    const userdata = await User.create({
        username,useremail,userpass:hashpass
    })
    res.json(userdata)
}

const refresh = async(req,res)=>{
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        const error = new Error("Refresh token missing");
        error.statusCode = 401;
        throw error;
    }

    const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET
    );

    if (decoded.tokenType !== "refresh") {
        const error = new Error("Invalid refresh token");
        error.statusCode = 401;
        throw error;
    }

    const newAccessToken = jwt.sign(
        {
            userid: decoded.userid,
            tokenType: "access"
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    );

    res.status(200).json({
        message: "Token refreshed successfully",
        accessToken: newAccessToken
    });
}

const logout = async (req, res) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });
    res.status(200).json({
        message: "Logged out successfully"
    });
};

module.exports = {login,register,refresh,logout}