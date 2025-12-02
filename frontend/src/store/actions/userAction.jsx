export { clearMessage, clearError } from '../slices/userSlice';
import { register, logout, login, setLoading, setError, setMessage } from "../slices/userSlice";
import axios from "../../utilities/axios";

export const registerUser = (formData) => async (dispatch) => {
    dispatch(setLoading(true))
    try {
        const response = await axios.post("/api/user/register", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
        dispatch(setLoading(false))
        dispatch(setMessage(response.data.message))
        dispatch(register(response.data.token))
    } catch (error) {
        dispatch(setLoading(false))
        dispatch(setError(error.response.data.message))
    }
}

export const loginUser = (formData) => async (dispatch) => {
    dispatch(setLoading(true))
    try {
        const response = await axios.post("/api/user/login", formData, {
            headers: {
                "Content-Type": "application/json"
            }
        })
        dispatch(setLoading(false))
        dispatch(setMessage(response.data.message))
        dispatch(login(response.data.token))
    } catch (error) {
        dispatch(setLoading(false))
        dispatch(setError(error.response.data.message))
    }
}

export const logoutUser = () => async (dispatch) => {
    dispatch(setLoading(true))
    try {
        const response = await axios.get("/api/user/logout")
        dispatch(setLoading(false))
        dispatch(setMessage(response.data.message))
        dispatch(logout())
    } catch (error) {
        dispatch(setLoading(false))
        dispatch(setError(error.response.data.message))
    }
}