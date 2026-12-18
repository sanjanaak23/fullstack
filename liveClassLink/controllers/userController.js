const { request } = require('../app.js');
const   User = require('../models/userModel.js');

exports.home= (req,res)=>{
    res.send('Hello World');
} 

exports.createUser= async(req,res)=>{
    //extract info
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and email are required'
            });
        }
        const userExists = await User.findOne({ email });
        if (userExists) {
            throw new Error('User with this email already exists');
        }

    const user = await User.create({ name, email });
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user
    });
    } catch (error) {
        
        res.status(500).json({
            success: false,
            message: 'Failed to create user',
            error: error.message
        });
    }
}

//extract value
exports.getAllUsers= async(req,res)=>{
    try{
        const users = await User.find();
        res.status(200).json({
            success: true,
            message: 'Users fetched successfully',
            users
        });
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users',  
            error: error.message
        });
    }
}

//delete user
exports.deleteUser= async(req,res)=>{
    try{
        const userId= req.params.id
        const user= await User.findByIdAndDelete(userId);
        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            user
        });
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: 'Failed to delete users',  
            error: error.message
        });
    }
}

//update user
exports.updateUser= async(req,res)=>{
    try{
        const userId= req.params.id
        const { name, email } = req.body;
        const user= await User.findByIdAndUpdate(userId, { name, email }, { new: true });
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            user
        });
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: 'Failed to update users',  
            error: error.message
        });
    }
}

