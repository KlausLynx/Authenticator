import { createBrowserRouter } from 'react-router'
import { LoginForm, SignUpForm, Dashboard, NotFound } from '../Pages';
import { PublicRoute } from '../Components/PublicRoute'
import { ProtectedRoute } from '../Components/ProtectedRoute'

const Router = createBrowserRouter([
    {
        element: <ProtectedRoute/>,
        children: [
            {
                path: "/",
                element: <Dashboard/>
            }
        ]
    },

    {
        element: <PublicRoute/>,
        children: [
            {
                path: "/login",
                element: <LoginForm/>
            },
            {
                path: "/signup",
                element: <SignUpForm/>
            }
        ]
    },

    {
        path: "*",
        element: <NotFound/>
    }
]);

export default Router