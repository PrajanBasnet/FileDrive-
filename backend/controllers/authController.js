const passport = require('passport');
const { prisma } = require('../lib/prisma.js');
const bcrypt = require("bcrypt");

const SignupPost = async (req, res) => {
  const salt = 10;
  try {
    const { name, password } = req.body;
    const hashPassword = await bcrypt.hash(password,salt);
    const user = await prisma.user.create({
      data:{
        name:name,
        password:hashPassword
      }
    });
    res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const loginPost = async (req, res) => {
  try {
    const { name, password } = req.body;

    const user = await prisma.user.findFirst({
       where:{ name}
    });

    if(!user){
        return res.status(401).json({message:"No user found"});
    }
    const match = await  bcrypt.compare(password,user.password);
    if(!match){
        return res.status(401).json({message:"Invalid Credintails"});
    }

    req.login(user,(err)=>{
      if(err){
        return res.status(500).json({ error: err.message });
      }
      res.status(200).json({message:"Succesfully Logged In"});
    })

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const logout = (req, res) => {
  req.logout((err)=>{
    if(err){
      return res.status(500).json({error:err.message});
    }
    res.status(200).json({message:"succesfully created"});
  });
};

const getMe = (req,res) =>{
  if(!req.isAuthenticated()){
    return res.status(401).json({ message:"Not Authenticated"});
  }
  res.status(200).json({user:req.user});
}

module.exports = { SignupPost, loginPost, logout,getMe };
