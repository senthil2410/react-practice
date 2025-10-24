import React, { useReducer, useState } from "react";

export const reducer=(todos,action)=>
{
      switch(action.type)
      {
         case "add":
        {
            return [...todos,
                {
                    id:Date.now(),
                    task:action.todo,
                    done:false
                }
            ]
        }
        case "delete":
        {
           return todos.filter(todo=>todo.id!==action.id);

        }
        case "toggle":
        {
          return todos.map(todo=>todo.id===action.id ?
            {...todo,done:!todo.done} :todo
           )
        }

        default:
            return[...todos];
    
      }
}
const initaltask=[]

const TodoApp=()=>
{
    const [activity,setActivity]=useState("");
    const[todos,dispatch]=useReducer(reducer,initaltask);

    const handleAdd=()=>
    {
        if(!activity.trim())
        {
            return 
        }
        dispatch({type:"add",todo:activity});
        setActivity("");
    }

    return( 
        <div>
          <input type="text"
                    value={activity}
                    onChange={(e)=>setActivity(e.target.value)}/>

            <button type="button"onClick={handleAdd}> Add Activity</button>  
            <ul>
                {todos.map(todo=>
                    (
                        <li key={todo.id}>
                            <span onClick={()=>dispatch({type:"toggle",id:todo.id})}  style={{ 
                                textDecoration: todo.done ? "line-through" : "none", cursor: "pointer" 
                                 }}>
                                {todo.task}
                            </span>
                            <button  type="button" onClick={()=>dispatch({type:"delete",id:todo.id})}>delete</button>
                        </li>
                  ))}
            </ul>
        </div>
    )
}

export default TodoApp;