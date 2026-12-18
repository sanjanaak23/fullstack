const userModel = require("../model/userSchema");
const emailValidator = require("email-validator");
const bcrypt = require('bcrypt');

const signup = async(req,res, next)=>{
    const {name,email,password,confirmPassword}= req.body;
    console.log(name,email,password,confirmPassword);

    if (!name || !email || !password || !confirmPassword) {
        return res.status(400).json({
            success: false,
            message: 'Please provide all required fields'
        });
    }

    const validEmail= emailValidator.validate(email);
    if (!validEmail) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid email'
        });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({
            success: false,
            message: 'Password and confirm password do not match'
        });
    }

    try {
        const userInfo= userModel(req.body);
        const result= await userInfo.save();

        return res.status(200).json({
            success: true,
            data: result
        });
    } 
    
    catch (e) {
        if (e.code===11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        return res.status(400).json({
            success: false,
            message: e.message
        });
}
}

const signin = async(req,res, next)=>{
    const {email,password}= req.body;
    console.log(email,password);

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Please provide all required fields'
        });
    }

    try {
        const user = await userModel
        .findOne({
            email
        })
        .select('+password');
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email or password'
        });
    }
    

const token = user.jwtToken();
user.password= undefined;
const cookieOptions = {
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    httpOnly: true //client side js side se access nahi hoga
};

    try{
        res.cookie('token', token, cookieOptions);
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (e) {

        return res.status(400).json({
            success: false,
            message: e.message
        });
    }
    
}
catch (e) {
    return res.status(400).json({
        success: false,
        message: e.message
    });
}
}


//get user details
const getUser = async (req, res, next) => {
    const userId = req.user.id;

    try {
        const user = await userModel.findById(userId);
        return res.status(200).json({
            success: true,
            data: user
        });
    }
    catch (e) {
        return res.status(400).json({
            success: false,
            message: e.message
        });
    }
}

//logout
const logout = (req, res, next) => {
    try{
        const cookieOptions = {
            maxAge: new Date(), 
            httpOnly: true
        };
        res.cookie('token', null, cookieOptions);
        res.status(200).json({
            success: true,
            message: 'Logged out successfully'
        });
    }
    catch(e){
        return res.status(400).json({
            success: false,
            message: e.message
        });
    }
}

    
module.exports={
    signup,
    signin,
    getUser,
    logout
}
