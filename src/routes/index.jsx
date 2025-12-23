import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home.jsx";
import NavBar from "../components/nav.jsx";
import Favoriler from "../pages/Favoriler.jsx";
import Sepet from "../pages/Sepet.jsx";
import UrunDetay from "../pages/UrunDetay.jsx";

const routes = createBrowserRouter([
    {
        element: <NavBar/>,

        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path:"/favoriler",
                element: <Favoriler/>,
            },
            {
                path:"/sepet",
                element: <Sepet/>,
            },
            {
                path:"/urun/:slug",
                element: <UrunDetay/>,
            }

        ],
    },

]);

export default routes;
