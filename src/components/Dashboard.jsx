
import React, { useEffect, useState } from "react";
import API from "../Services/api";
import "./dashboard2.css";

function Dashboard() {
    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        inProgressTasks: 0,
        pendingTasks: 0,
        progressRate: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/dashboard/stats");

            setStats(response.data.stats);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Impossible de charger les statistiques."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const statCards = [
        {
            title: "Total des tâches",
            value: stats.totalTasks,
            icon: "▦",
            color: "green"
        },
        {
            title: "Terminées",
            value: stats.completedTasks,
            icon: "✓",
            color: "blue"
        },
        {
            title: "En cours",
            value: stats.inProgressTasks,
            icon: "◷",
            color: "orange"
        },
        {
            title: "À faire",
            value: stats.pendingTasks,
            icon: "○",
            color: "purple"
        }
    ];

    if (loading) {
        return (
            <div className="dashboard-loading">
                Chargement du tableau de bord...
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard-error">
                <p>{error}</p>
                <button onClick={fetchDashboard}>
                    Réessayer
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">

            {/* HEADER */}
            <header className="dashboard-header">
                <div>
                    <p className="dashboard-label">
                        ESPACE PERSONNEL
                    </p>

                    <h1>Tableau de bord</h1>

                    <p>
                        Voici un aperçu de votre productivité.
                    </p>
                </div>

                <div className="dashboard-date">
                    {new Date().toLocaleDateString("fr-FR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })}
                </div>
            </header>

            {/* STATISTIQUES */}
            <section className="dashboard-stats">

                {statCards.map((card, index) => (
                    <div
                        className={`stat-card ${card.color}`}
                        key={index}
                    >
                        <div className="stat-card-top">
                            <span>{card.title}</span>

                            <span className="stat-icon">
                                {card.icon}
                            </span>
                        </div>

                        <h2>{card.value}</h2>

                        <p>
                            {card.title === "Total des tâches"
                                ? "Tâches enregistrées"
                                : "Dans votre espace"}
                        </p>
                    </div>
                ))}

            </section>

            {/* PROGRESSION */}
            <section className="dashboard-progress">

                <div className="progress-header">
                    <div>
                        <h2>Progression générale</h2>
                        <p>
                            Votre avancement dans la gestion des tâches.
                        </p>
                    </div>

                    <span className="progress-percentage">
                        {stats.progressRate}%
                    </span>
                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${stats.progressRate}%`
                        }}
                    ></div>
                </div>

                <div className="progress-footer">
                    <span>
                        {stats.completedTasks} tâche(s) terminée(s)
                    </span>

                    <span>
                        {stats.totalTasks} au total
                    </span>
                </div>

            </section>

            {/* MESSAGE DE BIENVENUE */}
            <section className="dashboard-welcome">
                <div>
                    <h2>Continuez sur votre lancée !</h2>
                    <p>
                        Chaque tâche accomplie vous rapproche
                        de vos objectifs.
                    </p>
                </div>

                <span className="welcome-icon">✦</span>
            </section>

        </div>
    );
}

export default Dashboard;
