
import React, { useEffect, useState } from "react";
import API from "../Services/api";
import "./profile.css";

function Profile() {
    const [user, setUser] = useState(null);

    const [name, setName] = useState("");
    const [avatar, setAvatar] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Récupérer les informations du profil
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/profile");

                setUser(response.data);
                setName(response.data.name || "");
                setAvatar(response.data.avatar || "");

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Impossible de récupérer le profil."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Enregistrer les modifications
    const handleUpdate = async (e) => {
        e.preventDefault();

        setSaving(true);
        setMessage("");
        setError("");

        try {
            const response = await API.put("/profile", {
                name,
                avatar
            });

            setUser(response.data.user);
            setMessage("Profil mis à jour avec succès !");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Erreur lors de la modification."
            );
        } finally {
            setSaving(false);
        }
    };

    // Initiales de l'utilisateur
    const initials = name
        ? name.trim().charAt(0).toUpperCase()
        : "U";

    if (loading) {
        return (
            <div className="profile-loading">
                Chargement du profil...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="profile-error">
                {error || "Profil indisponible."}
            </div>
        );
    }

    return (
        <div className="profile-container">

            <header className="profile-header">
                <div>
                    <h1>Mon profil</h1>
                    <p>Gérez vos informations personnelles.</p>
                </div>
            </header>

            <section className="profile-card">

                <div className="profile-avatar">
                    {avatar ? (
                        <img
                            src={avatar}
                            alt="Profil de l’utilisateur"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    ) : (
                        <span>{initials}</span>
                    )}
                </div>

                <div className="profile-identity">
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <span className="profile-status">
                        Compte actif
                    </span>
                </div>

            </section>

            <section className="profile-information">

                <h2>Informations du compte</h2>

                <div className="profile-info-item">
                    <span>Nom complet</span>
                    <strong>{user.name}</strong>
                </div>

                <div className="profile-info-item">
                    <span>Adresse e-mail</span>
                    <strong>{user.email}</strong>
                </div>

                <div className="profile-info-item">
                    <span>Membre depuis</span>
                    <strong>
                        {user.createdAt
                            ? new Date(user.createdAt).toLocaleDateString("fr-FR")
                            : "Non disponible"}
                    </strong>
                </div>

            </section>

            <section className="profile-edit">

                <h2>Modifier mon profil</h2>

                <form onSubmit={handleUpdate}>

                    <div className="profile-field">
                        <label htmlFor="profile-name">
                            Nom complet
                        </label>

                        <input
                            id="profile-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="profile-field">
                        <label htmlFor="profile-avatar">
                            Photo de profil (URL)
                        </label>

                        <input
                            id="profile-avatar"
                            type="url"
                            placeholder="https://exemple.com/photo.jpg"
                            value={avatar}
                            onChange={(e) => setAvatar(e.target.value)}
                        />
                    </div>

                    {message && (
                        <p className="profile-success">{message}</p>
                    )}

                    {error && (
                        <p className="profile-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving
                            ? "Enregistrement..."
                            : "Enregistrer les modifications"}
                    </button>

                </form>

            </section>

        </div>
    );
}

export default Profile;
