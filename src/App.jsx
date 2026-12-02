
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/login.jsx";
import Register from "./components/register.jsx";
import ToDoList from "./components/ToDoList.jsx";
/*import Profile from "./components/Profile.jsx";*/

import PrivateRoute from "./components/PrivateRoute.jsx";
/*import DashboardLayout from "./components/DashboardLayout.jsx";*/

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Pages publiques */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route element={<PrivateRoute />}>
                <Route path="/todos" element={<ToDoList />} />
                </Route>

                {/* Pages protégées */}
               {/* <Route element={<PrivateRoute />}>
                    <Route element={<DashboardLayout />}>
                        
                    </Route>
                </Route>
                */}

                {/* Redirections */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
