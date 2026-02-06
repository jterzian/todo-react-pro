import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

export default function TodoFilters() {
  const { filter, setFilter } = useContext(TodoContext);
  return (
    <div>
      <button onClick={() => setFilter('all')} disabled={filter === 'all'}>Todas</button>
      <button onClick={() => setFilter('pending')} disabled={filter === 'pending'}>Pendentes</button>
      <button onClick={() => setFilter('completed')} disabled={filter === 'completed'}>Feitas</button>
    </div>
  );
}