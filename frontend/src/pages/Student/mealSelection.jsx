
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function MealSelection() {
    const [menus, setMenus] = useState([]);
    const [responses, setResponses] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState("");

    const getMealDetails = async () => {
        try {
            const token = localStorage.getItem("token");

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const menuResponse = await API.get(
                "/api/menus/getmenus",
                config
            );

            const responseData = await API.get(
                "/api/meal-responses/my-responses",
                config
            );

            setMenus(menuResponse.data.data);

            const selectedResponses = {};

            responseData.data.data.forEach((item) => {
                if (item.menu) {
                    selectedResponses[item.menu._id] = item.response;
                }
            });

            setResponses(selectedResponses);
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to fetch meal details");
        }
        finally {
            setLoading(false);
        }
    };

    const handleResponse = async (menuId, response) => {
        try {
            const token = localStorage.getItem("token");

            setSaving(menuId);

            const result = await API.post(
                "/api/meal-responses/submit",
                {
                    menuId: menuId,
                    response: response
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setResponses((previous) => ({
                ...previous,
                [menuId]: response
            }));

            alert(result.data.message);
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to save response");
        }
        finally {
            setSaving("");
        }
    };

    useEffect(() => {
        getMealDetails();
    }, []);

    return (
        <div className="max-w-5xl mx-auto">

            <h1 className="text-3xl font-bold text-teal-700 text-center mb-6">
                Lunch Selection
            </h1>

            {loading ? (
                <p className="text-center">Loading...</p>
            ) : menus.length === 0 ? (
                <p className="text-center">No menu available.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {menus.map((menu) => (
                        <div
                            key={menu._id}
                            className="bg-white p-6 rounded-lg shadow border"
                        >

                            <h2 className="text-xl font-bold text-teal-700 mb-3">
                                {menu.day}
                            </h2>

                            <p className="mb-4 text-slate-600">
                                Lunch: {menu.lunch}
                            </p>

                            <h3 className="font-semibold mb-3">
                                Will you attend lunch?
                            </h3>

                            <div className="flex gap-4">

                                <button
                                    onClick={() => handleResponse(menu._id, "Yes")}
                                    disabled={saving === menu._id}
                                    className={`px-6 py-2 rounded font-semibold ${
                                        responses[menu._id] === "Yes"
                                            ? "bg-teal-700 text-white"
                                            : "bg-slate-200 text-slate-700"
                                    }`}
                                >
                                    Yes
                                </button>

                                <button
                                    onClick={() => handleResponse(menu._id, "No")}
                                    disabled={saving === menu._id}
                                    className={`px-6 py-2 rounded font-semibold ${
                                        responses[menu._id] === "No"
                                            ? "bg-teal-700 text-white"
                                            : "bg-slate-200 text-slate-700"
                                    }`}
                                >
                                    No
                                </button>

                            </div>

                            <p className="mt-3 text-sm text-slate-600">
                                {saving === menu._id
                                    ? "Saving..."
                                    : responses[menu._id]
                                        ? `Your response: ${responses[menu._id]}`
                                        : "No response selected yet."}
                            </p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MealSelection;
