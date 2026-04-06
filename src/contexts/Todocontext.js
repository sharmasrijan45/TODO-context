import React, { useContext } from "react";

export const todoContext = React.createContext({
     todo : [
        {
            id : 1 , 
            todo : "" ,
            toogle : "false"
        }
     ],
     AddTodo : (todo)=> {} , 
     UpdateTodo : (id , todo )  => {} ,
     DeleteTodo : (id)=>{} , 
     ToogleComplete : (id)=>{} 
     
})

export const TodoProvider = todoContext.Provider


export const useTodo = ()=>
{
    return useContext(todoContext)
}