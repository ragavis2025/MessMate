import { useNavigate , Link } from "react-router-dom";
import { useState } from "react";
import API from "../../components/api";
import {jwtDecode} from "jwt-decode";


function Login() {
    const navigate = useNavigate();
    const [logindata,setLoginData]=useState({
        email:"",
        password:""
    });
    function handleChange(e){
        setLoginData({
            ...logindata,
            [e.target.name]:e.target.value
        });
    }
    const handleSubmit = async (e) =>{
        e.preventDefault();
        console.log("Login data:",logindata);
        try{
            const response = await API.post("/api/auth/login", logindata)
            if(response.data.success === true){
                localStorage.setItem("token", response.data.token)
                const decode = jwtDecode(response.data.token)
                console.log(decode)
                if(decode.role === "admin"){
                alert("login success");
                navigate("/admin/dashboard", {state: response.data.user})
            }else{
                alert("login success");
                navigate("/student/dashboard", {state: response.data.user})
            }
        }
        } catch(error){
            console.log(error.response.data);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
          <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
            <h1 className="text-4xl font-bold text-teal-700 text-center mb-2">MessMate Login Page</h1>
            <h2 className="text-xl text-slate-600 text-center mb-4">Welcome Back!</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email" className="block font-semibold text-slate-700 mb-2">Email: </label>
                <input type="email" id="email" name="email" required placeholder="Enter your email" onChange={handleChange} className="w-full border border-slate-300 rounded-xl p-3 mb-4 outline-none focus:border-teal-600"/>
                <label htmlFor="password" className="block font-semibold text-slate-700 mb-2">Password: </label>
                <input type="password" id ="password" name="password" placeholder="Enter your password" onChange={handleChange} className="w-full border border-slate-300 rounded-xl p-3 mb-4 outline-none focus:border-teal-600"/>
                <button type="submit" className="w-full bg-teal-700 text-white font-semibold text-lg p-3 rounded-xl hover:bg-teal-800">Login</button>
                <p className="text-center text-slate-600 mt-6">Don't have an account?<Link to="/register" className="text-teal-700 font-bold ml-2 hover:underline"> Register</Link></p>
                <p className="text-center text-slate-600 mt-4">Are you an Admin?<Link to="/adminLogin" className="text-teal-700 font-bold ml-2 hover:underline">Admin Login</Link></p> 
            </form>
          </div>
        </div>
    );
}

export default Login;