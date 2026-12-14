import { Navigate, Outlet } from "react-router"
import { useSelector } from "react-redux"

export const PublicRoute = () => {
    const loggedIn = useSelector((state) => state.auth.islogged)
    return loggedIn ? <Navigate to='/dahboard' replace /> : <Outlet/>
}