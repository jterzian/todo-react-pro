import React, { createContext, useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useLocalStorage('todos-v1', []);
  const [filter, setFilter] = useState('all');

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleTodo = useCallback((id) => {
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [setTodos]);

  const removeTodo = useCallback((id) => {
    setTodos((prev) => prev.filter(t => t.id !== id));
  }, [setTodos]);

  const filteredTodos = useMemo(() => {
    if (filter === 'completed') return todos.filter(t => t.completed);
    if (filter === 'pending') return todos.filter(t => !t.completed);
    return todos;
  }, [todos, filter]);

  const value = useMemo(() => ({
    todos: filteredTodos, addTodo, toggleTodo, removeTodo, filter, setFilter
  }), [filteredTodos, toggleTodo, removeTodo, filter]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};