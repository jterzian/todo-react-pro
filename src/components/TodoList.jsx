import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { todos, toggleTodo, removeTodo } = useContext(TodoContext);
  return (
    <ul>
      {todos.map(t => (
        <TodoItem key={t.id} todo={t} toggleTodo={toggleTodo} removeTodo={removeTodo} />
      ))}
    </ul>
  );
}