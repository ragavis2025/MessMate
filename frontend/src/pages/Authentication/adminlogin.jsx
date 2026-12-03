import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../../components/api";
import {jwtDecode} from "jwt-decode";

function AdminLogin() {
    const navigate = useNavigate();

    const [logindata, setLoginData] = useState({
        email: "",
        password: ""
    });

    function handleChange(e) {
        setLoginData({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();
        const response = await API.post("/api/auth/login",logindata);
        console.log("Login Response:", response.data);
        if (response.data.success === true) {
            localStorage.setItem("token",response.data.token)
            const decode = jwtDecode(response.data.token)
            if(decode.role === "admin"){
            alert("Admin Login Successful");
            navigate("/admin/dashboard",{state:response.data.user});
            }
        }
        else {
            alert("Invalid Admin Credentials");
        }
    }

    return (
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
          <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
            <h1 className="text-3xl font-bold text-teal-700 text-center mb-2">MessMate Admin</h1>
            <p className="text-xl text-slate-600 text-center mb-6">Admin Login</p>
            <hr className="border-t-2 border-teal-600 mb-6" />
            <form onSubmit={handleSubmit}>
                <label className="block font-semibold text-slate-700 mb-1">Email</label>
                <input type="email" name="email" required placeholder="Enter Admin Email" onChange={handleChange} className="w-full border border-slate-300 rounded-xl p-3 mb-5 outline-none focus:border-teal-600"/>
                <label className="block font-semibold text-slate-700 mb-1">Password</label>
                <input type="password" name="password" required placeholder="Enter Admin Password" onChange={handleChange} className="w-full border border-slate-300 rounded-xl p-3 mb-5 outline-none focus:border-teal-600"/>
                <button type="submit" className="w-full bg-teal-700 text-white font-semibold text-lg p-3 rounded-xl hover:bg-teal-800">Admin Login</button>
            </form>
          </div>
        </div>
    );
}

export default AdminLogin;
