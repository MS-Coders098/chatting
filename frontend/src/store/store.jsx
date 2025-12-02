import { configureStore } from '@reduxjs/toolkit'
import userSlice from './slices/userSlice'
import messageSlice from './slices/messageSlice'

export const store = configureStore({
    reducer: {
        userSlice: userSlice,
        messageSlice: messageSlice
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
})
