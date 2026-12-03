/*
import React, { useState, useEffect } from "react";
import API from "../Services/api";
import Navbar from "./navbar";
import "./todo.css";

function ToDoList() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [error, setError] = useState("");

    // Récupérer les tâches
    const getTodos = async () => {
        try {
            const response = await API.get("/todos");
            setTodos(response.data);
        } catch (err) {
            setError("Impossible de récupérer les tâches.");
        }
    };

    useEffect(() => {
        getTodos();
    }, []);

    // Ajouter une tâche
    const addTodo = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            await API.post("/todos", { title });
            setTitle("");
            getTodos();
        } catch (err) {
            setError("Impossible d'ajouter la tâche.");
        }
    };

    // Supprimer une tâche
    const deleteTodo = async (id) => {
        try {
            await API.delete(`/todos/${id}`);
            getTodos();
        } catch (err) {
            setError("Impossible de supprimer la tâche.");
        }
    };

    // Préparer la modification
    const startEditing = (todo) => {
        setEditingId(todo._id);
        setEditTitle(todo.title);
    };

    // Enregistrer la modification
    const updateTodo = async (id) => {
        if (!editTitle.trim()) return;

        try {
            await API.put(`/todos/${id}`, {
                title: editTitle
            });

            setEditingId(null);
            setEditTitle("");
            getTodos();
        } catch (err) {
            setError("Impossible de modifier la tâche.");
        }
    };

    // Modifier l'état de la tâche
    const toggleTodo = async (todo) => {
        try {
            await API.put(`/todos/${todo._id}`, {
                completed: !todo.completed
            });

            getTodos();
        } catch (err) {
            setError("Impossible de modifier l'état de la tâche.");
        }
    };

    return (
        <div className="todo-page">
            <Navbar />

            <div className="todo-container">
                <h1>Ma liste de tâches</h1>

                {error && <p className="todo-error">{error}</p>}

                <form className="todo-form" onSubmit={addTodo}>
                    <input
                        type="text"
                        placeholder="Ajouter une nouvelle tâche..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <button type="submit">
                        Ajouter
                    </button>
                </form>

                <div className="todo-list">
                    {todos.map((todo) => (
                        <div className="todo-item" key={todo._id}>

                            {editingId === todo._id ? (
                                <>
                                    <input
                                        type="text"
                                        value={editTitle}
                                        onChange={(e) =>
                                            setEditTitle(e.target.value)
                                        }
                                    />

                                    <button onClick={() =>
                                        updateTodo(todo._id)
                                    }>
                                        Enregistrer
                                    </button>

                                    <button onClick={() =>
                                        setEditingId(null)
                                    }>
                                        Annuler
                                    </button>
                                </>
                            ) : (
                                <>
                                    <span className={
                                        todo.completed
                                            ? "completed"
                                            : ""
                                    }>
                                        {todo.title}
                                    </span>

                                    <div className="todo-actions">
                                        <button onClick={() =>
                                            toggleTodo(todo)
                                        }>
                                            {todo.completed
                                                ? "Annuler"
                                                : "Terminer"}
                                        </button>

                                        <button onClick={() =>
                                            startEditing(todo)
                                        }>
                                            Modifier
                                        </button>

                                        <button onClick={() =>
                                            deleteTodo(todo._id)
                                        }>
                                            Supprimer
                                        </button>
                                    </div>
                                </>
                            )}

                        </div>
                    ))}
                </div>

                {todos.length === 0 && (
                    <p className="empty-message">
                        Aucune tâche pour le moment.
                    </p>
                )}
            </div>
        </div>
    );
}

export default ToDoList;
*/


import React, { useState, useEffect } from "react";
import API from "../Services/api";
import "./todo.css";

function ToDoList() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("Moyenne");
    const [category, setCategory] = useState("Autres");
    const [dueDate, setDueDate] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [error, setError] = useState("");

    const statuses = ["To do", "In progress", "Done"];
    const priorities = ["Basse", "Moyenne", "Élevée"];
    const categories = [
        "Études",
        "Travail",
        "Personnel",
        "Projets",
        "Autres"
    ];

    // Récupérer les tâches
    const getTodos = async () => {
        try {
            const response = await API.get("/todos");
            setTodos(response.data);
            setError("");
        } catch (err) {
            setError("Impossible de récupérer les tâches.");
        }
    };

    useEffect(() => {
        getTodos();
    }, []);

    // Ajouter une tâche
    const addTodo = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            await API.post("/todos", {
                title: title.trim(),
                priority,
                category,
                dueDate: dueDate || null
            });

            setTitle("");
            setPriority("Moyenne");
            setCategory("Autres");
            setDueDate("");

            getTodos();
        } catch (err) {
            setError("Impossible d'ajouter la tâche.");
        }
    };

    // Modifier le statut
    const changeStatus = async (todo, status) => {
        try {
            await API.put(`/todos/${todo._id}`, { status });
            getTodos();
        } catch (err) {
            setError("Impossible de modifier le statut.");
        }
    };


