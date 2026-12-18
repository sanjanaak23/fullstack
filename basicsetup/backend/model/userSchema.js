const mongoose = require('mongoose');
const {Schema} = mongoose;
const JWT = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const userSchema = new Schema({
    name:{
        type: String,
        required: [true, 'User name is required!'],
        minlength: [3, 'Name should be at least 3 characters'],
        maxlength: [50, 'Name should be less than 50 characters']   
    },
    email:{
        type: String,
        required: [true, 'Email is required!'],
        unique: [true, 'Email already exists'],
        lowercase: true,
    },
    password:{
        type: String,
        select: false
    },
    forgotPasswordToken:{
        type: String
    },
    forPasswordExpiryDate:{
        type: Date 
    }}, {
    timestamps:true
    });

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return ;
    }
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods={
    jwtToken(){
        return JWT.sign(
            {_id: this._id, email : this.email},
            process.env.SECRET, 
            {expiresIn: '1d'}
        );
    }
}

const userModel= mongoose.model('User', userSchema);
module.exports = userModel;