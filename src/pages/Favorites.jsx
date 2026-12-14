import TaskList from "../components/TaskList";
import { useTasks } from "../context/TaskContext";

function Favorites() {
    const { tasks } = useTasks();
    const favoriteTasks = tasks.filter(task => task.isFavorite && !task.isHidden);

    return (
        <main className="container">
            <div className="page-header">
                <h1>★ Избранные задачи</h1>
                <p className="subtitle">Важные задачи, которые всегда под рукой</p>
            </div>

            {favoriteTasks.length === 0 ? (
                <div className="empty-state">
                    <p>В избранном пока пусто. Нажмите на ☆ рядом с задачей, чтобы добавить её сюда.</p>
                </div>
            ) : (
                <TaskList tasks={favoriteTasks} />
            )}
        </main>
    );
}

export default Favorites;
