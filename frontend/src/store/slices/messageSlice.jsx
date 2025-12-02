import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    messages: [],
    isLoading: false,
    error: null,
};

const messageSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        setMessages: (state, action) => {
            state.messages = action.payload;
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
        clearState: (state) => {
            state.error = null;
            state.isLoading = false;
        },
    },
});

export const { setMessages, setLoading, setError, clearState } = messageSlice.actions;
export default messageSlice.reducer;
