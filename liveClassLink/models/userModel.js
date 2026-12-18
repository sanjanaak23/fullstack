const mongoose= require('mongoose');
const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        maxLength:[50, 'Name cannot exceed 50 characters']
    },
    email:{
        type:String,
        required:[true, 'Email is required'],
        unique:true,
    },
    timestamp:{
        type:Date,
        default:Date.now,
    }
});

module.exports= mongoose.model('User', userSchema);