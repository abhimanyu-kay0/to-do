import { useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm.jsx'
import TodoItem from './components/TodoItem.jsx'


function App() {

 return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-6">
    <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Todo List
      </h1>

      <TodoForm />
      <TodoItem />
    </div>
  </div>
);
}

export default App
