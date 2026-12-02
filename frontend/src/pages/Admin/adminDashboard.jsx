import { useState } from "react";
import { useEffect } from "react";
import API from "../../components/api";

function AdminDashboard() {
        const [userData,setUserdata] = useState([])

    useEffect(()=>{
        const getdata = async()=>{
            try{
                const token = localStorage.getItem("token");
                const response = await API.get("/api/users/getusers",{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                });
                if(response.data.success === true){
                    setUserdata(response.data.data)
                }
                else{
                    console.log(response.data.message)
                }
            }catch(error){
                console.error(error.response)
            }
        }
        getdata()
    },[])

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="bg-white max-w-3xl mx-auto p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-teal-700 text-center mb-3">Welcome, Admin!</h2>
                <p className="text-slate-600 text-center mb-6">Welcome to MessMate Admin Dashboard.</p>
                <hr className="border-t-2 border-teal-600 mb-6" />
                <h3 className="text-xl font-bold text-slate-800 mb-4">Admin Responsibilities</h3>
                <ul className="list-disc pl-6 space-y-3 text-slate-700">
                    <li>Manage Weekly Menu</li>
                    <li>Edit Existing Menu</li>
                    <li>View Student Feedback</li>
                </ul>
                <div className="overflow-x-auto border border-gray-300 rounded-lg mt-6">
                    <p className="text-xl font-bold text-teal-700 text-center mb-3">Student Details</p>
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-white text-black">
                            <tr>
                                <th className="border border-gray-400 p-3">S.No</th>
                                <th className="border border-gray-400 p-3">User ID</th>
                                <th className="border border-gray-400 p-3">Name</th>
                                <th className="border border-gray-400 p-3">Email</th>
                                <th className="border border-gray-400 p-3">Block</th>
                                <th className="border border-gray-400 p-3">Room No</th>
                                <th className="border border-gray-400 p-3">Roll No</th>
                                <th className="border border-gray-400 p-3">Year</th>
                                <th className="border border-gray-400 p-3">Phone No</th>
                            </tr>
                        </thead>

                        <tbody>
                            {userData.map((user,index)=>(
                            <tr key={user._id} className="border-b hover:bg-teal-50">
                                <td className="border border-gray-400 p-3">{index+1}</td>
                                <td className="border border-gray-400 p-3">{user._id}</td>
                                <td className="border border-gray-400 p-3">{user.name}</td>
                                <td className="border border-gray-400 p-3">{user.email}</td>
                                <td className="border border-gray-400 p-3">{user.block}</td>
                                <td className="border border-gray-400 p-3">{user.roomno}</td>
                                <td className="border border-gray-400 p-3">{user.rollno}</td>
                                <td className="border border-gray-400 p-3">{user.year}</td>
                                <td className="border border-gray-400 p-3">{user.phoneno}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
                  
            </div>
        </div>
    );
}

export default AdminDashboard;
