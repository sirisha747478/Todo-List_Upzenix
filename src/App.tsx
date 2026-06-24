/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Plus, ListTodo } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Todo, FilterType } from './types';
import { TodoItem } from './components/TodoItem';
import { TodoFilter } from './components/TodoFilter';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem('todos');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now()
    };
    
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true; // 'All'
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-100 flex py-10 justify-center p-4 font-sans">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-fit max-h-[85vh]">
        <div className="p-6 md:p-8 flex flex-col flex-1 overflow-hidden">
          <div className="flex items-center gap-3 mb-6 text-gray-800">
            <ListTodo size={32} className="text-blue-600" />
            <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          </div>

          <form onSubmit={handleAdd} className="relative mb-4 flex-shrink-0">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full pl-5 pr-14 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors cursor-pointer disabled:cursor-not-allowed"
              title="Add task"
            >
              <Plus size={22} />
            </button>
          </form>

          <TodoFilter filter={filter} setFilter={setFilter} />

          <div className="mt-4 flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-[300px]">
            <AnimatePresence mode="popLayout">
              {filteredTodos.length > 0 ? (
                filteredTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full min-h-[200px] flex flex-col items-center justify-center text-gray-400 space-y-4"
                >
                  <ListTodo size={48} className="opacity-20 mb-2" />
                  <p className="text-center font-medium">
                    {filter === 'All' && 'No tasks yet. Add one above!'}
                    {filter === 'Active' && 'No active tasks. You\'re all caught up!'}
                    {filter === 'Completed' && 'No completed tasks yet.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {todos.length > 0 && (
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500 flex-shrink-0">
              <span className="font-medium">{activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining</span>
              {todos.length - activeCount > 0 && (
                <button 
                  onClick={() => setTodos(todos.filter(t => !t.completed))}
                  className="hover:text-red-500 transition-colors cursor-pointer font-medium"
                >
                  Clear completed
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
