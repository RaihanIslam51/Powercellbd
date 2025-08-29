import { createBrowserRouter } from "react-router";
import Layout from "../Root/Layout";
import Home from "../Pages/Home/Home";


export const router = createBrowserRouter([
  {
    path: "/",
    Component:Layout,
    children: [
        {path:"/", index:true, Component:Home},
    ]

  },
]);