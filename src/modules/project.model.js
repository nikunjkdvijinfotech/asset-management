const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    description :{
        type:String,
        default:""
    },
    totalSize:{
        type:Number,
        default:0,
    }

},{timestamps:true})

const  projectModel=mongoose.model("project",projectSchema)
module.exports=projectModel;