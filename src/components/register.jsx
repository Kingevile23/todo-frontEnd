
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../Services/api";
import "./registrer.css";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await API.post("/auth/register", {
                name,
                email,
                password
            });

            navigate("/login");

        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Impossible de créer le compte."
            );
        } finally {
            setLoading(false);
        }
    };

   return (
        <div className="register-page">

            <div className="register-image"></div>

            <div className="register-panel">
                <form
                    className="register-form"
                    onSubmit={handleRegister}
                >

                    <h2>Create account</h2>

                    <p className="register-subtitle">
                        Please enter your details to get started.
                    </p>

                    {error && (
                        <p className="register-error">{error}</p>
                    )}

                    <div className="register-field">
                        <label>Full name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label>E-mail</label>
                        <input
                            type="email"
                            placeholder="Enter your e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Register"}
                    </button>

                    <p className="register-login">
                        Already have an account?
                        <Link to="/login"> Log in here</Link>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Register;
