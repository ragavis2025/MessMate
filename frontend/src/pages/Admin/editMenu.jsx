
import { useEffect, useState } from "react";
import API from "../../components/api";

function EditMenu() {
    const [menus, setMenus] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({
        day: "",
        breakfast: "",
        lunch: "",
        dinner: ""
    });
    const [loading, setLoading] = useState(true);

    // GET ALL MENUS
    const getMenus = async () => {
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
            alert(error.response?.data?.message || "Unable to fetch menus");
        }
        finally {
            setLoading(false);
        }
    };

    // OPEN UPDATE FORM
    const handleEdit = (menu) => {
        setEditId(menu._id);

        setEditData({
            day: menu.day,
            breakfast: menu.breakfast,
            lunch: menu.lunch,
            dinner: menu.dinner
        });
    };

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE MENU
    const handleUpdate = async (id) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                `/api/menus/${id}`,
                editData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setEditId(null);
            getMenus();
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to update menu");
        }
    };

    // DELETE MENU
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this menu?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await API.delete(
                `/api/menus/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setMenus(menus.filter((menu) => menu._id !== id));
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to delete menu");
        }
    };

    useEffect(() => {
        getMenus();
    }, []);

    return (
        <div className="max-w-5xl mx-auto">

            <h1 className="text-3xl font-bold text-teal-700 text-center mb-6">
                Manage Weekly Menu
            </h1>

            {loading ? (
                <p className="text-center">Loading menus...</p>
            ) : menus.length === 0 ? (
                <p className="text-center text-slate-600">
                    No menus available.
                </p>
            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {menus.map((menu) => (

                        <div
                            key={menu._id}
                            className="bg-white p-6 rounded-lg shadow border border-slate-200"
                        >

                            {editId === menu._id ? (

                                // EDIT MENU FORM

                                <div>

                                    <h2 className="text-xl font-bold text-teal-700 mb-4">
                                        Update Menu
                                    </h2>

                                    <label className="block font-semibold mb-1">
                                        Day
                                    </label>

                                    <input
                                        type="text"
                                        name="day"
                                        value={editData.day}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-2 mb-3"
                                    />

                                    <label className="block font-semibold mb-1">
                                        Breakfast
                                    </label>

                                    <input
                                        type="text"
                                        name="breakfast"
                                        value={editData.breakfast}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-2 mb-3"
                                    />

                                    <label className="block font-semibold mb-1">
                                        Lunch
                                    </label>

                                    <input
                                        type="text"
                                        name="lunch"
                                        value={editData.lunch}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-2 mb-3"
                                    />

                                    <label className="block font-semibold mb-1">
                                        Dinner
                                    </label>

                                    <input
                                        type="text"
                                        name="dinner"
                                        value={editData.dinner}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-2 mb-4"
                                    />

                                    <div className="flex gap-3">

                                        <button
                                            onClick={() => handleUpdate(menu._id)}
                                            className="bg-teal-700 text-white px-5 py-2 rounded-lg hover:bg-teal-800"
                                        >
                                            Save Changes
                                        </button>

                                        <button
                                            onClick={() => setEditId(null)}
                                            className="bg-slate-300 text-slate-700 px-5 py-2 rounded-lg hover:bg-slate-400"
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                </div>

                            ) : (

                                // DISPLAY MENU DETAILS

                                <div>

                                    <h2 className="text-xl font-bold text-teal-700 mb-4">
                                        {menu.day}
                                    </h2>

                                    <div className="space-y-3">

                                        <div>
                                            <h3 className="font-semibold text-slate-700">
                                                Breakfast
                                            </h3>
                                            <p className="text-slate-600">
                                                {menu.breakfast}
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-slate-700">
                                                Lunch
                                            </h3>
                                            <p className="text-slate-600">
                                                {menu.lunch}
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-slate-700">
                                                Dinner
                                            </h3>
                                            <p className="text-slate-600">
                                                {menu.dinner}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="flex gap-3 mt-5 border-t pt-4">

                                        <button
                                            onClick={() => handleEdit(menu)}
                                            className="bg-teal-700 text-white px-5 py-2 rounded-lg hover:bg-teal-800"
                                        >
                                            Update Menu
                                        </button>

                                        <button
                                            onClick={() => handleDelete(menu._id)}
                                            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
                                        >
                                            Delete Menu
                                        </button>

                                    </div>

                                </div>

                            )}

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default EditMenu;
