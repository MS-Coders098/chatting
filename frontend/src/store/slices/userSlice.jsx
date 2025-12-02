import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    token: localStorage.getItem('token') || null,
    isLoading: false,
    error: null,
    message: null
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        register: (state, action) => {
            state.token = action.payload
            localStorage.setItem('token', action.payload)
        },
        login: (state, action) => {
            state.token = action.payload;
            localStorage.setItem('token', action.payload);
        },
        logout: (state) => {
            state.token = null
            localStorage.removeItem('token')
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        setMessage: (state, action) => {
            state.message = action.payload
        },
        clearMessage: (state) => {
            state.message = null
        },
        clearError: (state) => {
            state.error = null
        },
    }
})

export const { register, logout, login, setLoading, setError, setMessage, clearMessage, clearError } = userSlice.actions
export default userSlice.reducer
