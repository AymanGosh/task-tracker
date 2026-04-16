import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import './App.css';

// The base URL of our Express server.
// One place to change it if the server moves.
const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Load all tasks from the server when the app opens ──
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not connect to the server. Is it running?');
        setLoading(false);
      });
  }, []); // empty [] means: run once, when the component first appears

  // ── Add a new task ──
  async function addTask(text) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const newTask = await res.json();
    setTasks([...tasks, newTask]);
  }

  // ── Delete a task ──
  async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(task => task.id !== id));
  }

  // ── Toggle complete/incomplete ──
  async function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed }),
    });
    const updated = await res.json();
    setTasks(tasks.map(t => (t.id === id ? updated : t)));
  }

  // ── Filter tasks for display ──
  const visibleTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // ── Render ──
  if (loading) return <div className="app"><p>Loading tasks...</p></div>;
  if (error)   return <div className="app"><p className="error">{error}</p></div>;

  return (
    <div className="app">
      <h1>Task Tracker</h1>
      <TaskForm onAdd={addTask} />
      <Filter current={filter} onChange={setFilter} />
      <TaskList
        tasks={visibleTasks}
        onDelete={deleteTask}
        onToggle={toggleComplete}
      />
    </div>
  );
}

export default App;
