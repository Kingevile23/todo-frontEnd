
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../Services/api.js";
import "./login.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);

            navigate("/todos");

        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Impossible de se connecter au serveur."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-image"></div>

            <div className="login-panel">
                <form className="login-form" onSubmit={handleLogin}>

                    <h2>Welcome back</h2>
                    <p className="login-subtitle">
                        Please enter your details.
                    </p>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <div className="login-field">
                        <label>E-mail</label>
                        <input
                            type="email"
                            placeholder="Enter your e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-options">
                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <span>Forgot your password?</span>
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Log in"}
                    </button>

                    <p className="login-register">
                        Don't have an account?
                        <Link to="/register"> Register here</Link>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Login;
