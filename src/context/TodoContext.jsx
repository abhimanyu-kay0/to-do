import js from '@eslint/js'
import { useState, useEffect, createContext } from "react";

const TodoContext = createContext();

const TodoProvider = ({children}) => {
    const [todos, setTodos] = useState([]);
    
    useEffect(() => {
        const savedTodos = localStorage.getItem("todos");
        if (savedTodos) {
            setTodos(JSON.parse(savedTodos));
        }
}, []);
   
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))
    },[todos]);


 const addTodo = (text) => {
    const newTodo ={ 
        id:Date.now(),
        text,
        completed : false,
    }
    setTodos((prev)=> [...prev, newTodo]);

 }

 const deleteTodo = (id) => {
    setTodos((prev)=> prev.filter((todo)=> todo.id !== id) )
 }

 const toggleTodo = (id) => {
    setTodos((prev) =>
        prev.map((todo) => {
            if (todo.id === id) {
                return {
                    ...todo,
                    completed: !todo.completed,
                };
            }

            return todo;
        })
    );
};

return(
    <TodoContext.Provider value ={{todos, addTodo, deleteTodo, toggleTodo}} >
        {children}
    </TodoContext.Provider>
)
}
export {TodoProvider};
export default TodoContext;
