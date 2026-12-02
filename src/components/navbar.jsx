/*
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">

            <div className="navbar-logo">
                <Link to="/todos">My Todo</Link>
            </div>

            <div className="navbar-links">
                <Link to="/todos">Mes tâches</Link>

                <button onClick={handleLogout}>
                    Déconnexion
                </button>
            </div>

        </nav>
    );
}

export default Navbar;
*/



import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <aside className="navbar">

            <div className="navbar-logo">
                <Link to="/todos">
                    <span className="logo-icon">O</span>
                    <span>OLYU</span>
                </Link>

                <p>Organise. Planifie. Réussis.</p>
            </div>

            <div className="navbar-section">
                <p className="navbar-title">WORKSPACE</p>

                <nav className="navbar-links">

                    <Link
                        to="/todos"
                        className={
                            location.pathname === "/todos"
                                ? "active"
                                : ""
                        }
                    >
                        <span>▦</span> Mes tâches
                    </Link>

                    <Link
                        to="/profile"
                        className={
                            location.pathname === "/profile"
                                ? "active"
                                : ""
                        }
                    >
                        <span>♙</span> Mon profil
                    </Link>

                </nav>
            </div>

            <div className="navbar-bottom">
                <button onClick={handleLogout}>
                    <span>↪</span> Déconnexion
                </button>
            </div>

            <div className="navbar-footer">
                <span className="status-dot"></span>
                OLYU Workspace
            </div>

        </aside>
    );
}

export default Navbar;
