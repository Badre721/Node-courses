
const User=require('../models/User');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

// register controller
const registerUser=async(req,res)=>{
    try{
        //extract user information from user request body
        const{username,email,password,role}=req.body;

        //check if the user is already exists in our database
        const checkExisingUser= await User.findOne({$or :[{username},{email}]});
        if(checkExisingUser){
            return res.status(400).json({
                success: false,
                message:'User is already exists either with same username or same email.Please try with diffrent username or email',
            })
        }

        //has user password
        const salt=await bcrypt.genSalt(10);
        const hashedPasword =await bcrypt.hash(password,salt)
        //create a new user and save in your database 
        const newlyCreatedUser= new User({
            username,
            email,
            password:hashedPasword,
            role: role || 'user'
        })
        await newlyCreatedUser.save();
        if(newlyCreatedUser){
            res.status(201).json({
                success:true,
                message:'User registered sccessfully!'
            })
        }else{
            res.status(404).json({
                success:true,
                message:'Unable to register User! Please try again'
            })
        }

    }catch(e){
        console.log(e);
        res.status(500).json({
            sucess:faslse,
            message:'Some error occured! Please try again'
        })
        
    }
}

//login controller
const loginUser=async(req,res)=>{
    try{
        const{username,password,}=req.body;

        //find if the current user exist in the database or not
        const user=await User.findOne({username});
        if(!user){
            return res.status(400).json({
                success:false,
                message:'Invalid username! Please try again.',
            });
        }

        //if the password is correct or not
        const isPasswordMatch=await bcrypt.compare(password,user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:'Invalid password! Please try again.',
            });
        }

        //create user token
        const accessToken=jwt.sign({
            userId: user._id,
            username: user.username,
            role:user.role
        },process.env.JWT_SECRET_KEY,{
            expiresIn:'15m'
        })
        res.status(200).json({
            sucess:true,
            message:'logged in sucessfull',
            accessToken:accessToken
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            sucess:faslse,
            message:'Some error occured! Please try again'
        })
        
    }
}

//Change password
const changePassword=async(req,res)=>{
    try{
        const userId=req.userInfo.userId;
        //extract old and new password
        const{oldPassword,newPassword}=req.body;

        //find current logged in user
        const user=await User.findById(userId)
        if(!user){
            return res.status(400).json({
                success:false,
                message:'User not found'
            })
        }
        //check if the old password is correct
        const isPasswordMatch=await bcrypt.compare(oldPassword,user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:'some error occured! Please try again'
            })
        }

        //hash the new password here
        const salt=await bcrypt.genSalt(10);
        const newHashedPassword= await bcrypt.hash(newPassword,salt)

        //update user password
        user.password=newHashedPassword;
        await user.save();

        res.status(200).json({
            success:true,
            message:'Password chaged successfully'
        })


    }catch(e){
        console.log(e);
        res.status(500).json({
            sucess:faslse,
            message:'Some error occured! Please try again'
        })    
    }
}

module.exports={registerUser,loginUser,changePassword};