import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from '../components/TaskList';
import { useTasks } from "../context/TaskContext";

function Home() {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const filteredTasks = tasks.filter(task => {
        if (task.isHidden) return false;

        const matchesFilter =
            filter === 'all' ||
            (filter === 'active' && !task.completed) ||
            (filter === 'completed' && task.completed);
        const matchesSearch = task.title
            .toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <main className="container">
            <div className="page-header">
                <h1>Мои задачи</h1>
                <p className="subtitle">Управляйте ежедневными делами и расставляйте приоритеты</p>
            </div>

            <TaskForm />

            <div className="controls-bar">
                <input
                    className="search"
                    type="text"
                    placeholder="Поиск задач..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <div className="filters">
                    <button
                        className={filter === 'all' ? 'active' : ''}
                        onClick={() => setFilter('all')}
                    >Все</button>
                    <button
                        className={filter === 'active' ? 'active' : ''}
                        onClick={() => setFilter('active')}
                    >Активные</button>
                    <button
                        className={filter === 'completed' ? 'active' : ''}
                        onClick={() => setFilter('completed')}
                    >Выполненные</button>
                </div>
            </div>

            <TaskList tasks={filteredTasks} />
        </main>
    );
}

export default Home;
