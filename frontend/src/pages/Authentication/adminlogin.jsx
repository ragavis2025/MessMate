
import { useNavigate } from "react-router-dom";
import { useState } from "react";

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

    function handleSubmit(e) {
        e.preventDefault();

        const adminEmail = "admin@messmate.com";
        const adminPassword = "admin123";

        if (logindata.email === adminEmail && logindata.password === adminPassword) {
            alert("Admin Login Successful");
            navigate("/admin/dashboard");
        }
        else {
            alert("Invalid Admin Credentials");
        }
    }

    return (
        <div >
          <div>
            <h1 >MessMate Admin</h1>
            <p>Admin Login</p>
            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input type="email" name="email" required placeholder="Enter Admin Email" onChange={handleChange}/>
                <label>Password</label>
                <input type="password" name="password" required placeholder="Enter Admin Password" onChange={handleChange}/>
                <button type="submit">Admin Login</button>
            </form>
          </div>
        </div>
    );
}

export default AdminLogin;
