const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: {
        type:String,
        required:true,
        maxLength: 39,
    },
    description: {
        type:String,
        require: true,
        maxLength: 40,
    },
    createdAt:{
        type:data,
        require: true,
        default:data.now(),
    },
    updatedAt:{
        type:data,
        require:true,
        default:data.now(),
    }

});

module.exports = mongoose.model("ToDo" , todoSchema);