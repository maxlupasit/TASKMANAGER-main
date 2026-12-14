import { NavLink } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function Navbar() {
    const { tasks } = useTasks();

    const favCount = tasks.filter(t => t.isFavorite && !t.isHidden).length;
    const hiddenCount = tasks.filter(t => t.isHidden).length;

    return (
        <header className="navbar-wrapper">
            <nav className="navbar">
                <div className="logo">
                    <span className="logo-dot"></span>
                    <h2>TASKMANAGER</h2>
                </div>
                <div className="nav-links">
                    <NavLink to="/" end>Главная</NavLink>
                    <NavLink to="/favorites">
                        Избранное {favCount > 0 && <span className="nav-badge">{favCount}</span>}
                    </NavLink>
                    <NavLink to="/hidden">
                        Скрытые {hiddenCount > 0 && <span className="nav-badge muted">{hiddenCount}</span>}
                    </NavLink>
                    <NavLink to="/stats">Статистика</NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
