import { createBrowserRouter } from "react-router-dom"
import { Signup } from "./pages/SignUp"
import { Login } from "./pages/Login"
import { Home } from "./pages/Home"
import { RouterProvider } from "react-router-dom"
import { useContext } from "react"
import { dataContext } from "./contex/UserContex"

export const App = () => {
  const { newdata } = useContext(dataContext)
  console.log(newdata)
  const router = createBrowserRouter([
    {
      path: "/",
      element: newdata ? <Home /> : <Login />
    },
    {
      path: "/signup",
      element: <Signup />
    },
    {
      path: "/login",
      element: <Login />
    }
  ])
  
  return (
    <RouterProvider router={router} />
  )
}