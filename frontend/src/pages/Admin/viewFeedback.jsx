import React, { useEffect, useState } from "react";
import API from "../../components/api";

function ViewFeedback() {

    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    const getFeedbacks = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/feedback/getfeedbacks",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setFeedbacks(response.data.data || []);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to fetch feedbacks");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getFeedbacks();
    }, []);

    return (
        <div className="max-w-6xl mx-auto">

            <h1 className="text-3xl font-bold text-teal-700 text-center mb-6">
                Student Feedbacks
            </h1>

            {loading ? (
                <p className="text-center">Loading...</p>
            ) : feedbacks.length === 0 ? (
                <p className="text-center text-slate-600">
                    No feedbacks available.
                </p>
            ) : (

                <div className="bg-white rounded-lg shadow border overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-teal-700 text-white">
                            <tr>
                                <th className="p-3">S.No</th>
                                <th className="p-3">Student Name</th>
                                <th className="p-3">Roll No</th>
                                <th className="p-3">Meal</th>
                                <th className="p-3">Rating</th>
                                <th className="p-3">Comments</th>
                            </tr>
                        </thead>

                        <tbody>
                            {feedbacks.map((feedback, index) => (
                                <tr key={feedback._id} className="border-b">

                                    <td className="p-3">{index + 1}</td>

                                    <td className="p-3">
                                        {feedback.student?.name || "Unknown"}
                                    </td>

                                    <td className="p-3">
                                        {feedback.student?.rollno || "N/A"}
                                    </td>

                                    <td className="p-3">
                                        {feedback.meal}
                                    </td>

                                    <td className="p-3">
                                        {feedback.rating}/5
                                    </td>

                                    <td className="p-3">
                                        {feedback.comments}
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default ViewFeedback;