import React, { useEffect, useState } from "react";
import { useSnackbar } from "notistack";
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { clearError, clearMessage, registerUser, loginUser } from "../store/actions/userAction";

const Form = () => {
    const { error, isLoading, message, token } = useSelector((state) => state.userSlice);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation()
    const [formMode, setFormMode] = useState("register");
    const { enqueueSnackbar } = useSnackbar();
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        profilePic: null,
    });

    useEffect(() => {
        if (token) {
            navigate("/home");
        }
        return () => {
            dispatch(clearMessage());
        };
    }, [token])

    useEffect(() => {
        if (location.state?.error) {
            enqueueSnackbar(location.state?.error, { variant: "error" });
        }
        return () => {
            if (location.state) {
                delete location.state.error;
            }
        };
    }, [location]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, profilePic: file });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.email || !formData.password) {
            enqueueSnackbar("Email and password are required", { variant: "error" });
            return;
        }

        if (formMode === "register") {
            for (const key in formData) {
                if (key !== "lastname" && !formData[key]) {
                    enqueueSnackbar(`Please fill the ${key} field`, { variant: "error" });
                    return;
                }
            }

            if (formData.password.length < 6) {
                enqueueSnackbar("Password must be at least 6 characters", { variant: "error" });
                return;
            }
        }

        // Prepare submission data
        const submissionData = new FormData();
        for (const item in formData) {
            if (formMode === "login" && (item === "firstname" || item === "lastname" || item === "profilePic")) {
                continue;
            }
            submissionData.append(item, formData[item]);
        }

        try {
            // Dispatch the correct action based on form mode
            if (formMode === "register") {
                await dispatch(registerUser(submissionData));
            } else {
                await dispatch(loginUser(submissionData));
            }

        } catch (err) {
            console.error("An unexpected error occurred:", err);
            enqueueSnackbar("An unexpected error occurred. Please try again.", { variant: "error" });
        }

        // Reset form
        setFormData({
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            profilePic: null,
        });
    };

    useEffect(() => {
        (token)

        if (error) {
            enqueueSnackbar(error, { variant: "error" });
        }
        else if (message) {
            enqueueSnackbar(message, { variant: "success" });
            navigate("/home");
        }

        return () => {
            clearError();
            clearMessage();
        }
    }, [error, message]);

    return (
        <div className="p-6 w-full max-w-lg mx-auto">
            {/* Toggle buttons */}
            <div className="flex justify-center space-x-4 mb-6">
                <button
                    onClick={() => setFormMode("register")}
                    className={`px-4 py-2 rounded ${formMode === "register" ? "bg-blue-500 text-white" : "bg-gray-200"
                        }`}
                >
                    Register
                </button>
                <button
                    onClick={() => setFormMode("login")}
                    className={`px-4 py-2 rounded ${formMode === "login" ? "bg-blue-500 text-white" : "bg-gray-200"
                        }`}
                >
                    Login
                </button>
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="p-6 rounded-lg shadow-lg bg-white/20 backdrop-blur-lg border border-white/30 space-y-4"
            >
                <h2 className="text-2xl font-bold text-gray-100">
                    {formMode === "register" ? "Create Your Profile" : "Login to Your Account"}
                </h2>

                {formMode === "register" && (
                    <>
                        <div>
                            <label className="block text-gray-300 mb-1">First Name</label>
                            <input
                                type="text"
                                name="firstname"
                                value={formData.firstname}
                                onChange={handleInputChange}
                                placeholder="Enter your first name"
                                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-300 mb-1">Last Name (optional)</label>
                            <input
                                type="text"
                                name="lastname"
                                value={formData.lastname}
                                onChange={handleInputChange}
                                placeholder="Enter your last name"
                                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-300 mb-1">Profile Picture</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="block w-full text-gray-300 border rounded-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </>
                )}

                <div>
                    <label className="block text-gray-300 mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-300 mb-1">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Enter your password"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    className={`w-full ${isLoading ? "opacity-50 cursor-not-allowed" : ""} bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                >
                    {formMode === "register" ? "Register" : "Login"}
                </button>
            </form>
        </div>
    );
};

export default Form;
