const express = require("express");
const router = express.Router();
const { SignupPost, loginPost, logout, getMe } = require("../controllers/authController");


const isGuest = (req,res,next) =>{
    if(!req.isAuthenticated()){
      return next();
    }
    res.status(401).json({message:"Already Authenticated"});
}
router.get("/me",getMe);

router.post("/signup",isGuest,SignupPost);
router.post("/login",isGuest,loginPost);
router.post("/logout", logout);

module.exports = router;
    