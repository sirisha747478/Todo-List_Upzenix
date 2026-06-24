import { useState, useRef, useEffect } from 'react';
import { Check, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim());
      setIsEditing(false);
    } else {
      // If empty, cancel edit and revert to original
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex items-center justify-between p-3 mb-2 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow group"
    >
      {isEditing ? (
        <div className="flex-1 flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="flex-1 px-3 py-1 border-2 border-blue-400 rounded-md focus:outline-none"
          />
        </div>
      ) : (
        <div className="flex-1 flex items-center gap-3 overflow-hidden cursor-pointer" onClick={() => onToggle(todo.id)}>
          <button
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer ${
              todo.completed ? 'bg-blue-500 border-blue-500' : 'border-gray-300 hover:border-blue-400'
            }`}
          >
            {todo.completed && <Check size={14} className="text-white" />}
          </button>
          <span className={`truncate flex-1 text-gray-800 transition-all select-none ${todo.completed ? 'line-through text-gray-400 opacity-80' : ''}`}>
            {todo.text}
          </span>
        </div>
      )}

      {!isEditing && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
          <button 
            onClick={() => setIsEditing(true)} 
            className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md cursor-pointer transition-colors"
            title="Edit task"
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => onDelete(todo.id)} 
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md cursor-pointer transition-colors"
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </motion.div>
  );
}
