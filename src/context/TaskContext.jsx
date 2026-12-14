import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title, priority) {
        const newTask = {
            id: Date.now(),
            title,
            priority,
            completed: false,
            isFavorite: false,
            isHidden: false
        };
        setTasks([newTask, ...tasks]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    }

    function updateTask(id, newTitle) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, title: newTitle } : task
        ));
    }

    function toggleFavorite(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, isFavorite: !task.isFavorite } : task
        ));
    }

    function toggleHidden(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, isHidden: !task.isHidden } : task
        ));
    }

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                deleteTask,
                toggleTask,
                updateTask,
                toggleFavorite,
                toggleHidden
            }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}
