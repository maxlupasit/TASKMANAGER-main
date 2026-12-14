import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Hidden from './pages/Hidden';
import Stats from './pages/Stats';
import { TaskProvider } from './context/TaskContext';

function App() {
  return (
    <TaskProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/favorites' element={<Favorites />} />
        <Route path='/hidden' element={<Hidden />} />
        <Route path='/stats' element={<Stats />} />
      </Routes>
    </TaskProvider>
  );
}

export default App;
