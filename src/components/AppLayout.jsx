import { Outlet } from "react-router-dom";
import Header from './Header'
import Navbar from './Navbar'
import { StrictMode } from "react";

const AppLayout = () => {
    return (
        <>
                <Header />
                <Navbar />
                <Outlet />
        </>
    )
}

export default AppLayout;