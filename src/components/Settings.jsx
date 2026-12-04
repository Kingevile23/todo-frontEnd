
import React from "react";
import "../components/settings.css";
import { useTheme } from "../components/ThemesContexte";


function Settings() {
    const { theme, setTheme } = useTheme();
    return (
        <div className="settings-container">
            <header className="settings-header">
                <p>OLYU / WORKSPACE</p>
                <h1>Paramètres</h1>
                <span>Personnalise ton espace de travail.</span>
            </header>

            <section className="settings-section">
                <h2>Apparence</h2>
                <p>Personnalise l'apparence de ton application.</p>

            <div className="setting-option">
                        <div>
                            <h3>Thème de l'application</h3>
                            <span>Choisis ton thème préféré.</span>
                        </div>

                        <select
                            value={theme}
                            onChange={(e) => setTheme(e.target.value)}
                        >
                            <option value="dark">Sombre</option>
                            <option value="light">Clair</option>
                        </select>
                    </div>
            </section>
        </div>
    );
}

export default Settings;
