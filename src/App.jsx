
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/login.jsx";
import Register from "./components/register.jsx";
import ToDoList from "./components/ToDoList.jsx";
import Profile from "./components/Profile.jsx";
import Dashboard from "./components/Dashboard";
import Calendar from "./components/Calendar";
import Settings from "./components/Settings";
import { ThemeProvider } from "./components/ThemesContexte";


import PrivateRoute from "./components/PrivateRoute.jsx";
import DashboardLayout from "./components/DashboardLayout.jsx";

function App() {
    return (
        <ThemeProvider>
        <BrowserRouter>
            <Routes>

                {/* Pages publiques */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Pages protégées */}
                    <Route element={<DashboardLayout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/todos" element={<ToDoList />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/calendar" element={<Calendar />} />
                        <Route path="/settings" element={<Settings />} />
                    </Route>

                {/* Redirections */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
                

            </Routes>
        </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
