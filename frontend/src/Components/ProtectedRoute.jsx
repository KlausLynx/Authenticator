import { Navigate, Outlet } from "react-router"
import { useSelector } from "react-redux"

export const ProtectedRoute = () => {
    const loggedIn = useSelector((state) => state.auth.islogged)
    return loggedIn ? <Outlet/> : <Navigate to='/login' replace /> 
}