
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/login.jsx";
import Register from "./components/register.jsx";
import ToDoList from "./components/ToDoList.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import Profile from "./components/Profile";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route element={<PrivateRoute />}>
                    <Route path="/todos" element={<ToDoList />} />
                </Route>

                <Route element={<PrivateRoute />}>
                    <Route path="/profile" element={<Profile />} />
                </Route>

                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
