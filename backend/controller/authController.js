const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req, res , next) =>{
    try{
        const { name, email, password, age, block, roomno, rollno, year, phoneno } = req.body
        
        //if(!name || !email || !password || !age || !block || !roomno || !rollno || !year || !phoneno){
        //    return res.status(400).json({
        //    success: false,
        //    message: "All fields are required"
        //    })
        //}

        const existinguser = await User.findOne({email})
        console.log(existinguser)

        if(existinguser){
            return res.status(409).json({
            success: false,
            message: "User already exists!",
            data: email
            })
        }

        const hashedpassword = await bcrypt.hash(password,10)

        const data = new User({
            name,
            email,
            password : hashedpassword,
            age,
            block,
            roomno,
            rollno,
            year,
            phoneno
        })

        await data.save()
        console.log(data)
        res.status(200).json({
            success: true,
            message: "Registration successful!!",
            data: data
        })

    }catch(error){
        if(error.name === "ValidationError"){
            return res.status(409).json({
                success:false,
                message:"Validation Error",
                data: error.message
            })
        }
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"Email already exist error"
            })
        }
        next(error);
    }
}
 
const loginUser = async(req,res,next) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({
                success:false,
                message:"No email Exist"
            });
        }

        const validpassword = await bcrypt.compare(
            password, user.password
        )

        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password is wrong"
            })
        }
        const token = jwt.sign({
            id : user._id,
            role : user.role
        }, process.env.JWT_SECRET,{
            expiresIn :"1d"
        })

        console.log(token)


        res.status(200).json({
            success: true,
            message: "login success",
            token : token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                block: user.block,
                roomno: user.roomno,
                rollno: user.rollno,
                year: user.year,
                phoneno: user.phoneno
            }
        })
    } catch(error){
        next(error);
    }
}

module.exports = {registerUser , loginUser}