const express = require("express");// imp mhai bus
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js")//ye imp hai bus
const passport=require("passport")
const {saveRedirect}=require("../middleware.js");

router.get("/signup", (req, res) => {
    res.render("users/signup.ejs");
});
router.post("/signup", async (req, res) => {
    try {
        console.log(req.body);
        let { username, email, password } = req.body;
        let newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password)
        console.log(registeredUser);
        req.login(registeredUser,(err)=>{// automaticaly login in gayab ab bus logout dikehag 
            if(err){
                return next(err);
            }
            req.flash("success", "user signup successfully");
             res.redirect("/listings");

        })
        
    }
    catch(e){// agr user pehel se hai us password s etioh arror ayega and us error ko hum flash karenege  and wapis signup form pe hi arahenge
        req.flash("error",e.message);
        res.redirect("/signup");
    }
  
});
router.get("/login", async (req, res) => {
     res.render("users/login.ejs");
   
  
});
router.post("/login",saveRedirect,passport.authenticate('local', { failureRedirect: '/login' ,failureFlash:true}),async (req, res) => {
    req.flash("success","Welcome back to wanderlust")
    let redirectUrl=res.locals.redirectUrl;
    
    if(redirectUrl){ 
      return  res.redirect(redirectUrl);

    }
    else{
        res.redirect("/listings");
    }

   
});
 // logout 
 router.get("/logout",(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you logged out succesfully");
        res.redirect("/listings");
    })
 })









module.exports = router;