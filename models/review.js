const mongoose=require("mongoose");
const reviewSchema=new mongoose.Schema({
    comment:{
        type:String
    },
    rating:{
        type:Number,
        max:5,
        min:1
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})
module.exports=mongoose.model("Review",reviewSchema);

// create review schema and model for reviews and export it to listing.js file and use it in listing schema as reference