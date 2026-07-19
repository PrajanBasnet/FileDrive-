const express = require("express");
const router = express.Router();
const { dashboard,addFolder} = require("../controllers/dashboardController.js");

const isAuthenticated = (req,res,next) =>{
    if(req.isAuthenticated()) return next();
    res.status(401).json({message:"Not authenticated"});
}

router.get('/dashboard',isAuthenticated,dashboard);
router.post('/dashboard',isAuthenticated,addFolder);


module.exports = router;