import React, { useState, useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

export default function TodoForm() {
  const [text, setText] = useState('');
  const { addTodo } = useContext(TodoContext);

  const submit = (e) => {
    e.preventDefault();
    if (text.trim()) { addTodo(text); setText(''); }
  };

  return (
    <form onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Nova tarefa..." />
      <button type="submit">Add</button>
    </form>
  );
}