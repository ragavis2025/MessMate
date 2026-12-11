
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")

dotenv.config()
connectDB()
const allowedorigins = ["http://localhost:5173","https://mess-mate-lilac.vercel.app"]

const corsOptions = {
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by cors"))
        }
    },
    METHOD:["GET","PUT","POST","PATCH","DELETE"],
    allowedHeader : ["content-type","authorization"]
}

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const menuRoutes = require("./routes/menuRoutes")
const mealResponseRoutes = require("./routes/mealResponseRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratemiddleware")

const app = express()
app.use(cors(corsOptions))
app.use(express.json())
app.use(limiter)
app.use("/api/users",limiter, userRoutes);
app.use("/api/auth",limiter, authRoutes);
app.use("/api/menus", menuRoutes)
app.use("/api/meal-responses", mealResponseRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use(errormiddleware)

app.listen(5000,()=>{
    console.log("Server is running on port 5000!!!")
    console.log("success")
})
