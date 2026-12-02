import "./dashboard.css"
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./navbar";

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