import { createBrowserRouter } from "react-router";
import Root from "./Layout/Root";
import Home from "./Components/Home";
import AddCoffee from "./Components/AddCoffee";
import CoffeeDetails from "./Components/CoffeeDetails";
import UpdateCoffee from "./Components/UpdateCoffee";
import ErrorPage from "./Components/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement:<ErrorPage/>,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "/add",
        Component: AddCoffee
      },
      {
        path:'/details/:id',
        loader:({params})=>fetch(`http://localhost:3000/coffees/${params.id}`),
        element:<CoffeeDetails/>
      },
      {
        path:'/update/:id',
        loader:({params})=>fetch(`http://localhost:3000/coffees/${params.id}`),
        element:<UpdateCoffee/>
      },
    ]
  },

]);