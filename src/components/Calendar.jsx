
import React, { useState, useEffect } from "react";
import API from "../Services/api";
import "./calendar.css";

function Calendar() {
    const [todos, setTodos] = useState([]);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    useEffect(() => {
        const getTodos = async () => {
            try {
                const response = await API.get("/todos");
                setTodos(response.data);
            } catch (error) {
                console.error("Erreur calendrier :", error);
            }
        };

        getTodos();
    }, []);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Le calendrier commence le lundi
    const startOffset = (firstDay + 6) % 7;

    const days = [
        ...Array(startOffset).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
    ];

    const getTasksForDay = (day) => {
        if (!day) return [];

        return todos.filter((todo) => {
            if (!todo.dueDate) return false;

            const date = new Date(todo.dueDate);

            return (
                date.getDate() === day &&
                date.getMonth() === month &&
                date.getFullYear() === year
            );
        });
    };

    const selectedTasks = todos.filter((todo) => {
        if (!todo.dueDate) return false;

        const date = new Date(todo.dueDate);

        return (
            date.getDate() === selectedDate.getDate() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getFullYear() === selectedDate.getFullYear()
        );
    });

    const changeMonth = (amount) => {
        setCurrentDate(
            new Date(year, month + amount, 1)
        );
    };

    return (
        <div className="calendar-container">

            <header className="calendar-header">
                <div>
                    <p className="calendar-subtitle">OLYU / WORKSPACE</p>
                    <h1>Calendrier</h1>
                    <p>Visualise et organise tes échéances.</p>
                </div>

                <div className="calendar-navigation">
                    <button onClick={() => changeMonth(-1)}>‹</button>
                    <h2>
                        {currentDate.toLocaleDateString("fr-FR", {
                            month: "long",
                            year: "numeric"
                        })}
                    </h2>
                    <button onClick={() => changeMonth(1)}>›</button>
                </div>
            </header>

            <section className="calendar-grid">

                {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(day => (
                    <div className="calendar-weekday" key={day}>
                        {day}
                    </div>
                ))}

                {days.map((day, index) => {
                    const tasks = getTasksForDay(day);

                    const isSelected =
                        day &&
                        selectedDate.getDate() === day &&
                        selectedDate.getMonth() === month &&
                        selectedDate.getFullYear() === year;

                    return (
                        <button
                            type="button"
                            key={index}
                            className={`calendar-day ${!day ? "empty" : ""} ${isSelected ? "selected" : ""}`}
                            disabled={!day}
                            onClick={() =>
                                setSelectedDate(new Date(year, month, day))
                            }
                        >
                            {day && (
                                <>
                                    <span className="day-number">{day}</span>

                                    {tasks.length > 0 && (
                                        <span className="day-task-count">
                                            {tasks.length} tâche(s)
                                        </span>
                                    )}
                                </>
                            )}
                        </button>
                    );
                })}

            </section>

            <section className="calendar-details">
                <h2>
                    Tâches du {selectedDate.toLocaleDateString("fr-FR")}
                </h2>

                {selectedTasks.length > 0 ? (
                    selectedTasks.map(todo => (
                        <article className="calendar-task" key={todo._id}>
                            <h3>{todo.title}</h3>
                            <p>{todo.category} · {todo.priority}</p>
                            <span>{todo.status}</span>
                        </article>
                    ))
                ) : (
                    <p className="calendar-empty">
                        Aucune tâche prévue pour cette journée.
                    </p>
                )}
            </section>

        </div>
    );
}

export default Calendar;
