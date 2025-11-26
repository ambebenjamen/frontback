const {Schema,model} = require('mongoose');

const postSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
        unique: false,
    },
    content: {
        type: String,
        required: true,
    },
    ImageUrl: {
        type: String,
        required: true,
    
},
description: {
        type: String,
        required: true,
        max: [300, 'Description cannot exceed 300 characters']
    },
},
{timestamps: true}
);
const Post = model('Post', postSchema);


module.exports = Post;

