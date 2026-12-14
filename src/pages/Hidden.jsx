import TaskList from "../components/TaskList";
import { useTasks } from "../context/TaskContext";

function Hidden() {
    const { tasks } = useTasks();
    const hiddenTasks = tasks.filter(task => task.isHidden);

    return (
        <main className="container">
            <div className="page-header">
                <h1>Скрытые задачи</h1>
                <p className="subtitle">Задачи, убранные с основного экрана. Нажмите «Показать», чтобы вернуть.</p>
            </div>

            {hiddenTasks.length === 0 ? (
                <div className="empty-state">
                    <p>Скрытых задач нет.</p>
                </div>
            ) : (
                <TaskList tasks={hiddenTasks} />
            )}
        </main>
    );
}

export default Hidden;
