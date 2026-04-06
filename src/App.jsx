import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts/Todocontext'
import TodoForm from './components/Todoform'
import TodoItem from './components/TodoItem'

function App() {

const [todo , setTodo] = useState([])
//messagetodo is an obbject in which there is id , msg and togglestatus
const AddTodo = (messagetodo)=> {
  setTodo((prev)=> [{id :Date.now() , ...messagetodo} , ...prev] )
}
const DeleteTodo = (id)=> {

  setTodo((prev)=> prev.filter((todos)=> todos.id !== id))
}
const UpdateTodo = (id , msg)=> {
setTodo((prev)=> prev.map((individualTodo)=> individualTodo.id === id ? msg : individualTodo))
}

const ToogleComplete= (id)=>
{
 setTodo((prev)=> prev.map((individualTodo)=> individualTodo.id === id ? {...individualTodo , toogle : !individualTodo.toogle}    : individualTodo))
}


useEffect(()=>{
const Todos = JSON.parse(localStorage.getItem("todos"))

if(Todos) setTodo(Todos)
})

useEffect(()=> {

localStorage.setItem("todos" , JSON.stringify(todo))

} , [todo])

  return (
  <TodoProvider value={{ todo , AddTodo , DeleteTodo , UpdateTodo , ToogleComplete}}>
<div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {todo.map((inditodo)=> (
                          <div  className = 'w-full'key={inditodo.id}> 
                          <TodoItem todo={todo} />
                          </div>
                        ))}

                    </div>
                </div>
            </div>
  </TodoProvider>
  )
}

export default App
