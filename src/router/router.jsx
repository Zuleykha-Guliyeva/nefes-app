import { createBrowserRouter } from 'react-router'
import HomeComponent from "../pages/home/home.component.jsx";
import AboutComponent from "../pages/about/about.component.jsx";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeComponent />,
    },
    {
        path: '/about',
        element: <AboutComponent />,
    },

])