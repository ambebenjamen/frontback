const {Schema, model} = require('mongoose');

const userSchema = new Schema({ 
    username: {
        type: String,
        required: true,
        unique: false,
    
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },  
    password: {
        type: String,
        required: true, 
        min:[ 6,'password must be at least 6 characters long']},
    },
    {timestamps: true}
);
const User = model('User', userSchema);

module.exports = User;