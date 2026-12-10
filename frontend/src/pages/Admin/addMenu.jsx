
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { addMenuSchema } from "../../components/FormSchema/addMenuSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../../components/api";
import { useState } from "react";

function AddMenu() {

    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(addMenuSchema)
    });

    const onSubmit1 = async (data) => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/menus/addmenu",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            navigate("/admin/dashboard");

        }
        catch (error) {
            console.log(error);

            setMessage(
                error.response?.data?.message ||
                "Menu could not be added"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

            <div className="bg-white w-full max-w-xl p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-teal-700 text-center mb-2">
                    Add Weekly Menu
                </h1>

                <p className="text-slate-500 text-center mb-6">
                    Enter the meals for the selected day
                </p>

                <div className="border-t-2 border-teal-600 mb-6"></div>

                {message && (
                    <p className="text-red-500 text-center mb-4">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit(onSubmit1)}>

                    <label className="block font-semibold text-slate-700 mb-1">
                        Enter Day
                    </label>

                    <select
                        {...register("day")}
                        className="w-full border border-slate-300 rounded-xl p-3 mb-1 outline-none focus:border-teal-600"
                    >
                        <option value="">Select Day</option>
                        <option value="Monday">Monday</option>
                        <option value="Tuesday">Tuesday</option>
                        <option value="Wednesday">Wednesday</option>
                        <option value="Thursday">Thursday</option>
                        <option value="Friday">Friday</option>
                        <option value="Saturday">Saturday</option>
                        <option value="Sunday">Sunday</option>
                    </select>

                    <p className="text-red-500 text-sm mb-4">
                        {errors.day?.message}
                    </p>


                    <label className="block font-semibold text-slate-700 mb-1">
                        Breakfast
                    </label>

                    <input
                        type="text"
                        placeholder="Enter Breakfast"
                        {...register("breakfast")}
                        className="w-full border border-slate-300 rounded-xl p-3 mb-1 outline-none focus:border-teal-600"
                    />

                    <p className="text-red-500 text-sm mb-4">
                        {errors.breakfast?.message}
                    </p>


                    <label className="block font-semibold text-slate-700 mb-1">
                        Lunch
                    </label>

                    <input
                        type="text"
                        placeholder="Enter Lunch"
                        {...register("lunch")}
                        className="w-full border border-slate-300 rounded-xl p-3 mb-1 outline-none focus:border-teal-600"
                    />

                    <p className="text-red-500 text-sm mb-4">
                        {errors.lunch?.message}
                    </p>


                    <label className="block font-semibold text-slate-700 mb-1">
                        Dinner
                    </label>

                    <input
                        type="text"
                        placeholder="Enter Dinner"
                        {...register("dinner")}
                        className="w-full border border-slate-300 rounded-xl p-3 mb-1 outline-none focus:border-teal-600"
                    />

                    <p className="text-red-500 text-sm mb-4">
                        {errors.dinner?.message}
                    </p>


                    <button
                        type="submit"
                        className="w-full bg-teal-700 text-white font-semibold text-lg p-3 rounded-xl mt-2 hover:bg-teal-800"
                    >
                        Add Menu
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddMenu;
