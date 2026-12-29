const express = require("express");
const app = express();
const mongoose = require("mongoose")// mongoose import kiya h
const Listing = require("../models/listing.js");// listing model import kiya h
const wrapAsync = require("../utils/wrapAsync.js");// wrapAsync function import kiya h
const ExpressError = require("../utils/ExpressError.js")//express error class import kiya h
const { listingSchema, reviewSchema } = require("../schema.js");// joi validation schema import kiya h
const route = express.Router();
const { isLoggedIn } = require("../middleware.js");// middleare for autheticated ke liye require

const multer = require("multer");// multer require kiya h
const { storage } = require("../cloudConfig.js");// cloudinary storage import kiya h
const upload = multer({ storage });// multer ke liye cloudinary storage use kiya h
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapBoxToken = process.env.MAP_API_KEY;
const geocodingClient = mbxGeocoding({ accessToken: mapBoxToken });
const { isOwner } = require("../middleware.js");// middleware for owner ke liye require kiya h







const validateReview = (req, res, next) => {//validation middleware for review name is same as validateListin
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(",")
        throw new ExpressError(400, msg)
    }
    else {
        next();//  
    }
}



//index route
route.get("/", wrapAsync(async (req, res) => {
    const listings = await Listing.find({})

    res.render("listings/index.ejs", { listings });
}));
//accept create new list request
route.get("/new", isLoggedIn, (req, res) => {// is loooged middleware p[ass kiya hai]
    res.render("listings/new.ejs");
})
//show route
route.get("/:id", wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate("owner").populate("reviews");
    if (!listing) {
        req.flash("error", "listing  you want not existed");
        return res.redirect("/listings")
    }

    res.render("listings/show.ejs", { listing });
}));

//create validation middleware 
const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(",")
        throw new ExpressError(400, msg)
    }
    else {
        next();// YE BAHUT JARURI HAI KI NEXT() KO CALL KARNA HAI AGAR VALIDATION PASS HO JAYE TOH AGLE MIDDLEWARE YA ROUTE HANDLER KO CALL KARNE KE LIYE
    }
};

//create new  route
route.post("/", upload.single("listing[image]"), validateListing, wrapAsync(async (req, res) => {
    console.log(req.body.listing.location);
    let coordinates=await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1
    })
    .send()
    console.log(coordinates.body.features[0].geometry.coordinates);

    console.log(req.file);
    console.log("file uploaded");
    res.send(req.file);
    // const newListing = new Listing(req.body.listing);
    // console.log(req.user);
    // newListing.owner = req.user._id;// yaha owner ko set kiya hai jo ki current logged in user ka id h
    // await newListing.save();
    // console.log(newListing);
    // req.flash("success", "listing done suucesfully");
    // res.redirect("/listings");

}));// require kiya utilse se yaha wrapAsync.js file me jo code likha h usko use kiya and fir wrapsyc function ke sath async function ko wrap kiya taki error handling easy ho jaye
// route.post("/", upload.single("listing[image]"), (req, res) => {// multer middleware ko use kiya h file upload ke liye
//     console.log(req.file);
//     console.log("file uploaded");
//     res.send(req.file);
// });
route.get("/:id/edit",isLoggedIn, isOwner, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate("owner").populate("reviews");
    if (!listing) {
        req.flash("error", "listing  you want not existed");
        return res.redirect("/listings")
    }

    res.render("listings/edit.ejs", { listing });

}));
//update route
route.put("/:id", isLoggedIn, isOwner, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { runValidators: true, new: true });
    console.log(req.body.listing.title);

    req.flash("success", "listing update suucesfully");

    res.redirect(`/listings/${listing._id}`);
}));
//delte route
route.delete("/:id", isLoggedIn, isOwner, wrapAsync(async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    console.log("deleted");
    req.flash("success", "listing deleet suucesfully");

    res.redirect("/listings");
}));



route.use((err, req, res, next) => {
    let { statuscode = 500, message = "somethimg went wrong" } = err;
    res.render("error.ejs", { err })// yaha rneder kiya hai
});// sabko wrap async banaya  and ab error ayega toh uska mesaage client ko dikhega


module.exports = route;



