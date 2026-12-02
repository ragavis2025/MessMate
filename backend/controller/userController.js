const User = require("../models/user")
const bcrypt = require("bcrypt")

const registerUser = async(req, res) =>{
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
            phoneno,
            role: "student"
        })

        await data.save()
        console.log(data)
        res.status(200).json({
            success: true,
            message: "Registration successful!!",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        })
    }
}
 
const loginUser = async(req,res) => {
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

        res.status(200).json({
            success: true,
            message: "login success",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                block: user.block,
                roomno: user.roomno,
                rollno: user.rollno,
                year: user.year,
                phoneno: user.phoneno,
                role: user.role
            }
        })
    } catch(error){
        res.status(500).json({
            success:false,
            message: error
        })
    }
}
const getusers = async(req,res)=>{
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message: "data fetched",
            data : users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message : "Data not fetched"
        })
    }
}

module.exports = { registerUser, loginUser , getusers}
