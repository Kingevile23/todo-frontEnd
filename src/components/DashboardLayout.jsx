import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./navbar.css";
import "./dashboard.css";

function DashboardLayout() {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
}

export default DashboardLayout;