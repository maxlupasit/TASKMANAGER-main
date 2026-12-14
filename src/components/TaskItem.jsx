import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskItem({ task }) {
    const { deleteTask, toggleTask, updateTask, toggleFavorite, toggleHidden } = useTasks();
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    return (
        <div className={`task-item ${task.completed ? 'is-completed' : ''} ${task.isFavorite ? 'is-favorite' : ''}`}>
            {isEditing ? (
                <div className="edit-row">
                    <input
                        className="edit-input"
                        type="text"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        autoFocus
                    />
                    <div className="task-actions">
                        <button className="btn btn-save" onClick={handleSave}>Сохранить</button>
                        <button className="btn btn-secondary" onClick={() => {
                            setNewTitle(task.title);
                            setIsEditing(false);
                        }}>Отменить</button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="task-info">
                        <button
                            className={`btn-fav ${task.isFavorite ? 'active' : ''}`}
                            onClick={() => toggleFavorite(task.id)}
                            title={task.isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
                        >
                            {task.isFavorite ? '★' : '☆'}
                        </button>
                        <span className={`task-title ${task.completed ? 'completed' : ''}`}>
                            {task.title}
                        </span>
                        <span className={`priority ${task.priority}`}>
                            {task.priority}
                        </span>
                    </div>

                    <div className="task-actions">
                        <button
                            className="btn btn-secondary"
                            onClick={() => toggleHidden(task.id)}
                            title={task.isHidden ? "Вернуть из скрытых" : "Скрыть задачу"}
                        >
                            {task.isHidden ? 'Показать' : 'Скрыть'}
                        </button>
                        <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
                            Изменить
                        </button>
                        <button className="btn btn-complete" onClick={() => toggleTask(task.id)}>
                            {task.completed ? 'Вернуть' : 'Готово'}
                        </button>
                        <button className="btn btn-delete" onClick={() => deleteTask(task.id)}>
                            Удалить
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default TaskItem;
