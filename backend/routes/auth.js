const express = require('express');
const User = require ('../models/User');
const {generateToken} = require ('../utils/jwt');

const router = express.Router();

//Register User
router.post('/register', async(req, res) =>{
    try{
        const{name, email, password} = req.body;
         //check if user already exist
         const existingUser = await User.findOne({email});
         if(existingUser){
            return res.status(400).json({message:'User already exist'});
        


         }
         const user = new User({ name, email, password });
         await user.save();
         //Genertae tOken
         const token = generateToken(user._id);
         res.status(201).json({
            message: 'User Registeref sucessfully',
            token,
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
         });
    }catch(error){
        res.status(500).json({message: 'Server error', error: error.message});

    }
}); 

//login user
router.post('/login', async (req, res) =>{
    try{
        const{email, password}= req.body;
        //find user
        const user= await User.findOne({email});
        if(!user){
            return res.status(400).json({message:'Invalid credentials'});
        }

        //check password
        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(400).json({message:'Inavlid Credentials'});

        }
        //generate token
        const token = generateToken(user._id);
        

        res.json({
            message: 'login sucessfully',
            token,
            user:{
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    }catch(error){
        res.status(500).json({message:'server error', error: error.message});

    }
});
module.exports = router;                                                                                                                                                                                                                                                                                                                                                                                                                