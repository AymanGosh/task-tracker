import { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();           // stop page from refreshing
    if (text.trim() === '') return; // ignore empty input
    onAdd(text.trim());
    setText('');                  // clear the input after adding
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TaskForm;
