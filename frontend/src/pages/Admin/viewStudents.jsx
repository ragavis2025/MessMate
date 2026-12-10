
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function ViewStudents() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    const getStudents = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/users/getusers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setStudents(response.data.data);
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to fetch students");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getStudents();
    }, []);

    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-teal-700 mb-6">
                Student Details
            </h2>

            {loading ? (
                <p>Loading students...</p>
            ) : students.length === 0 ? (
                <p className="text-slate-600">No students found.</p>
            ) : (
                <div className="overflow-x-auto bg-white rounded-lg shadow">
                    <table className="w-full border-collapse">
                        <thead className="bg-teal-700 text-white">
                            <tr>
                                <th className="p-3 border">S.No</th>
                                <th className="p-3 border">Name</th>
                                <th className="p-3 border">Email</th>
                                <th className="p-3 border">Roll No</th>
                                <th className="p-3 border">Block</th>
                                <th className="p-3 border">Room No</th>
                                <th className="p-3 border">Year</th>
                                <th className="p-3 border">Phone No</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.map((student, index) => (
                                <tr key={student._id} className="text-center">
                                    <td className="p-3 border">{index + 1}</td>
                                    <td className="p-3 border">{student.name}</td>
                                    <td className="p-3 border">{student.email}</td>
                                    <td className="p-3 border">{student.rollno}</td>
                                    <td className="p-3 border">{student.block}</td>
                                    <td className="p-3 border">{student.roomno}</td>
                                    <td className="p-3 border">{student.year}</td>
                                    <td className="p-3 border">{student.phoneno}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ViewStudents;
