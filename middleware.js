const Listing = require("./models/listing");
const wrapAsync=require("./utils/wrapAsync.js");// wrapAsync function import kiya h
const ExpressError=require("./utils/ExpressError.js")//express error class import kiya h

module.exports.isLoggedIn=(req,res,next)=>{
    console.log(req.user);
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl
        req.flash("error","you must be logged in to create listing");
       return res.redirect("/login")
    }
    next();
}
module.exports.saveRedirect=(req,res,next)=>{
    if(req.session.redirectUrl){
       res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
   
}
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let listing= await Listing.findById(id);
    console.log(listing.owner);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","you are not owner of listings ");
        return res.redirect(`/listings/${id}`);

    }
    next();
}
   