// Modifier la priorité ou la catégorie
const updateTaskField = async (todo, field, value) => {
    try {
        await API.put(`/todos/${todo._id}`, {
            [field]: value
        });

        setTodos((previousTodos) =>
            previousTodos.map((task) =>
                task._id === todo._id
                    ? { ...task, [field]: value }
                    : task
            )
        );

    } catch (err) {
        setError("Impossible de modifier cette information.");
    }
};


    // Supprimer une tâche
    const deleteTodo = async (id) => {
        try {
            await API.delete(`/todos/${id}`);
            getTodos();
        } catch (err) {
            setError("Impossible de supprimer la tâche.");
        }
    };

    // Préparer la modification du titre
    const startEditing = (todo) => {
        setEditingId(todo._id);
        setEditTitle(todo.title);
    };

    // Enregistrer la modification
    const updateTodo = async (id) => {
        if (!editTitle.trim()) return;

        try {
            await API.put(`/todos/${id}`, {
                title: editTitle.trim()
            });

            setEditingId(null);
            setEditTitle("");
            getTodos();
        } catch (err) {
            setError("Impossible de modifier la tâche.");
        }
    };

    // Classes CSS des priorités
    const getPriorityClass = (value) => {
        switch (value) {
            case "Basse":
                return "priority-low";
            case "Élevée":
                return "priority-high";
            default:
                return "priority-medium";
        }
    }


    return (
        <div className="todo-page">
            <main className="todo-container">

                <header className="todo-header">
                    <div>
                        <p className="todo-subtitle">
                            WORKSPACE / MY TASKS
                        </p>
                        <h1>My Tasks</h1>
                        <p>
                            Organise ton travail et suis ta progression.
                        </p>
                    </div>
                </header>

                {error && (
                    <p className="todo-error">{error}</p>
                )}

                {/* Formulaire d'ajout */}
                <form className="todo-form" onSubmit={addTodo}>

                    <input
                        type="text"
                        placeholder="Ajouter une nouvelle tâche..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />

                    <div className="priority-selector">
                        <label htmlFor="priority">Importance de la tâche</label>

                    <select
                             id="priority"
                                 value={priority}
                                 onChange={(e) => setPriority(e.target.value)}
                                     >
                                {priorities.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <button type="submit">
                        + Ajouter une tâche
                    </button>
                </form>

                {/* Tableau Kanban */}
                <section className="kanban-board">

                    {statuses.map((status) => {
                        const filteredTodos = todos.filter((todo) => {
                            const currentStatus = todo.status ||
                                (todo.completed ? "Done" : "To do");

                            return currentStatus === status;
                        });

                        return (
                            <div className="kanban-column" key={status}>

                                <div className="kanban-column-header">
                                    <h2>{status}</h2>
                                    <span>{filteredTodos.length}</span>
                                </div>

                                <div className="kanban-cards">

                                    {filteredTodos.map((todo) => (
                                        <article
                                            className="kanban-card"
                                            key={todo._id}
                                        >

                                            {editingId === todo._id ? (
                                                <div className="edit-task">

                                                    <input
                                                        value={editTitle}
                                                        onChange={(e) =>
                                                            setEditTitle(e.target.value)
                                                        }
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateTodo(todo._id)
                                                        }
                                                    >
                                                        Enregistrer
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setEditingId(null);
                                                            setEditTitle("");
                                                        }}
                                                    >
                                                        Annuler
                                                    </button>

                                                </div>
                                            ) : (
                                                <>
                                                    <h3>{todo.title}</h3>
                                                    {todo.dueDate && (
                                                                    <div className="task-due-date">
                                                                        <span>📅 Échéance :</span>
                                                                        <strong>
                                                                            {new Date(todo.dueDate).toLocaleDateString("fr-FR")}
                                                                        </strong>
                                                                    </div>
                                                                )}

                                                    {/* Informations de la tâche */}
                                                                                                            
                                                    <div className="task-tags">

                                                        <div className="task-field">
                                                            <label>Catégorie</label>
                                                            <select
                                                                value={todo.category || "Autres"}
                                                                onChange={(e) =>
                                                                    updateTaskField(todo, "category", e.target.value)
                                                                }
                                                            >
                                                                {categories.map((item) => (
                                                                    <option key={item} value={item}>
                                                                        {item}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div className="task-field">
                                                            <label>Importance</label>
                                                            <select
                                                                className={getPriorityClass(todo.priority || "Moyenne")}
                                                                value={todo.priority || "Moyenne"}
                                                                onChange={(e) =>
                                                                    updateTaskField(todo, "priority", e.target.value)
                                                                }
                                                            >
                                                                {priorities.map((item) => (
                                                                    <option key={item} value={item}>
                                                                        {item}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                    </div>
                                                    
                                                <div className="task-field task-date-field">
                                                    <label>Date d'échéance</label>

                                                    <input
                                                        type="date"
                                                        value={todo.dueDate ? todo.dueDate.slice(0, 10) : ""}
                                                        onChange={(e) =>
                                                            updateTaskField(todo, "dueDate", e.target.value || null)
                                                        }
                                                    />
                                                </div>

                                                    {/* Actions */}
                                                    <div className="task-actions">

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                startEditing(todo)
                                                            }
                                                        >
                                                            Modifier
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                deleteTodo(todo._id)
                                                            }
                                                        >
                                                            Supprimer
                                                        </button>

                                                    </div>

                                                    {/* Changement du statut */}
                                                    <div className="task-status">

                                                        <label>
                                                            Changer le statut
                                                        </label>

                                                        <select
                                                            value={status}
                                                            onChange={(e) =>
                                                                changeStatus(
                                                                    todo,
                                                                    e.target.value
                                                                )
                                                            }
                                                        >
                                                            {statuses.map((item) => (
                                                                <option
                                                                    key={item}
                                                                    value={item}
                                                                >
                                                                    {item}
                                                                </option>
                                                            ))}
                                                        </select>

                                                    </div>
                                                </>
                                            )}

                                        </article>
                                    ))}

                                    {filteredTodos.length === 0 && (
                                        <p className="empty-message">
                                            Aucune tâche
                                        </p>
                                    )}

                                </div>
                            </div>
                        );
                    })}

                </section>
            </main>
        </div>
    );
}

export default ToDoList;
