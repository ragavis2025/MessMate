
const User = require("../models/user")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age, block, roomno, rollno, year, phoneno } = req.body

        const data = new User({
            name,
            email,
            password,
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
            message: "Registration successful",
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

module.exports = { registerUser }
