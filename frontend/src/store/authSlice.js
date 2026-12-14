import  { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
    name: 'auth',
    initialState: {user: null, isLogged: false},
    reducers: {
        login: (state, action) => {
            state.user = action.payload
            state.isLogged = true
        }
    }
})
export const { login } = authSlice.actions
export default authSlice.reducer