const express = require('express');
const  config = require('../config');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User')
const JWT_SECRET = config.secret_key
const fetchuser = require('../middllware/fetchuser')



// Route 1 : Create a user useing post "/api/auth/createuser" no login require

router.post('/createuser', [body('name','Enter a valid name more then 3 character').isLength({min:3}),
body('email','enter a valid email address').isEmail(),
body('password','Enter Valid password atleast more then 5 character').isLength({ min: 5 })]
, async (req,res)=>{
  let Success = false
    //if there are error , return bed requests and errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({Success, errors: errors.array() });
    }

    try {
      //check whether the user with this email exist already  
      let user = await User.findOne({email:req.body.email});
      if(user){
         Success = false
          return res.status(400).json({Success,error:'sorry a user with this email is already exist'})
      }
      // create salt and genrate password hash to make password secure
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(req.body.password,salt);
      //create a new user 
      user = await User.create({
          name: req.body.name,
          email: req.body.email,
          password: secPass,
        })

        const data = {
          user:{
            id : user.id
          }
        }
        // genrateing jwtauthtoken 
        const jwtauthtoken = jwt.sign(data,JWT_SECRET);
        Success = true
        res.json({Success,jwtauthtoken});
    } catch (error) {
      console.log("error",error.message);
      res.status(500).send("Internal server error");
    }
     
    
})

// Route 2 : Authenticate  a user useing post "/api/auth/login" no login require
router.post('/login',
    [body('email','enter a valid email address').isEmail(),
    body('password','Password can not be blank').exists()], 
    async (req,res)=>{
     let Success = false

    //if there are error , return bed requests and errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {email,password} = req.body ; 
    try {
      let user = await User.findOne({email});
      if(!user){
        Success = false

        return res.status(400).json({Success,error:'Please login with correct credentials'})
      }
      const passwordCompare = await bcrypt.compare(password,user.password);
      if(!passwordCompare){
        Success = false
        return req.status(400).json({Success,error:"Please login with correct credentials"})
      }
      const data = {
        user:{
          id : user.id
        }
      }
      // genrateing jwtauthtoken 
      const jwtauthtoken = jwt.sign(data,JWT_SECRET);
      Success = true
      res.send({Success , jwtauthtoken})
    } catch (error) {
      console.log("error",error.message);
      res.status(500).send("Internal server error");
    }
  })

// Route 3 : Get logged in user details  post "/api/auth/getuser" : login require
router.post('/getuser',fetchuser, async (req,res)=>{
  try {
    userid = req.user.id;
      const user = await User.findById(userid)
      res.send(user)
  } catch (error) {
        console.log("error",error.message);
        res.status(500).send("Internal server error");
  }
})

module.exports = router