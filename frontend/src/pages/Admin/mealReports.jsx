
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function MealReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    const getReports = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/meal-responses/reports", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setReports(response.data.data);
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to fetch meal reports");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getReports();
    }, []);

    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-teal-700 mb-6">
                Meal Reports
            </h2>

            {loading ? (
                <p>Loading reports...</p>
            ) : reports.length === 0 ? (
                <p>No menus available.</p>
            ) : (
                <div className="overflow-x-auto bg-white rounded-lg shadow">
                    <table className="w-full border-collapse">
                        <thead className="bg-teal-700 text-white">
                            <tr>
                                <th className="p-3 border">Day</th>
                                <th className="p-3 border">Lunch</th>
                                <th className="p-3 border">Yes</th>
                                <th className="p-3 border">No</th>
                                <th className="p-3 border">Total Responses</th>
                            </tr>
                        </thead>

                        <tbody>
                            {reports.map((report) => (
                                <tr key={report.menuId} className="text-center">
                                    <td className="p-3 border">{report.day}</td>
                                    <td className="p-3 border">{report.lunch}</td>
                                    <td className="p-3 border">{report.yesCount}</td>
                                    <td className="p-3 border">{report.noCount}</td>
                                    <td className="p-3 border font-semibold">
                                        {report.totalResponses}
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

export default MealReports;
