if(process.env.NODE_ENV !== "production"){
   require("dotenv").config();// dotenv require kiya h
}

console.log(process.env.SECRET);// dotenv ke liye









const express=require("express");
const app=express();
const mongoose=require("mongoose")
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");  
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js")
const { listingSchema,reviewSchema} = require("./schema.js");// joi validation schema import kiya h
const Review=require("./models/review.js");/// review model import kiya h
const listingRoutes=require("./routes/listings.js"); // listing routes import kiya h
const reviewRoutes=require("./routes/reviews.js");//review routes import kiya h
const userRoutes=require("./routes/user.js")// user routes import kiya h
const session=require("express-session");// expresssession require
const flash=require("connect-flash")// flash require kiya
const User=require("./models/user.js");// user mofel require
const passport=require("passport");// pasport require
const LocalStrategy=require("passport-local");// local  pasport require
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust"
main().
       then(()=>{
        console.log("connect to Data base")
       })
       .catch((err)=>{
        console.log(err)

       })

async function main(params) {
    await mongoose.connect(MONGO_URL);
    
}
app.set("view engine","ejs");// ejs ke liye
app.set("views", path.join(__dirname, "views"));// ejs ke liye
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate); 
app.use(express.static(path.join(__dirname, "public")));  

const sessionOptions={secret:"mysupersecretstring"
    ,resave:false,saveUninitialized:true,// isko fals emay lar dena
    cookie:{// cokie in rpject use
        expires: Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,

    }
};
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());// iske lioye session jaruri hai yah session ke bad ayega
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    console.log(res.locals.currUser);
    next();
})
app.get("/demouser",async(req,res)=>{// username passport local schema  ne define kar idya tha humne add kiay bus
    let fakeUser=new User({
        email:"ayushdangi89999@gamil.com",
        username:"delta-studnt"
    });
    let registeredUser=await User.register(fakeUser,"helloworld");
    console.log(registeredUser);// hello is our passport 
    res.send(registeredUser);// register use kiya hai pasport assign karne ke liye user ko 
});// browser ne answer ne email, username, salt, hash(heelo passport form) ayega


app.use("/listings",listingRoutes);// yaha pe listing routes ko use kiya h
app.use("/listings/:id/reviews",reviewRoutes);
app.use("/",userRoutes)// yaha pe user routes ko use kiya h

// app.get("/",(req,res)=>{
//     res.send("home.ejs");
// });

app.use((err,req,res,next)=>{
    let {statuscode=500,message="somethimg went wrong"}=err;
    res.render("error.ejs",{err})// yaha rneder kiya hai
});// sabko wrap async banaya  and ab error ayega toh uska mesaage client ko dikhega

const port = 8080;

app.listen(port, () => {
   console.log(`Listening to port ${port}`);
});


