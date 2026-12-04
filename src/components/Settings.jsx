
import React from "react";
import "../components/settings.css";
import { useTheme } from "../components/ThemesContexte";

function Settings() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="settings-container">

            {/* HEADER */}
            <header className="settings-header">
                <div className="settings-heading">
                    <span className="settings-label">
                        OLYU / WORKSPACE
                    </span>

                    <h1>Paramètres</h1>

                    <p>
                        Personnalise ton espace de travail
                        selon tes préférences.
                    </p>
                </div>

                <div className="settings-header-icon">
                    ⚙
                </div>
            </header>

            {/* APPEARANCE */}
            <section className="settings-section">

                <div className="settings-section-heading">
                    <div className="settings-section-icon">
                        ◈
                    </div>

                    <div>
                        <h2>Apparence</h2>
                        <p>
                            Personnalise l'apparence de ton application.
                        </p>
                    </div>
                </div>

                {/* THEME OPTION */}
                <div className="setting-option">

                    <div className="setting-description">
                        <h3>Thème de l'application</h3>

                        <span>
                            Choisis le style visuel de ton espace OLYU.
                        </span>
                    </div>

                    <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        aria-label="Choisir le thème de l'application"
                    >
                        <option value="dark">Mode sombre</option>
                        <option value="light">Mode clair</option>
                    </select>

                </div>

                {/* THEME PREVIEW */}
                <div className="theme-preview-container">

                    <h3>Aperçu des thèmes</h3>

                    <div className="theme-preview-grid">

                        <button
                            type="button"
                            className={`theme-preview dark-preview ${
                                theme === "dark" ? "active" : ""
                            }`}
                            onClick={() => setTheme("dark")}
                            aria-pressed={theme === "dark"}
                        >
                            <div className="preview-window dark-window">
                                <div className="preview-sidebar"></div>

                                <div className="preview-content">
                                    <div className="preview-line"></div>
                                    <div className="preview-card"></div>
                                    <div className="preview-card small"></div>
                                </div>
                            </div>

                            <div className="preview-footer">
                                <span>Mode sombre</span>
                                <span>
                                    {theme === "dark" ? "✓ Actif" : "Choisir"}
                                </span>
                            </div>
                        </button>

                        <button
                            type="button"
                            className={`theme-preview light-preview ${
                                theme === "light" ? "active" : ""
                            }`}
                            onClick={() => setTheme("light")}
                            aria-pressed={theme === "light"}
                        >
                            <div className="preview-window light-window">
                                <div className="preview-sidebar"></div>

                                <div className="preview-content">
                                    <div className="preview-line"></div>
                                    <div className="preview-card"></div>
                                    <div className="preview-card small"></div>
                                </div>
                            </div>

                            <div className="preview-footer">
                                <span>Mode clair</span>
                                <span>
                                    {theme === "light" ? "✓ Actif" : "Choisir"}
                                </span>
                            </div>
                        </button>

                    </div>
                </div>

                {/* CURRENT THEME */}
                <div className="settings-status">
                    <span className="status-indicator"></span>

                    <p>
                        Thème actuellement utilisé :
                        <strong>
                            {theme === "dark" ? " Sombre" : " Clair"}
                        </strong>
                    </p>
                </div>

            </section>

            {/* FOOTER */}
            <footer className="settings-footer">
                <span>OLYU</span>
                <p>Organise tes tâches. Maîtrise ton temps.</p>
            </footer>

        </div>
    );
}

export default Settings;
