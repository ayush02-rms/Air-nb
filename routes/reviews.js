const express=require("express");
const app=express();
const mongoose=require("mongoose")
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js")
const {reviewSchema} = require("../schema.js");// joi validation schema import kiya h
const Review=require("../models/review.js");/// review model import kiya h

const route=express.Router({mergeParams: true});// router banaya h

//why we use mergeParams: true in the router? Because we want to access the parameters from the parent route (listings/:id) in this router. Without mergeParams: true, the req.params object would not contain the id parameter from the parent route, and we would not be able to associate reviews with the correct listing.




const validateReview=(req,res,next)=>{//validation middleware for review name is same as validateListin
    const {error}=reviewSchema.validate(req.body);
    if(error){
        const msg=error.details.map(el=>el.message).join(",")
        throw new ExpressError(400,msg)
    }
    else{
        next();// YE BAHUT JARURI HAI KI NEXT() KO CALL KARNA HAI AGAR VALIDATION PASS HO JAYE TOH AGLE MIDDLEWARE YA ROUTE HANDLER KO CALL KARNE KE LIYE
    }       
};

//review route
route.post("/",validateReview,wrapAsync(async (req,res)=>{
    const listing=await Listing.findById(req.params.id);
    const newreview=new Review(req.body.review);

    listing.reviews.push(newreview);
    await newreview.save();
    await listing.save();
    req.flash("success","review added suucesfully");

    res.redirect(`/listings/${listing._id}`);
}));



route.use((err,req,res,next)=>{
    let {statuscode=500,message="somethimg went wrong"}=err;
    res.render("error.ejs",{err})// yaha rneder kiya hai
});// sabko wrap async banaya  and ab error ayega toh uska mesaage client ko dikhega

module.exports=route;
