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

    const isActive = (path) => {
        return location.pathname === path ? "active" : "";
    };

    return (
        <aside className="navbar">

            {/* LOGO */}
            <div className="navbar-logo">
                <Link to="/todos" className="logo-link">
                    <span className="logo-icon">O</span>

                    <div className="logo-text">
                        <span className="logo-name">OLYU</span>
                        <span className="logo-subtitle">
                            Organise. Planifie. Réussis.
                        </span>
                    </div>
                </Link>
            </div>

            {/* NAVIGATION */}
            <div className="navbar-section">

                <p className="navbar-title">
                    WORKSPACE
                </p>
                <Link
                    to="/dashboard"
                    className={`dashboard-icon ${isActive("/dashboard")}`}
                    title="Dashboard"
                >
                    <span className="nav-icon">▦</span>
                </Link>
                

                <nav className="navbar-links">
                    <Link
                        to="/dashboard"
                        className={isActive("/dashboard")}
                    >
                        <span className="nav-icon">▦</span>
                        <span>Tableau de bord</span>
                    </Link>

                    <Link to="/calendar" className={isActive("/calendar")}>
                        <span className="nav-icon">▣</span>
                        <span>Calendrier</span>
                    </Link>

                    <Link
                        to="/todos"
                        className={isActive("/todos")}
                    >
                        <span className="nav-icon">▦</span>
                        <span>Mes tâches</span>
                    </Link>

                    <Link
                        to="/profile"
                        className={isActive("/profile")}
                    >
                        <span className="nav-icon">♙</span>
                        <span>Mon profil</span>
                    </Link>

                </nav>
            </div>

            {/* BAS DE NAVIGATION */}
            <div className="navbar-bottom">

                <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                >
                    <span className="nav-icon">↪</span>
                    <span>Déconnexion</span>
                </button>

            </div>

            {/* FOOTER */}
            <div className="navbar-footer">
                <span className="status-dot"></span>
                <span>OLYU Workspace</span>
                <span className="footer-version">v1.0</span>
            </div>

        </aside>
    );
}

export default Navbar;
