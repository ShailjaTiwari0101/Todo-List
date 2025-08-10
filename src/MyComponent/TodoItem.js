// src/MyComponent/TodoItem.js

import React, { useState } from 'react';

const TodoItem = ({ todo, deleteTodo, editTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleEdit();
            }
          }}
          className="edit-input"
        />
      ) : (
        <span>{todo.text}</span>
      )}

      
      <div className="todo-item-buttons">
        {isEditing ? (
          <button onClick={handleEdit} className="save-button">
            Save
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="edit-button">
            Edit
          </button>
        )}
        <button onClick={() => deleteTodo(todo.id)} className="delete-button">
          ❌
        </button>
      </div>
    </li>
  );
};

export default TodoItem;