
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function Menu() {
    const [menus, setMenus] = useState([]);
    const [loading, setLoading] = useState(true);

    const getMenuDetails = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/menus/getmenus", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setMenus(response.data.data);
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to fetch menu");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMenuDetails();
    }, []);

    return (
        <div className="max-w-5xl mx-auto">

            <h1 className="text-3xl font-bold text-teal-700 text-center mb-6">
                MessMate Weekly Menu Details
            </h1>

            {loading ? (
                <p className="text-center">Loading menu...</p>
            ) : menus.length === 0 ? (
                <p className="text-center">No menu available.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {menus.map((menu) => (
                        <div
                            key={menu._id}
                            className="bg-white p-6 rounded-lg shadow border"
                        >
                            <h2 className="text-xl font-bold text-teal-700 mb-4">
                                {menu.day}
                            </h2>

                            <div className="space-y-4">

                                <div>
                                    <h3 className="font-semibold">Breakfast</h3>
                                    <p className="text-slate-600">
                                        {menu.breakfast}
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold">Lunch</h3>
                                    <p className="text-slate-600">
                                        {menu.lunch}
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold">Dinner</h3>
                                    <p className="text-slate-600">
                                        {menu.dinner}
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Menu;
